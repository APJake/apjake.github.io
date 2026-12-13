---
title: "၃။ Riverpod Providers၊ State Ownership နှင့် UI Refactor"
---

Order စာရင်းမှာ Retry နှိပ်လိုက်တယ်ဆိုပါစို့။ Screen ရဲ့ အလုပ်က request ကို ဘယ် URL ဆီပို့ရမလဲ စဉ်းစားတာ မဟုတ်တော့ဘူး။ Orders provider ကို data အသစ် ပြန်တွက်ဖို့ ပြောလိုက်ရုံပါ။ Provider က repository ကိုခေါ်ပြီး UI က loading၊ data၊ error တို့ကို စောင့်ကြည့်မယ်။ Form route ကနေ Tea bags ပြန်ရလာရင်လည်း Drafts Notifier ကို add လုပ်ခိုင်းမယ်။ Draft ထည့်ရုံနဲ့ HTTP request ထပ်မပို့ပါဘူး။

ဒီလို UI ကို state ရဲ့ ပြောင်းလဲမှုနောက် လိုက်စေတဲ့ပုံစံကို reactive state management လို့ ခေါ်နိုင်တယ်။ Riverpod မှာ provider က state ကို ဘယ်လို ဖန်တီးမလဲ ဖော်ပြတဲ့ definition ဖြစ်ပြီး အဲဒီ state ကို container က ထိန်းထားတယ်။ Flutter မှာ `ProviderScope` က container တစ်ခုကို widget tree ဆီ ပေးပါတယ်။ Global variable တစ်ခုထဲက mutable list ကို screen အားလုံးက လွတ်လပ်စွာ ပြောင်းတာနဲ့ မတူဘူး။ Test တစ်ခုစီအတွက် scope သီးသန့် ဖန်တီးနိုင်သလို dependency ကိုလည်း အစားထိုးနိုင်တယ်။

## ဘယ် provider ကို ဘာအတွက် ရွေးမလဲ

| Provider | အသုံးပြုမယ့် example |
| --- | --- |
| Provider | OrderLoader၊ OrderCache၊ OrderRepository object တွေ တည်ဆောက်ပြီး ပြန်သုံး |
| FutureProvider | Async order snapshot ကို load လုပ်ပြီး loading/data/error သိစေ |
| NotifierProvider | Draft list ထိန်းပြီး add လို event ကို method အဖြစ် ထုတ်ပေး |
| AsyncNotifierProvider | Async state ကို method တွေနဲ့ ထပ်ပြောင်းဖို့လိုလာရင် သုံးနိုင် (ဒီ lab မှာ မလိုသေး) |

Riverpod 3 မှာ code generation မပါဘဲ ရေးလို့ရပါတယ်။ ဒီ app အတွက် build_runner မထည့်ပါဘူး။ Dependency declaration နဲ့ state update နှစ်ခုကို နားလည်ပြီးမှ annotation နဲ့ generated code ကို လေ့လာတာ ပိုလွယ်မယ်။ Provider တစ်ခုက တခြား provider ကို `ref.watch` လုပ်ရင် dependency ပြောင်းသွားတဲ့အခါ သူ့ result ကိုလည်း ပြန်တွက်နိုင်တယ်။ Dependency ကို constructor ကနေ repository ဆီပေးပြီး repository ထဲကို ref မထည့်ပါဘူး။ ဒါကြောင့် repository ကို Riverpod မလိုဘဲ unit test ရေးလို့ရတယ်။

## Provider definitions ရေးမယ်

`lib/features/orders/presentation/orders_providers.dart` ဖန်တီးပါ။ Chapter 2 ရဲ့ packages ထည့်ပြီးသား ဖြစ်ရမယ်။

```dart
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:shared_preferences/shared_preferences.dart';

import '../data/order_api.dart';
import '../data/order_cache.dart';
import '../data/order_repository.dart';
import '../domain/order.dart';

final orderLoaderProvider = Provider<OrderLoader>((ref) {
  return demoOrderLoader(
    offline: const bool.fromEnvironment('DEMO_OFFLINE'),
  );
});

final orderCacheProvider = Provider<OrderCache>((ref) {
  return PreferencesOrderCache(SharedPreferencesAsync());
});

final orderRepositoryProvider = Provider<OrderRepository>((ref) {
  return OrderRepository(
    ref.watch(orderLoaderProvider),
    ref.watch(orderCacheProvider),
  );
});

final ordersProvider = FutureProvider<OrderSnapshot>((ref) {
  return ref.watch(orderRepositoryProvider).load();
}, retry: (_, _) => null);

class DraftsNotifier extends Notifier<List<Order>> {
  @override
  List<Order> build() => const [];

  void add(String title) {
    final name = title.trim();
    if (name.isEmpty) return;

    final draft = Order(
      id: 'DRAFT-${state.length + 1}',
      title: name,
      status: 'Draft',
    );
    state = List<Order>.unmodifiable([draft, ...state]);
  }
}

final draftsProvider = NotifierProvider<DraftsNotifier, List<Order>>(
  DraftsNotifier.new,
);
```

