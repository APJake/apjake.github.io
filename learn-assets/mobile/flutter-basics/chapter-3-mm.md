---
title: "State၊ Filter နဲ့ Screen Navigation"
---

User က `Delivered only` ကို နှိပ်ရင် `Coffee beans` ပျောက်ပြီး `Paper filters` ပဲ ကျန်ရမယ်။ Filter ကို ပြန်ပိတ်ရင် order နှစ်ခုလုံး ပြန်ပေါ်မယ်။ ဘယ် filter ရွေးထားလဲဆိုတဲ့ လက်ရှိအခြေအနေကို **state** လို့ ခေါ်ပါတယ်။ ဒီဥပမာမှာ `_showDeliveredOnly` ဆိုတဲ့ `bool` တစ်ခုပဲ လိုပါတယ်။ Order list က filter ပေါ်မူတည်ပြီး ကြည့်ချိန်မှာ တွက်ယူတဲ့ **derived data** ပါ။

![User က filter နှိပ်ရင် setState က bool ကို ပြောင်းတယ်။ နောက် build မှာ filtered list ကို တွက်ပြီး row တွေကို ပြတယ်။](state-and-filter.png)

## ပြောင်းလဲမယ့် screen state ကို တစ်နေရာတည်းမှာ ထားမယ်

`StatelessWidget` က parent ပေးတဲ့ data နဲ့ widget context အပေါ်မူတည်ပြီး UI ဖော်ပြတယ်။ ကိုယ်ပိုင် data ပြောင်းလဲမှုကို မှတ်ထားရမယ့် screen အတွက် `StatefulWidget` နဲ့ `State` သုံးနိုင်တယ်။ Widget object က screen configuration ဖြစ်ပြီး `_OrderListScreenState` က screen ဖွင့်ထားသရွေ့ `_showDeliveredOnly` ကို မှတ်ထားပါတယ်။ `setState()` ထဲမှာ value ပြောင်းလိုက်ရင် Flutter က ဒီ State ရဲ့ `build()` ကို ပြန်ခေါ်ဖို့ စီစဉ်ပေးတယ်။

ပထမ `lib/order_rows.dart` ကို ဖန်တီးပါ။ ဒီ widget က ရလာတဲ့ `orders` တွေကို ပြပေးပြီး ဘယ် order နှိပ်လဲဆိုတာ parent ကို ပြန်ပြောပါမယ်။ **Callback** ဆိုတာ အဖြစ်အပျက်တစ်ခု ဖြစ်တဲ့အခါ ခေါ်ဖို့ ပေးထားတဲ့ function ပါ။ ဒီမှာ `onOpen(order)` က အဲဒီ callback ပါ။

```dart
import 'package:flutter/material.dart';
import 'order.dart';

class OrderRows extends StatelessWidget {
  const OrderRows({super.key, required this.orders, required this.onOpen});

  final List<Order> orders;
  final ValueChanged<Order> onOpen;

  @override
  Widget build(BuildContext context) {
    if (orders.isEmpty) {
      return const Center(child: Text('No orders to show.'));
    }
    return ListView.builder(
      itemCount: orders.length,
      itemBuilder: (context, index) {
        final order = orders[index];
        return ListTile(
          title: Text(order.title),
          subtitle: Text('${order.id} · ${order.status}'),
          onTap: () => onOpen(order),
        );
      },
    );
  }
}
```

## ရွေးလိုက်တဲ့ order ကို Details မှာ ပြမယ်

`lib/order_details_screen.dart` ကို ဖန်တီးပါ။ Constructor က `Order` ကို လက်ခံထားလို့ user နှိပ်တဲ့ item ကို ဒီ screen မှာ တန်းပြနိုင်တယ်။

```dart
import 'package:flutter/material.dart';
import 'order.dart';

class OrderDetailsScreen extends StatelessWidget {
  const OrderDetailsScreen({super.key, required this.order});

  final Order order;

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: Text('Order ${order.id}')),
      body: Padding(
        padding: const EdgeInsets.all(16),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [Text(order.title), Text('Status: ${order.status}')],
        ),
      ),
    );
  }
}
```

ပြီးရင် `lib/order_list_screen.dart` ကို အစားထိုးပါ။

```dart
import 'package:flutter/material.dart';
import 'order.dart';
import 'order_details_screen.dart';
import 'order_rows.dart';

class OrderListScreen extends StatefulWidget {
  const OrderListScreen({super.key});

  @override
  State<OrderListScreen> createState() => _OrderListScreenState();
}

class _OrderListScreenState extends State<OrderListScreen> {
  bool _showDeliveredOnly = false;
  final List<Order> _orders = [...sampleOrders];

  void _openOrder(Order order) {
    Navigator.of(context).push<void>(
      MaterialPageRoute<void>(builder: (_) => OrderDetailsScreen(order: order)),
    );
  }

  @override
  Widget build(BuildContext context) {
    final visibleOrders = _showDeliveredOnly
        ? _orders.where((order) => order.status == 'Delivered').toList()
        : _orders;

    return Scaffold(
      appBar: AppBar(title: const Text('Orders')),
      body: Column(
        children: [
          FilterChip(
            label: const Text('Delivered only'),
            selected: _showDeliveredOnly,
            onSelected: (value) => setState(() => _showDeliveredOnly = value),
          ),
          Expanded(child: OrderRows(orders: visibleOrders, onOpen: _openOrder)),
        ],
      ),
    );
  }
}
```

**`Navigator.push()`** က screen အသစ်ကို route stack ထိပ်မှာ တင်ပါတယ်။ Stack ဆိုတာ နောက်ဆုံးတင်ထားတဲ့ screen ကို အရင်ပြန်ဖယ်တဲ့ အစီအစဉ်ပါ။ Back နှိပ်ရင် Details ပိတ်ပြီး အရင် screen ကို ပြန်မြင်ရပါတယ်။ Order List ရဲ့ State မပျက်သေးတဲ့အတွက် filter က ရွေးထားသလိုပဲ ရှိနေမယ်။ အောက်က `Expanded` က `Column` ထဲမှာ filter နေရာပေးပြီး ကျန်တဲ့အမြင့်ကို scrollable list ဆီ ပေးပါတယ်။ `Vertical viewport was given unbounded height` ဆို ဒီအပိုင်းကို စစ်ပါ။

**မျှော်လင့်ရမယ့် ရလဒ်။** `Delivered only` နှိပ်ပြီး `Paper filters` ဖွင့်ပါ။ Details မှာ `Order A-102` နဲ့ `Status: Delivered` မြင်ရမယ်။ Back ပြန်လာရင် filter ဆက်ရွေးထားရမယ်။

**စမ်းကြည့်ပါ။** `_orders` ကို filter လုပ်တဲ့အခါ `.where(...)` က မူလ list ထဲက item ကို ဖျက်သလား။ အဖြေက condition ကိုက်တဲ့ items တွေကို ရွေးပေးတာပါ။ `.toList()` က ရွေးထားတာတွေကို list အသစ်အဖြစ် ထုတ်ပေးလို့ filter ပိတ်တဲ့အခါ မူလစာရင်းကို ပြန်သုံးနိုင်ပါတယ်။

[Flutter stateful widgets](https://docs.flutter.dev/ui/interactivity) · [Navigation basics](https://docs.flutter.dev/cookbook/navigation/navigation-basics)
