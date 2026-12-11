---
title: "၄။ Repository၊ Provider နှင့် Widget Tests"
---

Order Tracker ကို phone မှာ တစ်ကြိမ် ဖွင့်ကြည့်ပြီး list ပေါ်တယ်ဆိုတာနဲ့ offline fallback မှန်ပြီလို့ မပြောနိုင်သေးပါဘူး။ ဥပမာ cache ရှိတဲ့အခါ request fail ဖြစ်ရင် cached data ကို ပြသင့်တယ်။ Cache မရှိရင်တော့ empty list မဟုတ်ဘဲ Retry screen ပြသင့်တယ်။ Request success ဖြစ်ပြီး cache write fail ရင် fresh rows ကို မပစ်သင့်ဘူး။ ဒီ case တွေကို manual စမ်းတာထက် automatic tests ရေးထားရင် နောက်ထပ် refactor လုပ်တိုင်း အချိန်သက်သာမယ်။

| Test | စစ်မယ့် behavior | External dependency |
| --- | --- | --- |
| Repository unit test | Remote/cache policy၊ timestamp၊ concurrent calls | MemoryOrderCache နှင့် fake loader |
| Provider test | Dependency wiring၊ draft state update | ProviderContainer နှင့် overrides |
| Widget test | Loading၊ retry၊ draft form၊ stale label | ProviderScope overrides |
| Device manual test | Process restart ကျော်ပြီး cache ပြန်ရ | Real preferences plugin |

Test case တစ်ခုမှာ Arrange (dependency/data ပြင်ဆင်)၊ Act (စမ်းမယ့် action လုပ်)၊ Assert (result စစ်) ဆိုပြီး ခွဲဖတ်ပါ။ Mock service က live backend မလိုဘူး။ Memory cache က plugin မလိုဘူး။ Clock ကို inject လုပ်လို့ test run သည့်နေ့မတူရင်လည်း expected timestamp တူနေမယ်။ ဒီလို input ကိုထိန်းပြီး output ကို စစ်နိုင်တာက chapter 2 မှာ repository ကို constructor dependency နဲ့ ရေးခဲ့တဲ့ အကျိုးကျေးဇူးပါ။

## Unit tests — data policy

Project root ရဲ့ `test/order_repository_test.dart` ဖန်တီးပါ။

```dart
import 'dart:async';

import 'package:flutter_test/flutter_test.dart';
import 'package:order_tracker/features/orders/domain/order.dart';
import 'package:order_tracker/features/orders/data/order_api.dart';
import 'package:order_tracker/features/orders/data/order_cache.dart';
import 'package:order_tracker/features/orders/data/order_repository.dart';

const sample = [
  Order(id: 'A-101', title: 'Coffee beans', status: 'Shipped'),
];

class BrokenCache implements OrderCache {
  @override
  Future<CachedOrders?> read() async {
    throw const FormatException('Corrupt cache');
  }

  @override
  Future<void> write(CachedOrders value) async {
    throw Exception('Storage unavailable');
  }
}

void main() {
  final morning = DateTime.utc(2026, 1, 1, 8);
  final noon = DateTime.utc(2026, 1, 1, 12);

  test('fresh snapshot is stored with its timestamp', () async {
    final cache = MemoryOrderCache();
    final repo = OrderRepository(() async => sample, cache, now: () => morning);

    final result = await repo.load();

    expect(result.isCached, isFalse);
    expect(result.orders.single.id, 'A-101');
    expect(cache.value!.fetchedAt, morning);
  });

  test('remote failure returns cache with original timestamp', () async {
    final cache = MemoryOrderCache();
    await cache.write(CachedOrders(sample, morning));
    final repo = OrderRepository(
      () async => throw const OrderRequestException(503),
      cache,
      now: () => noon,
    );

    final result = await repo.load();

    expect(result.isCached, isTrue);
    expect(result.data.fetchedAt, morning);
    expect(result.orders.single.id, 'A-101');
  });

  test('no cache and remote failure throws unavailable', () async {
    final repo = OrderRepository(
      () async => throw const OrderRequestException(503),
      MemoryOrderCache(),
    );

    await expectLater(repo.load(), throwsA(isA<OrdersUnavailable>()));
  });

  test('corrupt cache does not masquerade as an empty list', () async {
    final repo = OrderRepository(
      () async => throw const OrderRequestException(503),
      BrokenCache(),
    );

    await expectLater(
      repo.load(),
      throwsA(isA<OrdersUnavailable>().having(
        (error) => error.cacheError, 'cacheError', isA<FormatException>(),
      )),
    );
  });

  test('successful empty response replaces older cache', () async {
    final cache = MemoryOrderCache();
    await cache.write(CachedOrders(sample, morning));
    final repo = OrderRepository(() async => [], cache, now: () => noon);

    final result = await repo.load();

    expect(result.isCached, isFalse);
    expect(result.orders, isEmpty);
    expect(cache.value!.orders, isEmpty);
    expect(cache.value!.fetchedAt, noon);
  });

  test('cache write failure still returns fresh data', () async {
    final repo = OrderRepository(() async => sample, BrokenCache());

    final result = await repo.load();

    expect(result.orders.single.id, 'A-101');
    expect(result.isCached, isFalse);
    expect(result.cacheWriteFailed, isTrue);
  });

  test('concurrent loads share one request; later load starts again', () async {
    final gate = Completer<List<Order>>();
    var calls = 0;
    final repo = OrderRepository(() {
      calls++;
      return gate.future;
    }, MemoryOrderCache());

    final first = repo.load();
    final second = repo.load();
    expect(identical(first, second), isTrue);
    expect(calls, 1);

    gate.complete(sample);
    await first;
    await second;
    await repo.load();
    expect(calls, 2);
  });
}
```

