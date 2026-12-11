---
title: "Widget Tests နဲ့ Order Tracker ကို အစအဆုံး စစ်မယ်"
---

`Retry` button ပေါ်တယ်ဆိုတာနဲ့ ပြဿနာ ပြေလည်ပြီလို့ သတ်မှတ်လို့ မရသေးပါဘူး။ Button နှိပ်ပြီး loading ပြန်ပေါ်လာလား၊ API စာရင်း ပြန်ရောက်လာလား ဆိုတာပါ စမ်းရပါတယ်။ **Widget test** က screen တစ်ခု သို့မဟုတ် widget အုပ်စုတစ်ခုကို test environment မှာ ဖွင့်ပြီး user tap၊ typing နဲ့ UI output ကို စစ်တာပါ။

## Test က ဘယ်အပိုင်းကို စစ်သင့်လဲ

| Test အမျိုးအစား | Order Tracker မှာ သုံးမယ့် ဥပမာ |
| --- | --- |
| Unit test | JSON မှာ status မပါရင် model ဖတ်တဲ့ function က error ပေးလား |
| Widget test | Retry နှိပ်ရင် error screen ကနေ order list ဆီ ပြောင်းလား |
| Integration test | ရွေးထားတဲ့ device/browser မှာ app ဖွင့်ပြီး navigation၊ form နဲ့ keyboard ကို flow အလိုက် စမ်းလို့ရလား |

ဒီ chapter မှာ widget tests နဲ့ လက်တွေ့စမ်းရမယ့် checklist တွဲသုံးပါမယ်။ Widget test မှာ API response ကို mock နဲ့ ထိန်းလို့ network အခြေအနေ မတူတိုင်း result ပြောင်းသွားတာမျိုး မဖြစ်ဘူး။

## Retry နဲ့ form ကို test ရေးမယ်

`flutter create` က ထည့်ပေးထားတဲ့ `test/widget_test.dart` ကို အောက်က code နဲ့ အစားထိုးပါ။ Package name ကို `order_tracker` ကနေ ပြောင်းခဲ့ရင် `package:order_tracker/…` imports မှာ `pubspec.yaml` ထဲက `name` ကို သုံးပါ။

```dart
import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:order_tracker/main.dart';
import 'package:order_tracker/order_api.dart';

void main() {
  testWidgets('retry shows the list after the first request fails', (tester) async {
    await tester.pumpWidget(
      OrderTrackerApp(loadOrders: demoOrderLoader(failFirstRequest: true)),
    );
    expect(find.byType(CircularProgressIndicator), findsOneWidget);

    await tester.pump(const Duration(milliseconds: 400));
    await tester.pump();
    expect(find.text('Could not load orders'), findsOneWidget);

    await tester.tap(find.text('Retry'));
    await tester.pump();
    expect(find.byType(CircularProgressIndicator), findsOneWidget);
    await tester.pumpAndSettle();
    expect(find.text('Coffee beans'), findsOneWidget);
  });

  testWidgets('valid draft appears after an empty input is rejected', (tester) async {
    await tester.pumpWidget(OrderTrackerApp(loadOrders: demoOrderLoader()));
    await tester.pumpAndSettle();

    await tester.tap(find.text('Add draft'));
    await tester.pumpAndSettle();
    await tester.tap(find.text('Save'));
    await tester.pump();
    expect(find.text('Enter an order name'), findsOneWidget);

    await tester.enterText(find.byType(TextFormField), 'Tea bags');
    await tester.tap(find.text('Save'));
    await tester.pumpAndSettle();
    expect(find.text('Tea bags'), findsOneWidget);
    expect(find.text('DRAFT-1 · Draft'), findsOneWidget);
  });
}
```

`pumpWidget()` က test ထဲ app widget တင်ပေးတယ်။ `pump(Duration(...))` က test clock ကို ရွှေ့ပြီး frame တစ်ခု ဆောက်တယ်။ Demo ရဲ့ `350 ms` ကို ကျော်အောင် `400 ms` ပေးထားပါတယ်။ `pumpAndSettle()` က frame ဆက်တက်နေသရွေ့ စောင့်တယ်။ အမြဲလည်နေတဲ့ loader ကို ပြီးဆုံးမယ့် Future မရှိရင် test timeout ဖြစ်နိုင်ပါတယ်။ `expect()` က ကိုယ်မျှော်လင့်တဲ့ widget ရှိမရှိ စစ်တယ်။ `findsOneWidget` က တစ်ခု အတိအကျ တွေ့ရမယ်လို့ သတ်မှတ်တာပါ။

Project root မှာ အောက်က commands run ပါ။ အခန်း ၁ က `order_scratch.dart` ကို app analysis ထဲ မပါစေချင်ရင် project အပြင်ဘက်မှာ သိမ်းနိုင်ပါတယ်။

```bash
dart format lib test
flutter analyze
flutter test
```

App မှာ analyzer issue မရှိသင့်ပါဘူး။ Test command က အောင်မြင်တဲ့ tests ၂ ခု ပြသင့်တယ်။ `MyApp` သို့မဟုတ် counter widget ကို ရှာနေသေးရင် template test အဟောင်း အစားထိုးပြီးပြီလား စစ်ပါ။ Tap အပြီး UI မပြောင်းသေးရင် test ရဲ့ frame ကို `pump()` နဲ့ ဖြတ်ပေးထားလား ကြည့်ပါ။

## နောက်ဆုံး လက်တွေ့စမ်းသပ်မှု

`flutter run` နဲ့ device သို့မဟုတ် browser တစ်ခုမှာ စမ်းပါ။ App က အောက်က အခြေအနေတွေအတိုင်း ဖြစ်ရပါမယ်။

- [ ] App ဖွင့်ချိန် loader ပေါ်ပြီး `Coffee beans` နဲ့ `Paper filters` ပေါ်လာတယ်။
- [ ] `Delivered only` နဲ့ `Paper filters` ပဲ ပေါ်တယ်။ Details သွားပြီး Back ပြန်လာရင် filter ဆက်ရှိတယ်။
- [ ] Empty form ကို Save လုပ်ရင် field error ပေါ်ပြီး form ဆက်ဖွင့်ထားတယ်။
- [ ] Valid draft က list အပေါ်ဆုံး ဝင်လာတယ်။ Back နဲ့ form ပိတ်ရင် draft မတိုးဘူး။
- [ ] Demo ရဲ့ ပထမ request ကို fail လုပ်ပြီး `Retry` နှိပ်ရင် list ပြန်ရတယ်။
- [ ] App ပြန်စရင် local draft ပျောက်တာကို တွေ့ရတယ်။ Draft persistence က နောက်ထပ် လေ့လာမယ့် feature ဖြစ်တယ်။

**ကိုယ်တိုင် ဆက်စမ်းပါ။** `Shipped` filter တစ်ခု ထပ်ပေးချင်ရင် boolean တစ်ခုနဲ့ ဆက်လုပ်မလား။ အဖြေက `All`၊ `Shipped`၊ `Delivered` ကို `enum` နဲ့ state တစ်ခုတည်း ဖော်ပြနိုင်ပါတယ်။ အဲဒီနောက် `Shipped` ကို ရွေးရင် `Coffee beans` ပဲ ပေါ်မပေါ် widget test တစ်ခု ထည့်စမ်းပါ။

[Widget testing](https://docs.flutter.dev/cookbook/testing/widget/introduction) · [Flutter testing overview](https://docs.flutter.dev/testing/overview)
