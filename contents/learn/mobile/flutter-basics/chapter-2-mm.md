---
title: "Widgets နဲ့ Layout ဖြင့် Order List တည်ဆောက်မယ်"
---

`A-101` ဆိုတဲ့ order ကို screen ပေါ် ပြချင်တယ်ဆိုပါစို့။ App bar မှာ `Orders`၊ list item မှာ order title၊ အောက်မှာ `A-101 · Shipped` ရှိမယ်။ Flutter မှာ UI အပိုင်းတစ်ခုချင်းစီကို **widget** နဲ့ ဖော်ပြပါတယ်။ Widget တစ်ခုထဲမှာ နောက်ထပ် widget တွေ ချိတ်ထားပုံကို **widget tree** လို့ ခေါ်ပါတယ်။

![MaterialApp အောက်မှာ Scaffold ရှိပြီး Scaffold က AppBar နဲ့ ListView ကို ခွဲထားတယ်။ ListView က Order တစ်ခုစီအတွက် ListTile တစ်ခု ဖန်တီးတယ်။](widget-tree.png)

## Model ကို သီးသန့် file ထားမယ်

Project ရဲ့ `lib/order.dart` ကို ဖန်တီးပါ။ ဒီ chapter ကနေ စပြီး app က ဒီ file ထဲက `Order` ကို သုံးမယ်။

```dart
class Order {
  const Order({required this.id, required this.title, required this.status});

  final String id;
  final String title;
  final String status;
}

const sampleOrders = [
  Order(id: 'A-101', title: 'Coffee beans', status: 'Shipped'),
  Order(id: 'A-102', title: 'Paper filters', status: 'Delivered'),
];
```

## App shell နဲ့ list ကို ဆောက်မယ်

`lib/main.dart` ကို အောက်ကအတိုင်း အစားထိုးပါ။ `runApp()` က app ရဲ့ အပေါ်ဆုံး widget ကို Flutter ဆီ ပေးပါတယ်။ `MaterialApp` က theme နဲ့ screen navigation အတွက် အခြေခံပြင်ဆင်ပေးတယ်။ `home` ထဲက widget က စဖွင့်တဲ့ screen ပါ။

```dart
import 'package:flutter/material.dart';
import 'order_list_screen.dart';

void main() => runApp(const OrderTrackerApp());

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

`lib/order_list_screen.dart` ကို ဖန်တီးပါ။

```dart
import 'package:flutter/material.dart';
import 'order.dart';

class OrderListScreen extends StatelessWidget {
  const OrderListScreen({super.key});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('Orders')),
      body: ListView.builder(
        itemCount: sampleOrders.length,
        itemBuilder: (context, index) {
          final order = sampleOrders[index];
          return ListTile(
            title: Text(order.title),
            subtitle: Text('${order.id} · ${order.status}'),
          );
        },
      ),
    );
  }
}
```

**`build()`** က လက်ရှိ data နဲ့ ကိုက်တဲ့ UI ကို ဘယ်လိုဖော်ပြမလဲ ပြန်ပေးပါတယ်။ `BuildContext` က widget tree ထဲက အဲဒီ widget ရဲ့ နေရာကို ကိုယ်စားပြုတယ်။ နောက်အခန်းမှာ အနီးဆုံး `Navigator` ကို context နဲ့ ရှာပါမယ်။ **`Scaffold`** က screen ရဲ့ AppBar၊ body နဲ့ action button လို နေရာတွေ စီစဉ်ပေးပါတယ်။ **`ListView.builder`** က scroll လုပ်လို့ရပြီး လိုလာတဲ့ row တွေအတွက် `itemBuilder` ကို ခေါ်ပါတယ်။ `index` က ပထမ `0` ကနေ စတယ်။ `itemCount` ကို data အရေအတွက်နဲ့ ကိုက်အောင် ထားပါ။

## Layout ပြဿနာကို ဘယ်လို စဉ်းစားမလဲ

`Row` က children ကို ဘေးချင်း၊ `Column` က အပေါ်အောက် စီတယ်။ အပေါ်က order နှစ်ခုကို `Column` နဲ့လည်း စီနိုင်တယ်။ Order ၅၀ ရှိလာတဲ့အခါ scroll လုပ်ဖို့ `ListView` သုံးထားပါတယ်။ `Column` ထဲမှာ `ListView` ထည့်ချင်ရင် `Expanded` နဲ့ list ကို ကျန်နေတဲ့ အမြင့် ပေးလို့ရပါတယ်။ နောက်အခန်းမှာ filter ကို အပေါ်မှာ ထားဖို့ အဲဒီပုံစံ သုံးပါမယ်။

`flutter run` ပြီး `Coffee beans` နဲ့ `Paper filters` နှစ်ခု မြင်ရမယ်။ `OrderListScreen` မတွေ့ရင် file name နဲ့ import ကို စစ်ပါ။ Row တစ်ခု အပိုတောင်းပြီး `RangeError` ရလာရင် `itemCount` နဲ့ `sampleOrders.length` တူမတူ စစ်ပါ။

**စမ်းကြည့်ပါ။** `sampleOrders` ထဲ model တစ်ခု ထပ်ထည့်ပါ။ `itemBuilder` ပြန်မရေးဘဲ row တစ်ခု ထပ်ပေါ်ရမှာပါ။ `itemCount` နဲ့ row ရဲ့ data နှစ်ခုလုံးကို list တစ်ခုတည်းကနေ ယူထားလို့ ဖြစ်ပါတယ်။

[Flutter widget catalog](https://docs.flutter.dev/ui/widgets) · [Flutter layout guide](https://docs.flutter.dev/ui/layout)
