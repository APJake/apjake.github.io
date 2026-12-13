---
title: "၂။ Repository၊ HTTP နှင့် Persistent Cache"
---

မနက်က A-101 ကို Shipped လို့ ကြည့်ထားတယ်။ နေ့လယ်မှာ internet မရတော့ဘူး။ စာရင်းလုံးဝ ပျောက်သွားတာထက် မနက်က သိခဲ့တဲ့ status ကို timestamp နဲ့ Cached ဆိုတဲ့ label တွဲပြီး ပြရင် user က ပိုအဆင်ပြေမယ်။ ဒါပေမဲ့ အဲဒီ status က အခုအချိန်အထိ မှန်တယ်လို့ အာမခံလို့ မရဘူး။ အဲဒါကြောင့် နောက်ဆုံး အောင်မြင်စွာရခဲ့တဲ့ data ကို **cache** ထားပြီး fresh data နဲ့ မရောထွေးစေရပါမယ်။

ဒီ app ရဲ့ policy ကို network-first လို့ ရွေးမယ်။ Request အောင်မြင်ရင် remote data ကို အဓိကသုံးမယ်။ Request ပျက်ပြီး cache ရှိရင် အဟောင်းကို ပြမယ်။ Cache မရှိရင် error ပြမယ်။ Offline-first ဆိုတဲ့စကားကို အသုံးပြုရာမှာ ဒီ lab က offline read fallback သာပါဝင်ပြီး offline order submission၊ background sync သို့မဟုတ် server conflict resolution မပါဘူး။

![HTTP request အောင်မြင်ရင် cache ရေးပြီး fresh snapshot ပြန်ပေးတယ်။ Request ပျက်ရင် cache ဖတ်ပြီး ရှိလျှင် cached snapshot၊ မရှိလျှင် error ပြန်ပေးတယ်။](cache-flow.png)

Project root မှာ အောက်က command run ပါ။ Chapter 3 အတွက် Riverpod ကိုပါ တစ်ခါတည်း ထည့်မယ်။

```bash
flutter pub add 'flutter_riverpod:3.3.2'
flutter pub add 'shared_preferences:2.5.5'
flutter pub get
```

`pubspec.yaml` ထဲမှာ dependency နှစ်ခု ပေါ်လာပြီး resolver success ဖြစ်ရမယ်။ Windows Command Prompt မှာ single quotes ကို မသုံးဘဲ `flutter pub add flutter_riverpod:3.3.2` လို့ run ပါ။ `flutter run` လုပ်ထားစဉ် native plugin အသစ်ထည့်ရင် hot reload တစ်ခုတည်းနဲ့ မလုံလောက်နိုင်လို့ app ကို stop ပြီး restart လုပ်ပါ။

## Model နဲ့ JSON codec ကို ခွဲမယ်

`lib/features/orders/domain/order.dart` ကို အောက်က code နဲ့ အစားထိုးပါ။ Basics ထဲက sampleOrders ကို domain မှာ မထားတော့ပါဘူး။ HTTP fixture ကို data layer မှာ ထားမယ်။

```dart
class Order {
  const Order({required this.id, required this.title, required this.status});

  final String id;
  final String title;
  final String status;
}
```

`lib/features/orders/data/order_codec.dart` ကို ဖန်တီးပါ။

```dart
import '../domain/order.dart';

List<Order> readOrders(Object? data) {
  if (data is! List) {
    throw const FormatException('Expected an order list');
  }
  return List<Order>.unmodifiable(data.map(_readOrder));
}

Order _readOrder(Object? item) {
  if (item is! Map<String, dynamic>) {
    throw const FormatException('Expected an order object');
  }
  final id = item['id'];
  final title = item['title'];
  final status = item['status'];
  if (id is! String || title is! String || status is! String) {
    throw const FormatException('Order fields must be strings');
  }
  return Order(id: id, title: title, status: status);
}

List<Map<String, String>> writeOrders(List<Order> orders) => [
  for (final order in orders)
    {'id': order.id, 'title': order.title, 'status': order.status},
];
```

Codec ဆိုတာ data representation တစ်ခုကနေ နောက်တစ်ခုကို ပြောင်းပေးတဲ့ code ပါ။ HTTP JSON နဲ့ cache JSON ကို ဖတ်ရာမှာ rule တူတဲ့အတွက် function တစ်ခုကို ပြန်သုံးတယ်။ Order object မှာ final fields ရှိပြီး list ကိုပါ unmodifiable လုပ်ထားတာကြောင့် consumer က list ထဲကို မတော်တဆ insert လုပ်လို့ မရတော့ဘူး။ `final List` တစ်ခုတည်းက variable ကို တခြား list တစ်ခုနဲ့ assign မလုပ်နိုင်တာသာ ဖြစ်ပြီး list content ကို ပြောင်းလို့ရသေးတာ သတိပြုပါ။

