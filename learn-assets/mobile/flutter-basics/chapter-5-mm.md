---
title: "HTTP API၊ Loading၊ Error နဲ့ Retry"
---

အရင်အခန်းတွေမှာ order စာရင်းကို Dart file ထဲက ယူခဲ့ပါတယ်။ တကယ့် app မှာ order အသစ် ရှိမရှိ သိဖို့ server ကို request ပို့ပြီး စောင့်ရပါတယ်။ ဒီ lab မှာ `http` package ရဲ့ **MockClient** ကို သုံးပြီး HTTP response ကို project ထဲကနေ ထိန်းပါမယ်။ Server account တစ်ခု မလိုဘဲ အောင်မြင်တဲ့ response၊ နှေးတဲ့ response နဲ့ error ကို ကိုယ်တိုင် စမ်းနိုင်ပါတယ်။

![App က GET orders request ပို့ပြီး loading ပြတယ်။ JSON ရရင် list ပေါ်တယ်။ Error ရရင် Retry က request အသစ် ပြန်ပို့တယ်။](http-states.png)

## HTTP request နဲ့ JSON ကို အရင်ချိတ်မယ်

Project root မှာ `flutter pub add http` run ပါ။ `pubspec.yaml` ထဲ `http` dependency ဝင်လာပြီး `pubspec.lock` ထဲမှာ ရွေးထားတဲ့ version ကို မှတ်ပေးတယ်။ **Dependency** က project က ခေါ်သုံးတဲ့ package ပါ။ `lib/order_api.dart` ကို အောက်ပါအတိုင်း ဖန်တီးပါ။

```dart
import 'dart:convert';

import 'package:http/http.dart' as http;
import 'package:http/testing.dart';

import 'order.dart';

typedef OrderLoader = Future<List<Order>> Function();

Future<List<Order>> fetchOrders(http.Client client) async {
  final response = await client.get(Uri.https('orders.example.com', '/orders'));
  if (response.statusCode != 200) {
    throw StateError('GET /orders returned ${response.statusCode}');
  }

  final data = jsonDecode(response.body);
  if (data is! List) throw const FormatException('Expected an order list');
  return [for (final item in data) _readOrder(item)];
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

OrderLoader demoOrderLoader({bool failFirstRequest = false}) {
  var attempts = 0;
  return () async {
    final client = MockClient((request) async {
      await Future<void>.delayed(const Duration(milliseconds: 350));
      if (request.method != 'GET' || request.url.path != '/orders') {
        return http.Response('Not found', 404);
      }
      attempts++;
      if (failFirstRequest && attempts == 1) {
        return http.Response('Service unavailable', 503);
      }
      final rows = [
        for (final order in sampleOrders)
          {'id': order.id, 'title': order.title, 'status': order.status},
      ];
      return http.Response(jsonEncode(rows), 200);
    });

    try {
      return await fetchOrders(client);
    } finally {
      client.close();
    }
  };
}
```

`GET` က order data တောင်းတဲ့ HTTP method ပါ။ `200` က request အောင်တယ်ဆိုတဲ့ status code၊ `503` က service ခဏ မဖြေနိုင်ဘူးဆိုတဲ့ signal ပါ။ **JSON** က API data လဲလှယ်တဲ့ text format ပါ။ `jsonDecode` နဲ့ decode ပြီး `_readOrder()` မှာ field အမျိုးအစား စစ်ကာ Dart `Order` object ပြောင်းပါတယ်။ URL မှာ `example.com` ပါပေမယ့် demo က `MockClient` ပေးထားလို့ request က internet ကို ထွက်မသွားပါဘူး။ `finally` က request အောင်သည်ဖြစ်စေ၊ fail သည်ဖြစ်စေ client ကို ပိတ်ပေးပါတယ်။

## Loading၊ success နဲ့ error ကို screen ပေါ် ဖော်ပြမယ်

`lib/main.dart` ကို အစားထိုးပါ။ Root widget က `loadOrders` function ကို list screen ဆီ ပို့ပါတယ်။ ဒီလို function ကို အပြင်ကပေးထားလို့ နောက်အခန်းမှာ test ကလည်း လိုချင်တဲ့ response ရအောင် ထိန်းနိုင်တယ်။

```dart
import 'package:flutter/material.dart';

import 'order_api.dart';
import 'order_list_screen.dart';

void main() => runApp(OrderTrackerApp(loadOrders: demoOrderLoader()));

class OrderTrackerApp extends StatelessWidget {
  const OrderTrackerApp({super.key, required this.loadOrders});

  final OrderLoader loadOrders;

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'Order Tracker',
      theme: ThemeData(colorSchemeSeed: Colors.teal),
      home: OrderListScreen(loadOrders: loadOrders),
    );
  }
}
```