`orderLoaderProvider` ကို app စတင်စဉ် `DEMO_OFFLINE` ဆိုတဲ့ compile-time flag နဲ့ ဖန်တီးထားတယ်။ Flag မပေးရင် false ဖြစ်တယ်။ Demo flag ကို production connectivity detector လို့ မယူဆပါနဲ့။ Provider definitions တွေကို top-level မှာ ထားပေမဲ့ actual instance နဲ့ cached state က scope ထဲမှာ ရှိတာပါ။

`ordersProvider` ကို screen က ပထမဆုံး watch လုပ်မှ repository ကို ခေါ်ပြီး state စတင်တည်ဆောက်မယ်။ Future မပြီးသေးရင် AsyncLoading၊ ပြီးရင် AsyncData သို့မဟုတ် AsyncError ရနိုင်တယ်။ Riverpod 3 ရဲ့ automatic retry ကို ဒီ provider အတွက် `retry: (_, _) => null` နဲ့ ပိတ်ထားတယ်။ Dart 3.9 မှာ underscore wildcard parameter နှစ်ခု ရေးလို့ရပါတယ်။ ရည်ရွယ်ချက်က lab မှာ Retry button ကို နှိပ်မှ request ထပ်ပို့အောင် ထိန်းဖို့ပါ။ Production မှာ retry လိုမလို၊ backoff ဘယ်လိုလုပ်မလဲကို error အမျိုးအစားလိုက် သီးသန့် ဒီဇိုင်းလုပ်ရမယ်။

`DraftsNotifier.build` က initial list ကို ပေးတယ်။ `add` က list အဟောင်းထဲ insert မလုပ်ဘဲ list အသစ်တစ်ခု assign လုပ်တယ်။ Notifier state update ကို Riverpod က subscriber ဆီ အသိပေးနိုင်ဖို့ state အသစ် ဖန်တီးတာ အရေးကြီးတယ်။ Immutable list ကြောင့် screen က `state.add` လို တိုက်ရိုက် ပြင်မရဘူး။ ဒီ demo မှာ draft delete မပါသေးလို့ length + 1 ဖြင့် id လုပ်လို့ရပေမဲ့ delete၊ sync၊ device အများကြီး ပါလာရင် collision မဖြစ်စေမယ့် stable id လိုမယ်။ Server ids မှာ DRAFT- prefix မသုံးဘူးဆိုတဲ့ lab convention လည်း ရှိပါတယ်။

## Scope ကို app root မှာ ထည့်မယ်

`lib/main.dart` ကို အစားထိုးပါ။ Basics ရဲ့ `loadOrders` constructor argument ကို မသုံးတော့ဘူး။ Dependency အစားထိုးရာမှာ scope overrides ကို သုံးမယ်။

```dart
import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'features/orders/presentation/order_list_screen.dart';

void main() {
  runApp(const ProviderScope(child: OrderTrackerApp()));
}

class OrderTrackerApp extends StatelessWidget {
  const OrderTrackerApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'Order Tracker',
      theme: ThemeData(colorSchemeSeed: Colors.teal),
      home: const OrderListScreen(),
    );
  }
}
```

`ProviderScope` ကို MaterialApp အပြင်ဘက်ထားလို့ Navigator က ဖွင့်ပေးတဲ့ routes တွေကပါ provider ကို အသုံးပြုနိုင်မယ်။ Scope ကို screen တစ်ခုစီမှာ အသစ်ပြန်ဆောက်နေရင် provider state များကို သီးခြား container ထဲ တွေ့နိုင်ပြီး အတူတူဖြစ်မယ်လို့ မယူဆသင့်ဘူး။ Root scope တစ်ခုနဲ့ ဒီ lab အတွက် လုံလောက်ပါတယ်။

## Orders screen ကို ConsumerStatefulWidget ပြောင်းမယ်

`lib/features/orders/presentation/order_list_screen.dart` ကို အောက်က code နဲ့ အစားထိုးပါ။ Basics က `order_rows.dart`၊ `order_details_screen.dart` နဲ့ `order_form_screen.dart` ကို အခန်း ၁ မှာ ရွှေ့ထားသလို ဆက်သုံးပါ။