## HTTP service: အပြင်က data ရယူမယ်

`lib/features/orders/data/order_api.dart` ကို အောက်က code နဲ့ အစားထိုးပါ။ Basics ရဲ့ `OrderLoader` နဲ့ `demoOrderLoader` ကို ဆက်ထိန်းထားလို့ လက်ရှိ UI က chapter 3 မတိုင်ခင်လည်း ခေါ်နိုင်ပါတယ်။

```dart
import 'dart:convert';
import 'package:http/http.dart' as http;
import 'package:http/testing.dart';
import '../domain/order.dart';
import 'order_codec.dart';

typedef OrderLoader = Future<List<Order>> Function();

class OrderRequestException implements Exception {
  const OrderRequestException(this.statusCode);
  final int statusCode;
  @override
  String toString() => 'GET /orders returned $statusCode';
}

Future<List<Order>> fetchOrders(http.Client client) async {
  final response = await client
      .get(Uri.https('orders.example.com', '/orders'))
      .timeout(const Duration(seconds: 5));
  if (response.statusCode != 200) {
    throw OrderRequestException(response.statusCode);
  }
  return readOrders(jsonDecode(response.body));
}

OrderLoader demoOrderLoader({
  bool failFirstRequest = false,
  bool offline = false,
}) {
  var attempts = 0;
  return () async {
    final client = MockClient((request) async {
      await Future<void>.delayed(const Duration(milliseconds: 350));
      if (request.method != 'GET' || request.url.path != '/orders') {
        return http.Response('Not found', 404);
      }
      attempts++;
      if (offline || (failFirstRequest && attempts == 1)) {
        return http.Response('Service unavailable', 503);
      }
      return http.Response(jsonEncode([
        {'id': 'A-101', 'title': 'Coffee beans', 'status': 'Shipped'},
        {'id': 'A-102', 'title': 'Paper filters', 'status': 'Delivered'},
      ]), 200);
    });
    try {
      return await fetchOrders(client);
    } finally {
      client.close();
    }
  };
}
```

Service က HTTP status စစ်ပြီး response ကို Order list ပြောင်းပေးရုံပါ။ `503` က service မရနိုင်သေးတာကို mock လုပ်ထားတဲ့ response ဖြစ်ပြီး airplane mode ကို တကယ်ဖွင့်လိုက်တာ မဟုတ်ပါဘူး။ `orders.example.com` ကို internet ပေါ်က real server လို့ မယူဆပါနဲ့။ MockClient က request ကို local function ဆီ ပို့တာပါ။ Real HTTP client ချိတ်တဲ့အခါ timeout၊ auth၊ TLS၊ error codes အစရှိတာတွေ ထပ်စဉ်းစားရမယ်။ Timeout ဆိုတာ response စောင့်မယ့် အချိန်ကန့်သတ်ခြင်း ဖြစ်တယ်။ Future.timeout က network operation ကို အလိုအလျောက် cancel လုပ်တယ်လို့ မဆိုလိုပါဘူး။

## Local cache: order snapshot တစ်စုံ သိမ်းမယ်

`lib/features/orders/data/order_cache.dart` ကို ဖန်တီးပါ။

```dart
import 'dart:convert';
import 'package:shared_preferences/shared_preferences.dart';
import '../domain/order.dart';
import 'order_codec.dart';

class CachedOrders {
  CachedOrders(List<Order> orders, this.fetchedAt)
      : orders = List<Order>.unmodifiable(orders);
  final List<Order> orders;
  final DateTime fetchedAt;
}

abstract interface class OrderCache {
  Future<CachedOrders?> read();
  Future<void> write(CachedOrders value);
}

class PreferencesOrderCache implements OrderCache {
  PreferencesOrderCache(this._prefs);
  final SharedPreferencesAsync _prefs;
  static const key = 'orders.remote.v1';

  @override
  Future<CachedOrders?> read() async {
    final raw = await _prefs.getString(key);
    if (raw == null) return null;
    final data = jsonDecode(raw);
    if (data is! Map<String, dynamic> || data['fetchedAt'] is! String) {
      throw const FormatException('Invalid cached snapshot');
    }
    return CachedOrders(
      readOrders(data['orders']),
      DateTime.parse(data['fetchedAt'] as String).toUtc(),
    );
  }

  @override
  Future<void> write(CachedOrders value) async {
    await _prefs.setString(key, jsonEncode({
      'fetchedAt': value.fetchedAt.toUtc().toIso8601String(),
      'orders': writeOrders(value.orders),
    }));
  }
}

class MemoryOrderCache implements OrderCache {
  CachedOrders? value;
  @override
  Future<CachedOrders?> read() async => value;
  @override
  Future<void> write(CachedOrders newValue) async {
    value = newValue;
  }
}
```