`lib/order_list_screen.dart` ကို အောက်က final version နဲ့ အစားထိုးပါ။ Order model၊ row widget၊ Details နဲ့ Form files ကို အရင်အခန်းတွေကအတိုင်း သုံးပါမယ်။

```dart
import 'package:flutter/material.dart';

import 'order.dart';
import 'order_api.dart';
import 'order_details_screen.dart';
import 'order_form_screen.dart';
import 'order_rows.dart';

class OrderListScreen extends StatefulWidget {
  const OrderListScreen({super.key, required this.loadOrders});

  final OrderLoader loadOrders;

  @override
  State<OrderListScreen> createState() => _OrderListScreenState();
}

class _OrderListScreenState extends State<OrderListScreen> {
  late Future<List<Order>> _pending;
  final List<Order> _drafts = [];
  bool _showDeliveredOnly = false;
  int _nextDraftId = 1;

  @override
  void initState() {
    super.initState();
    _pending = widget.loadOrders();
  }

  void _retry() {
    setState(() => _pending = widget.loadOrders());
  }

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

    setState(() {
      _drafts.insert(
        0,
        Order(id: 'DRAFT-${_nextDraftId++}', title: name, status: 'Draft'),
      );
      _showDeliveredOnly = false;
    });
  }

  @override
  Widget build(BuildContext context) {
    return FutureBuilder<List<Order>>(
      future: _pending,
      builder: (context, snapshot) {
        if (snapshot.connectionState != ConnectionState.done) {
          return const Scaffold(
            body: Center(child: CircularProgressIndicator()),
          );
        }
        if (snapshot.hasError) {
          return Scaffold(
            appBar: AppBar(title: const Text('Orders')),
            body: Center(
              child: Column(
                mainAxisSize: MainAxisSize.min,
                children: [
                  const Text('Could not load orders'),
                  FilledButton(onPressed: _retry, child: const Text('Retry')),
                ],
              ),
            ),
          );
        }

        final allOrders = [..._drafts, ...?snapshot.data];
        final visibleOrders = _showDeliveredOnly
            ? allOrders.where((order) => order.status == 'Delivered').toList()
            : allOrders;
        return Scaffold(
          appBar: AppBar(title: const Text('Orders')),
          floatingActionButton: FloatingActionButton.extended(
            onPressed: _addDraft,
            label: const Text('Add draft'),
            icon: const Icon(Icons.add),
          ),
          body: Column(
            children: [
              FilterChip(
                label: const Text('Delivered only'),
                selected: _showDeliveredOnly,
                onSelected: (value) => setState(() => _showDeliveredOnly = value),
              ),
              Expanded(
                child: OrderRows(orders: visibleOrders, onOpen: _openOrder),
              ),
            ],
          ),
        );
      },
    );
  }
}
```

**`Future`** က နောက်မှ data ရမယ် သို့မဟုတ် error ရမယ်ဆိုတဲ့ object ပါ။ `initState()` မှာ တစ်ခါ စတင်ပြီး `_pending` ထဲသိမ်းတယ်။ `FutureBuilder` က pending state နဲ့ result ကို `snapshot` ထဲ ဖော်ပြပါတယ်။ Retry က Future အသစ်ကို သတ်မှတ်ပေးပါတယ်။ `build()` ထဲမှာ `widget.loadOrders()` ကို တန်းခေါ်ရင် filter နှိပ်ပြီး rebuild ဖြစ်တိုင်း request အသစ် ထပ်ထွက်နိုင်ပါတယ်။

Run လုပ်ရင် loading ပြီး `Coffee beans` နဲ့ `Paper filters` မြင်ရမယ်။ Error စမ်းဖို့ `main.dart` မှာ `demoOrderLoader(failFirstRequest: true)` လို့ ပြောင်းပြီး hot restart လုပ်ပါ။ `Could not load orders` ပေါ်ရမယ်။ `Retry` နှိပ်ရင် loading ပြန်ပေါ်ပြီး list ရောက်မယ်။ စမ်းပြီးရင် `demoOrderLoader()` လို့ ပြန်ထားပါ။

**စမ်းကြည့်ပါ။** Filter တစ်ချက်နှိပ်ရင် network request ထပ်ထွက်သင့်လား။ ဒီ app မှာ request မလိုပါဘူး။ သိမ်းထားပြီးသား result နဲ့ drafts တွေကို `build()` မှာ စစ်ထုတ်ပြပါတယ်။

[Fetching data](https://docs.flutter.dev/cookbook/networking/fetch-data) · [MockClient](https://pub.dev/documentation/http/latest/testing/MockClient-class.html)
