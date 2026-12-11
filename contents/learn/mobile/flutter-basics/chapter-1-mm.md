---
title: "Flutter Setup၊ Dart နဲ့ ပထမဆုံး App"
---

မှာထားတဲ့ ပစ္စည်း ပို့နေပြီလား သိချင်တယ်ဆိုပါစို့။ **Order Tracker** app မှာ order စာရင်းကြည့်မယ်၊ order တစ်ခု နှိပ်ပြီး status ဖတ်မယ်၊ form ကနေ draft တစ်ခု ထည့်မယ်။ ဒီ series မှာ တစ်ခန်းပြီးတိုင်း အဲဒီ app ကို တစ်ဆင့်စီ တိုးသွားပါမယ်။ Android emulator၊ Android phone သို့မဟုတ် Chrome တစ်ခုနဲ့ စမ်းလို့ရပါတယ်။

| အခန်း | ပြီးရင် ဘာလုပ်နိုင်မလဲ |
| --- | --- |
| ၁ | Flutter project run ပြီး Dart model တစ်ခု ဖတ်နိုင်မယ် |
| ၂ | Widgets နဲ့ order စာရင်းကို တည်ဆောက်မယ် |
| ၃ | Filter state ပြောင်းပြီး Details ဆီ သွားမယ် |
| ၄ | Form စစ်ပြီး draft ကို စာရင်းထဲ ထည့်မယ် |
| ၅ | Mock HTTP API ချိတ်ပြီး loading၊ error နဲ့ retry ကို ပြမယ် |
| ၆ | Widget test ရေးပြီး app တစ်ခုလုံး စစ်မယ် |

## Flutter နဲ့ Dart က ဘယ်နေရာမှာ ပါလဲ

**Dart** က code ရေးတဲ့ language ပါ။ `Order` model၊ `List` နဲ့ `async` code တွေကို Dart နဲ့ ရေးပါတယ်။ **Flutter** က Dart နဲ့ UI ဆောက်နိုင်ဖို့ `Text`၊ `ListView`၊ `Navigator` လို အဆင်သင့်သုံးလို့ရတဲ့ အပိုင်းတွေ ပေးတဲ့ SDK ပါ။ **SDK** ဆိုတာ app ရေးဖို့ လိုတဲ့ tools နဲ့ libraries စုစည်းမှုပါ။ Flutter SDK ထဲမှာ Dart SDK ပါပါတယ်။