`expectLater` ကို await လုပ်တာက Future error ကို test framework က အမှန်တကယ် စောင့်စစ်နိုင်ဖို့ပါ။ Cache failure test နှစ်ခုမှာ class တစ်ခုတည်းကို fake သုံးထားပေမဲ့ behavior က မတူဘူး။ Remote success ဖြစ်လို့ write() ခေါ်ရင် exception ပေးမယ်။ Remote failure ဖြစ်လို့ read() ခေါ်ရင် FormatException ပေးမယ်။ Completer က Future ဘယ်အချိန်ပြီးမလဲ ကို test ကိုယ်တိုင် ထိန်းနိုင်အောင်လုပ်ပေးတယ်။ အချိန်တစ်ခု sleep လုပ်မယ့်အစား concurrent calls နှစ်ခုစလုံး same Future ဟုတ်မဟုတ် စစ်ပါတယ်။

```bash
flutter test test/order_repository_test.dart
```

မျှော်လင့်ရတဲ့ result က tests 7 ခု pass ဖြစ်တာပါ။ Error ဖြစ်ရင် assertion line ကိုကြည့်ပြီး ပထမဆုံး policy အမှန်မမှန် စစ်ပါ။ Test အောင်ဖို့ production code ကို မမှန်တဲ့ expected value နဲ့ အတင်းကိုက်အောင် မပြောင်းပါနဲ့။ ဥပမာ fallback timestamp ကို noon လို့ assert လုပ်ထားရင် test ကို morning ဖြစ်အောင် ပြင်ရမှာပါ။

## Provider tests — state နဲ့ overrides

`test/orders_providers_test.dart` ဖန်တီးပါ။

```dart
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:order_tracker/features/orders/domain/order.dart';
import 'package:order_tracker/features/orders/data/order_cache.dart';
import 'package:order_tracker/features/orders/presentation/orders_providers.dart';

void main() {
  test('provider loads from overridden dependencies', () async {
    final cache = MemoryOrderCache();
    final container = ProviderContainer.test(overrides: [
      orderCacheProvider.overrideWith((ref) => cache),
      orderLoaderProvider.overrideWith((ref) => () async => [
        const Order(id: 'TEST-1', title: 'Tea', status: 'Shipped'),
      ]),
    ]);

    final snapshot = await container.read(ordersProvider.future);
    expect(snapshot.orders.single.id, 'TEST-1');
    expect(cache.value!.orders.single.title, 'Tea');
  });

  test('draft list is immutable and independent of remote data', () {
    final container = ProviderContainer.test();
    final initial = container.read(draftsProvider);
    final notifier = container.read(draftsProvider.notifier);

    notifier.add('  Tea bags  ');
    notifier.add('   ');

    final result = container.read(draftsProvider);
    expect(initial, isEmpty);
    expect(result.single.id, 'DRAFT-1');
    expect(result.single.title, 'Tea bags');
    expect(() => result.clear(), throwsUnsupportedError);
  });

  test('new container starts with a separate draft state', () {
    final first = ProviderContainer.test();
    final second = ProviderContainer.test();

    first.read(draftsProvider.notifier).add('Tea');
    expect(first.read(draftsProvider), hasLength(1));
    expect(second.read(draftsProvider), isEmpty);
  });
}
```