```dart
import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';

import '../domain/order.dart';
import 'order_details_screen.dart';
import 'order_form_screen.dart';
import 'order_rows.dart';
import 'orders_providers.dart';

class OrderListScreen extends ConsumerStatefulWidget {
  const OrderListScreen({super.key});

  @override
  ConsumerState<OrderListScreen> createState() => _OrderListScreenState();
}

class _OrderListScreenState extends ConsumerState<OrderListScreen> {
  bool _showDeliveredOnly = false;

  void _openOrder(Order order) {
    Navigator.of(context).push<void>(
      MaterialPageRoute<void>(builder: (_) => OrderDetailsScreen(order: order)),
    );
  }

  Future<void> _addDraft() async {
    final name = await Navigator.of(context).push<String>(
      MaterialPageRoute<String>(builder: (_) => const OrderFormScreen()),
    );
    if (!mounted || name == null) return;

    ref.read(draftsProvider.notifier).add(name);
    setState(() => _showDeliveredOnly = false);
  }

  @override
  Widget build(BuildContext context) {
    final orders = ref.watch(ordersProvider);
    final drafts = ref.watch(draftsProvider);
    final ready = !orders.isLoading && orders.hasValue && !orders.hasError;

    return Scaffold(
      appBar: AppBar(
        title: const Text('Orders'),
        actions: [
          IconButton(
            tooltip: 'Refresh orders',
            onPressed: orders.isLoading ? null : () => ref.invalidate(ordersProvider),
            icon: const Icon(Icons.refresh),
          ),
        ],
      ),
      floatingActionButton: ready
          ? FloatingActionButton.extended(
              onPressed: _addDraft,
              label: const Text('Add draft'),
              icon: const Icon(Icons.add),
            )
          : null,
      body: SafeArea(
        child: orders.when<Widget>(
          skipLoadingOnRefresh: false,
          loading: () => const Center(child: CircularProgressIndicator()),
          error: (error, stack) => Center(
            child: Column(
              mainAxisSize: MainAxisSize.min,
              children: [
                const Text('Could not load orders'),
                FilledButton(
                  onPressed: () => ref.invalidate(ordersProvider),
                  child: const Text('Retry'),
                ),
              ],
            ),
          ),
          data: (snapshot) {
            final all = [...drafts, ...snapshot.orders];
            final visible = _showDeliveredOnly
                ? all.where((order) => order.status == 'Delivered').toList()
                : all;
            return Column(
              children: [
                if (snapshot.isCached)
                  Padding(
                    padding: const EdgeInsets.all(12),
                    child: Text(
                      'Cached · Remote unavailable\nLast fetched: '
                      '${snapshot.data.fetchedAt.toLocal()}',
                    ),
                  ),
                if (snapshot.cacheWriteFailed)
                  const Padding(
                    padding: EdgeInsets.all(12),
                    child: Text('Could not save offline cache'),
                  ),
                FilterChip(
                  label: const Text('Delivered only'),
                  selected: _showDeliveredOnly,
                  onSelected: (value) => setState(() => _showDeliveredOnly = value),
                ),
                Expanded(
                  child: OrderRows(orders: visible, onOpen: _openOrder),
                ),
              ],
            );
          },
        ),
      ),
    );
  }
}
```

`ConsumerStatefulWidget` က မူလ StatefulWidget လို local state နဲ့ lifecycle ကို ဆက်သုံးနိုင်ပြီး ConsumerState မှာ `ref` ကိုလည်း ရပါတယ်။ Filter bool ကို widget ထဲမှာ ထားသေးတယ်။ `mounted` စစ်တာက Navigator Future ပြန်လာတဲ့အချိန် screen ရှိနေသေးကြောင်း စစ်တာပါ။ Form route က null ပြန်လာရင် draft ထည့်စရာ မရှိဘူး။ Add method က provider state ပြောင်းပြီး `ref.watch(draftsProvider)` ရှိတဲ့ widget ကို Riverpod က rebuild လုပ်ပေးမယ်။ Filter ကို false ပြန်ထားဖို့ local setState သုံးတယ်။ State နှစ်ခုက owner မတူပေမဲ့ ရည်ရွယ်ချက် မတူလို့ duplication မဟုတ်ဘူး။

## Event တစ်ခုကနေ UI ပြန်ပြောင်းတဲ့ အစဉ်

![Refresh နှိပ်ပြီး UI က provider ကို invalidate လုပ်တယ်။ Provider က repository ကို ခေါ်တယ်။ Repository က snapshot ပြန်ပေးရင် provider state ပြောင်းပြီး UI ပြန် build ဖြစ်တယ်။](refresh-sequence.png)