အရင်က အောင်မြင်ခဲ့တဲ့ order စာရင်းနဲ့ ရခဲ့တဲ့အချိန်ကို JSON object တစ်ခုတည်းမှာ ထည့်ရေးပါတယ်။ Key ထဲက v1 က schema version တစ်ခုပါ။ နောက် format ပြောင်းရင် v2 ကို သတ်မှတ်နိုင်တယ်။ Cache read မှာ key မရှိရင် null ပြန်တယ်။ `orders: []` နဲ့ null မတူဘူး။ Empty order list ဆိုတာ server က အောင်မြင်စွာပြန်ပေးထားတဲ့ data ဖြစ်နိုင်တယ်။ Cache မရှိတာကို empty list လို့ ပြောင်းလိုက်ရင် error ဖြစ်နေတဲ့ user က order မရှိဘူးလို့ မှားနားလည်နိုင်တယ်။

`abstract interface class` က ဘာ methods ရှိရမလဲ သတ်မှတ်ပေးတဲ့ contract ပါ။ Repository က storage implementation အသေးစိတ်ကို သိဖို့မလိုဘူး။ Real app အတွက် preferences implementation၊ tests အတွက် memory implementation ကို တူညီတဲ့ interface နဲ့ အသုံးပြုမယ်။ **Dependency injection** ဆိုတာ class က မိမိလိုအပ်တဲ့ dependency ကို ကိုယ်တိုင်တည်ဆောက်မယ့်အစား အပြင်က ပေးလိုက်တာပါ။ ဒါကြောင့် plugin မစတင်ဘဲ test ထဲက memory cache သုံးလို့ရတယ်။

Preferences က အသေးစား non-critical snapshot အတွက်သာ လွယ်ကူတဲ့ demo ရွေးချယ်မှုပါ။ Data ရေးပြီးပြန်လာတာနဲ့ disk ထဲ အမြဲတမ်း သေချာရေးပြီးပြီလို့ အာမခံမထားပါဘူး။ Critical order/payment၊ tokens၊ user အချက်အလက်တွေ မသိမ်းပါနဲ့။ ကြီးမားတဲ့ data၊ queries နဲ့ transactions လိုရင် SQLite/Drift စတဲ့ database ကို သုံးဖို့ စဉ်းစားရပါမယ်။

## Repository: data policy ကို နေရာတစ်ခုမှာ စုမယ်

`lib/features/orders/data/order_repository.dart` ကို ဖန်တီးပါ။

```dart
import 'dart:async';
import 'package:http/http.dart' as http;
import '../domain/order.dart';
import 'order_api.dart';
import 'order_cache.dart';

class OrderSnapshot {
  const OrderSnapshot({
    required this.data,
    required this.isCached,
    this.cacheWriteFailed = false,
  });

  final CachedOrders data;
  final bool isCached;
  final bool cacheWriteFailed;
  List<Order> get orders => data.orders;
}

class OrdersUnavailable implements Exception {
  const OrdersUnavailable(this.remoteError, this.cacheError);
  final Object remoteError;
  final Object? cacheError;
  @override
  String toString() => 'No usable order snapshot';
}

class OrderRepository {
  OrderRepository(this._load, this._cache, {DateTime Function()? now})
      : _now = now ?? DateTime.now;

  final OrderLoader _load;
  final OrderCache _cache;
  final DateTime Function() _now;
  Future<OrderSnapshot>? _inFlight;

  Future<OrderSnapshot> load() {
    final pending = _inFlight;
    if (pending != null) return pending;
    final next = _loadOnce().whenComplete(() {
      _inFlight = null;
    });
    _inFlight = next;
    return next;
  }

  Future<OrderSnapshot> _loadOnce() async {
    late final List<Order> orders;
    try {
      orders = await _load();
    } on OrderRequestException catch (error) {
      return _fallback(error);
    } on TimeoutException catch (error) {
      return _fallback(error);
    } on http.ClientException catch (error) {
      return _fallback(error);
    } on FormatException catch (error) {
      return _fallback(error);
    }

    final data = CachedOrders(orders, _now().toUtc());
    var writeFailed = false;
    try {
      await _cache.write(data);
    } on Exception {
      writeFailed = true;
    }
    return OrderSnapshot(
      data: data,
      isCached: false,
      cacheWriteFailed: writeFailed,
    );
  }

  Future<OrderSnapshot> _fallback(Object remoteError) async {
    Object? cacheError;
    CachedOrders? cached;
    try {
      cached = await _cache.read();
    } on Exception catch (error) {
      cacheError = error;
    } on TypeError catch (error) {
      // A stored value with a wrong platform type is unusable.
      cacheError = error;
    }
    if (cached != null) {
      return OrderSnapshot(data: cached, isCached: true);
    }
    throw OrdersUnavailable(remoteError, cacheError);
  }
}
```