Riverpod 3 ရဲ့ ProviderContainer.test က test ပြီးရင် container ကို dispose လုပ်ပေးတယ်။ Unit test မှာ widget tree မရှိလည်း provider ကို read လို့ရပါတယ်။ Override မလုပ်ရင် default orderCacheProvider က platform preferences plugin ကို သုံးမယ်။ Test မှာ real plugin dependency ကို ထည့်မသုံးဘဲ orderCacheProvider ကို memory object ဖြင့် override လုပ်တာက အရေးကြီးတယ်။ `ordersProvider.future` ကို read လုပ်ရင် async data ပြီးအောင် စောင့်နိုင်တယ်။ `container.read(ordersProvider)` ကတော့ ချက်ချင်း AsyncValue ပြန်လာမှာဖြစ်လို့ တစ်ကြိမ်တည်းဖတ်ပြီး data ရပြီလို့ မယူဆနိုင်ဘူး။

## Widget tests — user တကယ်မြင်ရတဲ့ state

Basics ရဲ့ `test/widget_test.dart` ကို အောက်က code နဲ့ အစားထိုးပါ။ မူလ `OrderTrackerApp(loadOrders: ...)` constructor မရှိတော့လို့ ProviderScope override သုံးမယ်။

```dart
import 'dart:async';

import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:order_tracker/main.dart';
import 'package:order_tracker/features/orders/domain/order.dart';
import 'package:order_tracker/features/orders/data/order_api.dart';
import 'package:order_tracker/features/orders/data/order_cache.dart';
import 'package:order_tracker/features/orders/presentation/orders_providers.dart';

const sample = [
  Order(id: 'A-101', title: 'Coffee beans', status: 'Shipped'),
  Order(id: 'A-102', title: 'Paper filters', status: 'Delivered'),
];

Widget testApp(OrderLoader loader, MemoryOrderCache cache) {
  return ProviderScope(
    overrides: [
      orderLoaderProvider.overrideWith((ref) => loader),
      orderCacheProvider.overrideWith((ref) => cache),
    ],
    child: const OrderTrackerApp(),
  );
}

void main() {
  testWidgets('loading resolves to order rows', (tester) async {
    final gate = Completer<List<Order>>();
    await tester.pumpWidget(testApp(() => gate.future, MemoryOrderCache()));

    expect(find.byType(CircularProgressIndicator), findsOneWidget);
    gate.complete(sample);
    await tester.pumpAndSettle();

    expect(find.text('Coffee beans'), findsOneWidget);
    expect(find.text('Paper filters'), findsOneWidget);
  });

  testWidgets('retry recovers after first error', (tester) async {
    var calls = 0;
    await tester.pumpWidget(testApp(() async {
      calls++;
      if (calls == 1) throw const OrderRequestException(503);
      return sample;
    }, MemoryOrderCache()));
    await tester.pumpAndSettle();

    expect(find.text('Could not load orders'), findsOneWidget);
    expect(calls, 1);
    await tester.tap(find.text('Retry'));
    await tester.pumpAndSettle();

    expect(find.text('Coffee beans'), findsOneWidget);
    expect(calls, 2);
  });

  testWidgets('cached fallback clearly identifies older data', (tester) async {
    final cache = MemoryOrderCache();
    await cache.write(CachedOrders(sample, DateTime.utc(2026, 1, 1, 8)));

    await tester.pumpWidget(testApp(
      () async => throw const OrderRequestException(503),
      cache,
    ));
    await tester.pumpAndSettle();

    expect(find.textContaining('Cached · Remote unavailable'), findsOneWidget);
    expect(find.text('Coffee beans'), findsOneWidget);
    expect(find.text('Could not load orders'), findsNothing);
  });

  testWidgets('filter, validation, draft and refresh keep their roles', (tester) async {
    var calls = 0;
    await tester.pumpWidget(testApp(() async {
      calls++;
      return sample;
    }, MemoryOrderCache()));
    await tester.pumpAndSettle();

    await tester.tap(find.text('Delivered only'));
    await tester.pumpAndSettle();
    expect(find.text('Coffee beans'), findsNothing);
    expect(find.text('Paper filters'), findsOneWidget);
    expect(calls, 1);

    await tester.tap(find.text('Add draft'));
    await tester.pumpAndSettle();
    await tester.tap(find.text('Save'));
    await tester.pump();
    expect(find.text('Enter an order name'), findsOneWidget);
    await tester.enterText(find.byType(TextFormField), 'Tea bags');
    await tester.tap(find.text('Save'));
    await tester.pumpAndSettle();

    expect(find.text('DRAFT-1 · Draft'), findsOneWidget);
    expect(find.text('Coffee beans'), findsOneWidget);
    expect(calls, 1);

    await tester.tap(find.byTooltip('Refresh orders'));
    await tester.pumpAndSettle();
    expect(find.text('Tea bags'), findsOneWidget);
    expect(calls, 2);
  });
}
```