Editor ရှိပြီးသားဆို ကိုယ့် OS အတွက် official Flutter install လမ်းညွှန်အတိုင်း Flutter SDK ထည့်ပါ။ `flutter` command ကို terminal က တွေ့နိုင်ဖို့ SDK ထဲက `bin` ကို `PATH` မှာ ထည့်ရပါတယ်။ `PATH` က program နာမည်ရိုက်တဲ့အခါ terminal က executable ကို ဘယ် folders တွေထဲ ရှာရမလဲ သိမ်းထားတဲ့ စာရင်းပါ။ [Flutter install လမ်းညွှန်](https://docs.flutter.dev/install)

Terminal အသစ် ဖွင့်ပြီး ကိုယ့် computer မှာ run ပါ။

```bash
flutter --version
flutter doctor
flutter devices
```

`flutter --version` မှာ Flutter နဲ့ Dart versions ပေါ်ရမယ်။ `flutter doctor` က SDK နဲ့ platform tools တွေ အခြေအနေ စစ်ပေးတယ်။ Android လမ်းကြောင်း ရွေးရင် Android toolchain အပိုင်းကို ကြည့်ပါ။ Browser လမ်းကြောင်း ရွေးရင် `flutter devices` မှာ Chrome ကို ရှာပါ။ Device စာရင်းမပေါ်ရင် emulator ဖွင့်ပြီး ပြန်စစ်ပါ။ `flutter: command not found` ဆို SDK `bin` နဲ့ `PATH` ကို အရင်စစ်ပါ။

## Project ဖန်တီးပြီး တစ်ခါ run ပါ

```bash
flutter create order_tracker
cd order_tracker
flutter run
```

Default counter app ပေါ်လာရင် setup အောင်ပါပြီ။ Device တစ်ခု သီးသန့်ရွေးချင်ရင် `flutter devices` မှာ ပြတဲ့ ID နဲ့ `flutter run -d DEVICE_ID` သုံးပါ။ Chrome အတွက် ဥပမာ `flutter run -d chrome` ပါ။ ဒီအခန်းက run command တွေကို `pubspec.yaml` ရှိတဲ့ project root မှာ ရိုက်ပါ။

| File | ဘာရှိလဲ |
| --- | --- |
| `lib/main.dart` | App စတင်တဲ့ `main()` နဲ့ UI code |
| `pubspec.yaml` | Project name၊ SDK လိုအပ်ချက်နဲ့ packages |
| `test/` | Flutter မှာ စမ်းသပ်မှုတွေ ထားတဲ့ folder |

`flutter run` နဲ့ app ဖွင့်ထားစဉ် terminal မှာ `r` နှိပ်ရင် **hot reload** လုပ်နိုင်တယ်။ ဥပမာ UI ထဲက စာပြောင်းရင် counter ရဲ့ လက်ရှိတန်ဖိုး ကျန်နိုင်ပါတယ်။ `R` နဲ့ **hot restart** လုပ်ရင် Dart app ပြန်စပြီး in-memory state အသစ် ပြန်စပါတယ်။ `main()` ထဲ initialization ပြောင်းလဲရင် hot restart နဲ့ စစ်ပါ။

## Dart နဲ့ order တစ်ခု ဖော်ပြမယ်

**Model** ဆိုတာ app ထဲက data တစ်မျိုးကို code နဲ့ ဖော်ပြထားတာပါ။ ဥပမာ `A-101` order မှာ `id` ရှိတယ်၊ status က `Shipped` ဖြစ်ပြီး ETA မသိသေးရင် `null` ဖြစ်နိုင်တယ်။ အောက်က code ကို project root ရဲ့ `order_scratch.dart` မှာ ထည့်ပြီး `dart run order_scratch.dart` နဲ့ စမ်းနိုင်ပါတယ်။

```dart
class Order {
  const Order({required this.id, required this.status, this.eta});

  final String id;
  final String status;
  final String? eta;
}

void main() {
  const orders = [
    Order(id: 'A-101', status: 'Shipped'),
    Order(id: 'A-102', status: 'Delivered', eta: 'Arrived at 10:15'),
  ];

  for (final order in orders) {
    print('${order.id} · ${order.status} · ${order.eta ?? 'ETA pending'}');
  }
}
```

ပထမ output က `A-101 · Shipped · ETA pending` ဖြစ်မယ်။ `required` က constructor ခေါ်ချိန် value ထည့်ရမယ်လို့ သတ်မှတ်တယ်။ `final` field က တစ်ခါတန်ဖိုးသတ်မှတ်ပြီးရင် အသစ် ပြန် assign လုပ်လို့မရဘူး။ `String?` မှာ `?` ပါလို့ `null` ရနိုင်တယ်။ `??` ရဲ့ ဘယ်ဘက်မှာ value ရှိရင် အဲဒါသုံးပြီး `null` ဆိုမှ ညာဘက် fallback ကို သုံးမယ်။ `orders` က order နှစ်ခုကို အစဉ်လိုက် သိမ်းထားတဲ့ `List<Order>` ပါ။

**စမ်းကြည့်ပါ။** ပထမ order ထဲ `eta: '5:30 PM'` ထည့်ရင် ဘာပြောင်းမလဲ။ အဖြေက ပထမစာကြောင်းရဲ့ နောက်ဆုံးအပိုင်း `ETA pending` ကနေ `5:30 PM` ဖြစ်သွားပါမယ်။ နောက်အခန်းကနေ ဒီလို data ကို UI ပေါ် တင်ပါမယ်။

[Flutter CLI](https://docs.flutter.dev/reference/flutter-cli) · [Hot reload](https://docs.flutter.dev/tools/hot-reload) · [Dart null safety](https://dart.dev/null-safety)