- `ref.watch(provider)` ကို build သို့မဟုတ် provider calculation ထဲမှာ သုံးပြီး result ပြောင်းရင် ပြန်တွက်စေတယ်။
- `ref.read(provider)` က လက်ရှိ value ကို တစ်ကြိမ်ဖတ်တယ်။ Button callback ထဲမှာ Notifier method ခေါ်ဖို့ သင့်တော်တယ်။ UI က read တစ်ခုတည်းသုံးရင် နောက် state update ကို subscription လုပ်မထားဘူး။
- `ref.listen` က state ပြောင်းတဲ့ event အပေါ် side effect လုပ်ဖို့ သင့်တော်တယ်။ ဥပမာ error ပြောင်းလာချိန် SnackBar ပြမယ်။ ဒီ demo မှာ inline error label ရှိလို့ listener မထည့်သေးဘူး။
- `ref.invalidate(ordersProvider)` က provider ကို ပြန်တွက်စေတယ်။ UI က watch လုပ်နေတော့ request ထပ်စတင်ပြီး result ပြောင်းလာမယ်။ `ref.refresh` က invalidate ပြီး value ကို ချက်ချင်း read လုပ်လိုက်တာနဲ့ တူပါတယ်။

AsyncValue မှာ refresh ချိန် အဟောင်း value ပါနိုင်တယ်။ ဒီ lab မှာ `skipLoadingOnRefresh: false` ထည့်ထားတာကြောင့် request အတွင်း spinner ပြမယ်။ Screen ပေါ် အဟောင်း list ဆက်ထားပြီး progress indicator သေးသေးပြတဲ့ UX ကို production app မှာ ရွေးနိုင်ပါတယ်။ အရေးကြီးတာက loading ဖြစ်နေရင် request အသစ် ထပ်ခေါ်မယ့် Refresh button ကို disable လုပ်ထားတာပါ။ Repository ကလည်း တစ်ပြိုင်နက် call တွေကို စုပေးထားတယ်။

Details route က လက်ရှိ Order object ကို snapshot အဖြစ် လက်ခံထားသေးတယ်။ Details ဖွင့်ထားစဉ် server status ပြောင်းလဲတာ အလိုအလျောက်မသိနိုင်ဘူး။ နောက်ပိုင်း live details လိုရင် id ကို pass လုပ်ပြီး အဲဒီ id နဲ့ provider မှာ lookup လုပ်ပါ။ List refresh ရတာနဲ့ details ထဲက အဟောင်း immutable object ကို တိတ်တဆိတ် ပြင်လို့မရတာကို သတိထားပါ။

## Run လုပ်ပြီး မူလ behavior ကို စစ်မယ်

```bash
dart format lib
flutter analyze lib
flutter run
```

မူလ widget test က `OrderTrackerApp(loadOrders: ...)` ကို ခေါ်နေသေးလို့ chapter 4 မှာ အစားထိုးမပြီးခင် project-wide analyzer/test fail နိုင်တယ်။ အခု `lib` ကိုပဲ စစ်ပါ။ App က 350 ms လောက် mock response စောင့်ပြီး Coffee beans နဲ့ Paper filters ပြသင့်တယ်။ Delivered only ကို ရွေးရင် Paper filters တစ်ခုပဲ ကျန်မယ်။ Add draft မှာ Tea bags ထည့်ရင် DRAFT-1 ပြမယ်။ Refresh orders နှိပ်ရင် draft မပျောက်ဘဲ remote list ပြန်ရမယ်။ ProviderScope မထည့်မိလျှင် provider မတွေ့ကြောင်း error ရနိုင်တယ်။ Hot reload မဟုတ်ဘဲ full restart လုပ်ပြီး main entrypoint ကို စစ်ပါ။

## နားလည်မှုစစ်ဆေးချက်

1. Filter bool ကို Riverpod ထဲ မရွှေ့ထားတာ architecture မှားသလား။
2. Draft ထည့်လိုက်ရင် ordersProvider ကို invalidate လုပ်ဖို့ လိုလား။
3. AsyncValue က data ပေးပြီးရင် အဲဒီ data က restart ပြီးလည်း အမြဲတမ်း ရှိနေမလား။
4. Retry ကို build method ထဲမှာ ခေါ်နေရင် ဘာဖြစ်နိုင်လဲ။

**အဖြေ။** (၁) မမှား၊ route-local state ဖြစ်လို့ local owner ပိုသင့်တော်တယ်။ (၂) မလို၊ draft list သီးခြားပြောင်းတယ်။ (၃) မဟုတ်၊ Riverpod state က memory ထဲမှာရှိပြီး cache က storage ထဲမှာရှိတယ်။ (၄) Build တိုင်း request ပြန်စပြီး loading loop ဖြစ်နိုင်တယ်။ Event callback ကနေ invalidate လုပ်ပါ။

ဖတ်ရန်: [ProviderScope နှင့် container](https://riverpod.dev/docs/concepts2/containers) · [Providers](https://riverpod.dev/docs/concepts2/providers) · [Refs](https://riverpod.dev/docs/concepts2/refs) · [Automatic retry](https://riverpod.dev/docs/concepts2/retry) · [AsyncValue API](https://pub.dev/documentation/flutter_riverpod/latest/flutter_riverpod/AsyncValue-class.html).