ပထမ test မှာ loading spinner လည်နေတုန်း `pumpAndSettle` မခေါ်ပါနဲ့။ Animation မရပ်ဘဲ အချိန်ကုန်သွားနိုင်တယ်။ အရင်ဆုံး Completer ကို complete လုပ်ပြီးမှ UI settle ဖြစ်အောင် pump လုပ်တယ်။ Retry test မှာ 503 တစ်ကြိမ်ပဲ ပြန်ပေးလို့ button နှိပ်တဲ့အခါ ဒုတိယ attempt က success ဖြစ်မယ်။ Automatic retry ပိတ်ထားလို့ calls အရေအတွက် တိတိကျကျ စစ်နိုင်တယ်။ Test မှာ app state ကို inspect လုပ်ရုံမဟုတ်ဘဲ user မြင်တဲ့ text နဲ့ button action တို့ကို စစ်ထားတယ်။

```bash
dart format lib test
flutter analyze
flutter test
```

Expected (ဥပမာ output): `All tests passed!` — စုစုပေါင်း 14 tests ဖြစ်ရမယ်။ Analyzer က error မပေးသင့်ပါဘူး။ တကယ့် preferences storage ကို ဒီ tests က မစမ်းသေးတာကို မှတ်ထားပါ။ `MissingPluginException` ရရင် test overrides တွေ scope အောက်မှာရှိမရှိ စစ်ပါ။ `No ProviderScope found` ရရင် app ကို root scope နဲ့ wrap လုပ်ထားမထား ကြည့်ပါ။ `pumpAndSettle timed out` ရရင် Future အမြဲ pending ဖြစ်နေသလား၊ spinner မရပ်သေးဘူးလား စစ်ပါ။

## နားလည်မှုစစ်ဆေးချက်

- MemoryOrderCache test pass ဖြစ်တာက app restart ကျော်ပြီး real data ပြန်ရမယ်လို့ အာမခံလား။ **အဖြေ:** မဟုတ်၊ device ပေါ်မှာ preferences plugin ပါ စမ်းရမယ်။
- Provider ကို fake dependency ပေးတာ ဘာကြောင့်လဲ။ **အဖြေ:** UI နဲ့ data policy ကို platform/network မရှိဘဲ predictable input ဖြင့် စစ်နိုင်ဖို့။
- Draft test က calls အရေအတွက်ပါ ဘာကြောင့် စစ်သလဲ။ **အဖြေ:** Draft state ပြောင်းတာနဲ့ network request အသစ် မထွက်ကြောင်း behavior ကို စစ်ဖို့။
- Test ပျက်သွားရင် ပထမဆုံး စစ်ရမယ့်အရာကဘာလဲ။ **အဖြေ:** Expected behavior၊ dependency setup နဲ့ actual result တို့ကို ခွဲစစ်ပါ။

ဖတ်ရန်: [Flutter testing overview](https://docs.flutter.dev/testing/overview) · [Plugins in Flutter tests](https://docs.flutter.dev/testing/plugins-in-tests) · [Testing Riverpod providers](https://riverpod.dev/docs/how_to/testing).