`_loadOnce` ကို line အစဉ်အလိုက် ဖတ်ကြည့်ပါ။ HTTP success ဖြစ်ရင် data အသစ်ကို cache ရေးတယ်။ Storage write ပျက်ရင် remote data ကို မပစ်ဘဲ flag တစ်ခုနဲ့ UI ကို ဆက်ပေးတယ်။ HTTP failure၊ timeout သို့မဟုတ် invalid JSON ဆိုရင် cache fallback လုပ်တယ်။ အခြား programming bug တွေကို blanket catch နဲ့ ဖုံးမထားပါဘူး။ Cache ကိုယ်တိုင် corrupt ဖြစ်ရင် remote error နဲ့ cache error နှစ်ခုကို exception ထဲ သိမ်းထားတယ်။ User ကို raw error message အကုန်မပြဘဲ recover လုပ်နိုင်တဲ့ message ကိုသာ UI မှာ ပြမယ်။

`_inFlight` က လက်ရှိ pending Future တစ်ခုရှိနေချိန် load ထပ်ခေါ်လာရင် အတူတူစောင့်စေတယ်။ Repository instance တစ်ခုအတွင်း request နှစ်ခုက တစ်ပြိုင်နက် cache ရေးပြီး အဟောင်းက အသစ်ကို ထပ်ဖုံးတာ မဖြစ်စေဖို့ပါ။ Operation ပြီးသွားရင် whenComplete က pending reference ကို ရှင်းပြီး နောက် request အသစ်ပြန်စနိုင်တယ်။ ဒါက offline sync transaction မဟုတ်ပါဘူး။ Repository instance အများကြီး၊ account အများကြီး၊ isolates အများကြီး ပါလာရင် storage scope နဲ့ concurrency policy ကို ထပ်ဒီဇိုင်းလုပ်ဖို့လိုပါတယ်။

| Remote | Cache | UI သို့ပေးမယ့် result |
| --- | --- | --- |
| 200, rows | ရေးလို့ရ | fresh rows + fetchedAt |
| 200, [] | ရေးလို့ရ | fresh empty list |
| 200, rows | ရေးမရ | fresh rows + cache warning |
| 503 / timeout / invalid JSON | valid snapshot | cached rows + original fetchedAt |
| 503 / timeout / invalid JSON | missing / invalid | OrdersUnavailable |

အခုအဆင့်မှာ repository ကို UI မခေါ်သေးပါဘူး။ မူလ widget tests က ရှိပြီးသား demoOrderLoader interface နဲ့ ဆက်အလုပ်လုပ်ရမယ်။ `flutter analyze` နဲ့ `flutter test` ကို project root မှာ run ပါ။ Analyzer က final model နဲ့ imports ပြဿနာတွေ စစ်ပေးမယ်။ Cache plugin ကို widget tests တွေက တိုက်ရိုက်မစမ်းသေးပါဘူး။ နောက်အခန်းမှာ wiring ပြီးရင် cache path ကို စမ်းမယ်။

## နားလည်မှုစစ်ဆေးချက်

- API 200 နဲ့ empty list ပြန်လာရင် cache fallback လုပ်ရမလား။ **အဖြေ:** မလုပ်ရ၊ empty list လည်း အောင်မြင်တဲ့ snapshot ဖြစ်တယ်။
- Cache ရေးမရပေမဲ့ API data ရတယ်ဆိုရင် ဘာပြမလဲ။ **အဖြေ:** Fresh rows နဲ့ cache warning ပြမယ်။
- Cached timestamp ကို retry လုပ်တိုင်း DateTime.now နဲ့ ပြန်ရေးသင့်လား။ **အဖြေ:** မရေးရ၊ actual successful fetch ရဲ့ timestamp ကို ထိန်းထားရမယ်။
- Repository အတွက် MemoryOrderCache သုံးရတဲ့ ရည်ရွယ်ချက်ကဘာလဲ။ **အဖြေ:** Platform plugin မလိုဘဲ အောင်မြင်မှုနဲ့ error policy ကို deterministic test လုပ်နိုင်ဖို့။

ဖတ်ရန်: [Flutter offline-first](https://docs.flutter.dev/app-architecture/design-patterns/offline-first) · [shared_preferences](https://pub.dev/packages/shared_preferences) · [HTTP package](https://pub.dev/packages/http) · [Future.timeout](https://api.dart.dev/dart-async/Future/timeout.html).
