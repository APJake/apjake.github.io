---
title: "၁။ Feature Architecture နှင့် Refactor အစီအစဉ်"
---

Order Tracker ထဲမှာ Coffee beans က Shipped ဖြစ်နေပြီး Paper filters က Delivered ဖြစ်နေတယ်ဆိုပါစို့။ Basics မှာ စာရင်းပြတဲ့ screen တစ်ခုတည်းက HTTP request စတင်ခြင်း၊ response စောင့်ခြင်း၊ filter ရွေးခြင်းနဲ့ draft ထည့်ခြင်းတို့ကို တာဝန်ယူခဲ့ပါတယ်။ နောက်တစ်နေ့မှာ Details screen ကလည်း order စာရင်းကို လိုလာရင် ဘယ်လိုလုပ်မလဲ။ Screen နှစ်ခုလုံးက HTTP request သီးသန့်ပို့ရင် တစ်ခုက data အသစ်ရပြီး တစ်ခုက အဟောင်းပြနေနိုင်တယ်။ App ပိတ်ပြီး ပြန်ဖွင့်ချိန်မှာ internet မရရင် အရင်ကြည့်ထားတဲ့ order တွေပါ မမြင်ရတော့ဘူး။

ဒီ series မှာ UI ပုံစံအသစ် အများကြီးထည့်တာထက် ရှိပြီးသား app ကို အတွင်းပိုင်းကနေ ပိုယုံကြည်ရအောင် ပြောင်းမယ်။ အရင်အလုပ်လုပ်နေတဲ့ behavior ကို မပျက်စေဘဲ code အစိတ်အပိုင်းတွေကို နေရာမှန်မှာ ပြန်ခွဲပြီး စမ်းသပ်နိုင်အောင် ပြောင်းခြင်းကို **refactor** လို့ ခေါ်ပါတယ်။ ဒီနေရာမှာ order draft ဆိုတာ server မှာ မတင်ရသေးတဲ့ စာရင်း item တစ်ခုသာ ဖြစ်တယ်။ ငွေပေးချေမှု၊ account နဲ့ တကယ့် order submission မပါဝင်ပါဘူး။

## မစခင် ပြင်ဆင်ရန်

- Flutter Basics chapter 6 အထိ လုပ်ထားတဲ့ `order_tracker` project လိုပါတယ်။ မရှိရင် Mobile shelf ထဲက Flutter Basics guide ကို အရင်လိုက်လုပ်ပါ။ ဒီ series က အဲဒီ project ရဲ့ ဆက်လက်လုပ်ဆောင်ချက်ပါ။
- Flutter 3.35 / Dart 3.9 အနည်းဆုံးရှိတဲ့ compatible stable SDK၊ device သို့မဟုတ် emulator၊ editor တစ်ခု ရှိရမယ်။ ဒီ lab မှာ Riverpod 3.3.2 နဲ့ shared_preferences 2.5.5 ကို အတိအကျရွေးထားပါတယ်။ နောက်ဆုံး version လို့ မဆိုလိုပါဘူး။ တူညီတဲ့ API နဲ့ လိုက်လုပ်နိုင်ဖို့ pin လုပ်ထားတာပါ။ Dependency resolver က platform တစ်ခုအတွက် ပိုမြင့်တဲ့ SDK လိုကြောင်း ပြောရင် Flutter stable ကို update လုပ်ပါ။
- မူလ Basics ရဲ့ `http` dependency ကို ဆက်သုံးမယ်။ တကယ့် server မလိုဘူး။ Mock HTTP response ထဲက A-101 နဲ့ A-102 ကိုပဲ သုံးမယ်။
- မူလ project ကို backup သို့မဟုတ် Git commit လုပ်ထားပါ။ ဒီ guide ထဲက command တွေကို ကိုယ့် local demo project root (pubspec.yaml ရှိတဲ့ folder) မှာ run ပါ။ Website repository ထဲမှာ Flutter project ဖန်တီးရမှာ မဟုတ်ပါဘူး။

```bash
flutter --version
flutter doctor
flutter pub get
flutter analyze
flutter test
```

မျှော်လင့်ရတဲ့ output က မူလ test နှစ်ခု pass ဖြစ်ပြီး emulator မှာ order နှစ်ခု ပြနိုင်တာပါ။ မူလကတည်းက failure ရှိရင် အခု refactor မစခင် ပြင်ပါ။ မူလ bug နဲ့ အသစ်ဖြစ်လာမယ့် bug ကို ခွဲသိနိုင်ဖို့ ဒီလိုစစ်တာကို **baseline** ထားတယ်လို့ ခေါ်ပါတယ်။

| အခန်း | လုပ်နိုင်မယ့်အရာ |
| --- | --- |
| ၁ | State ownership ကို သတ်မှတ်ပြီး feature folder ပြောင်းမယ် |
| ၂ | HTTP service၊ cache နှင့် repository တည်ဆောက်မယ် |
| ၃ | Riverpod providers နဲ့ UI ကို ချိတ်မယ် |
| ၄ | Unit၊ provider နဲ့ widget tests ရေးမယ် |
| ၅ | Offline စမ်းသပ်ပြီး tradeoffs၊ final project ကို သုံးသပ်မယ် |

## App တစ်ခုထဲက တာဝန်တွေကို ခွဲကြည့်မယ်

![Order List က Riverpod provider ကို ကြည့်တယ်။ Provider က repository ကို ခေါ်ပြီး repository က HTTP နှင့် local cache ကို သုံးတယ်။ မြားက dependency ဦးတည်ရာကို ပြတယ်။](architecture.png)

| အပိုင်း | ဒီ app ထဲမှာ ဘာလုပ်မလဲ | ဘာမလုပ်သင့်လဲ |
| --- | --- | --- |
| Presentation (UI) | Button၊ list၊ form၊ navigation၊ loading/error text | JSON decode၊ cache ရေး |
| Presentation state | Provider က UI အတွက် async state နဲ့ draft တွေကို ထိန်း | BuildContext ဖြင့် route push၊ plugin API ကို တိုက်ရိုက်ခေါ် |
| Domain model | Order ရဲ့ id၊ title၊ status သတ်မှတ် | Widget၊ HTTP response၊ plugin ကို import |
| Data service | HTTP response ဖတ်၊ JSON မှ Order ပြောင်း၊ preferences ဖတ်/ရေး | ဘယ် screen သွားမလဲ ဆုံးဖြတ် |
| Repository | Remote-first / cached fallback policy ထိန်း | SnackBar ပြ၊ widget တည်ဆောက် |

ဥပမာ API က `status: "Delivered"` ပေးတယ်။ Order model က အဲဒီ status ကို ထိန်းထားမယ်။ Filter ရွေးထားတာနဲ့ delivered ဖြစ်တဲ့ item တွေပဲ ပြမပြ ဆုံးဖြတ်တာက UI အတွက် presentation logic ပါ။ Network မရရင် နောက်ဆုံး cache ကို သုံးလို့ရမရက repository ရဲ့ data policy ပါ။ Order status ကို Shipped ကနေ Delivered ပြောင်းခွင့်ရှိသူ ဘယ်သူလဲဆိုတဲ့ အရေးကြီး business rule က server မှာလည်း စစ်ရမယ်။ UI filter နဲ့ authorization ကို မရောထွေးပါနဲ့။

ဒီပုံစံဟာ Flutter ရဲ့ architecture guide မှာ ဖော်ပြထားတဲ့ view၊ view model၊ repository၊ service တာဝန်ခွဲပုံကို ရိုးရှင်းစွာ အသုံးချထားတာပါ။ Domain layer မှာ use case class တစ်ခုစီ ထပ်ထည့်ခြင်းက ဒီ lab အတွက် မလိုသေးပါဘူး။ Project ကြီးလာပြီး business rule ပြန်သုံးရတာများလာရင် သီးသန့် use case ထုတ်နိုင်ပါတယ်။ Folder အရေအတွက်များလာတာကို architecture ကောင်းတယ်လို့ မသတ်မှတ်ဘဲ ဘယ် class ပြောင်းရင် ဘယ်အပိုင်းထိ သက်ရောက်လဲ စဉ်းစားပါ။

## State ownership ကို အရင်ဆုံး ဆုံးဖြတ်မယ်

Owner ဆိုတာ state ပြောင်းခွင့်နဲ့ lifecycle ကို တာဝန်ယူတဲ့ အပိုင်းပါ။ State တစ်ခုကို နေရာနှစ်ခုမှာ copy သိမ်းပြီး နှစ်ခုလုံးက ပြောင်းနေရင် sync မှားနိုင်တယ်။

| State | Owner | Lifetime |
| --- | --- | --- |
| Order name ရိုက်နေတဲ့ text | OrderFormScreen / controller | Form route ပိတ်သည်အထိ |
| Delivered only | OrderListScreen | List route အသက်ရှိသည်အထိ |
| Remote order snapshot (loading/data/error) | Riverpod FutureProvider | ProviderScope အသက်ရှိသည်အထိ၊ invalidate လုပ်လျှင် ပြန်တွက် |
| Draft orders | Drafts Notifier | ProviderScope အသက်ရှိသည်အထိ |
| Last successful remote snapshot | OrderCache / repository | App restart ကျော်နိုင် (cache ဖျက်မထားလျှင်) |
| Filtered order list | Owner မလို၊ remote + drafts + filter မှ တွက် | Build တစ်ကြိမ် |

Form မှာ ရိုက်နေတဲ့ စာလုံးတိုင်းကို global provider ထဲ ရွှေ့ဖို့ မလိုဘူး။ Route တစ်ခုတည်း သုံးတဲ့ state ကို widget ထဲမှာ `setState` နဲ့ ထိန်းတာ ပိုရိုးရှင်းတယ်။ Draft ကိုတော့ နောက်ပိုင်း screen အများကြီးက ဖတ်နိုင်တဲ့ feature state အဖြစ် Riverpod ထဲ ရွှေ့မယ်။ ဒါကြောင့် filter ပြောင်းရုံနဲ့ HTTP request မပြန်ပို့သင့်ဘူး။ Filtered list ကို state အဖြစ် ထပ်မသိမ်းဘဲ build ချိန်မှာ တွက်မယ်။

Persistence ဆိုတာ app process ပိတ်သွားပြီးနောက် ပြန်ယူနိုင်ဖို့ data ကို storage ထဲ ရေးတာပါ။ Riverpod ရဲ့ memory ထဲက state ကို persistent database နဲ့ တူတယ်လို့ မထင်ပါနဲ့။ ဒီ lab မှာ Riverpod ကို UI data စီးဆင်းမှုအတွက် သုံးပြီး shared_preferences ကို remote cache ရေးဖို့သာ သုံးပါတယ်။

## ဖိုင်တွေကို တစ်ဆင့်စီ ရွှေ့မယ်

အောက်က folder tree က အခန်း ၃ ပြီးရင် ရောက်မယ့် final structure ဖြစ်ပါတယ်။ အခု အရင်ဆုံး ရှိပြီးသား file တွေကိုပဲ ရွှေ့ပါ။

```text
lib/
  main.dart
  features/
    orders/
      domain/
        order.dart
      data/
        order_api.dart
        order_cache.dart       (chapter 2)
        order_repository.dart  (chapter 2)
        order_codec.dart       (chapter 2)
      presentation/
        order_list_screen.dart
        order_rows.dart
        order_details_screen.dart
        order_form_screen.dart
        orders_providers.dart  (chapter 3)
test/
  order_repository_test.dart
  orders_providers_test.dart
  widget_test.dart
```

Editor ထဲမှာ `lib/features/orders/domain`၊ `data` နဲ့ `presentation` ဆိုတဲ့ folder တွေ ဖန်တီးပါ။ `order.dart` ကို domain ဆီ၊ `order_api.dart` ကို data ဆီ၊ screen သုံးခုနဲ့ `order_rows.dart` ကို presentation ဆီ ရွှေ့ပါ။ မူလ `lib/main.dart` ကို မရွှေ့ပါနဲ့။

| File | ပြောင်းမယ့် imports |
| --- | --- |
| lib/main.dart | features/orders/data/order_api.dart နှင့် features/orders/presentation/order_list_screen.dart |
| order_api.dart | ../domain/order.dart |
| order_rows.dart | ../domain/order.dart |
| order_details_screen.dart | ../domain/order.dart |
| order_list_screen.dart | ../domain/order.dart နှင့် ../data/order_api.dart |
| order_form_screen.dart | မပြောင်းရ |
| test/widget_test.dart | package:order_tracker/features/orders/data/order_api.dart |

Presentation folder တစ်ခုတည်းထဲက rows၊ details နဲ့ form import တွေ မပြောင်းရပါဘူး။ Move ပြီးရင် မူလ file တွေ ထပ်ကျန်မနေစေပါနဲ့။ အခုအခန်းမှာ model၊ HTTP logic သို့မဟုတ် UI behavior ကို မပြောင်းသေးဘူး။

```bash
flutter analyze
flutter test
flutter run
```

မျှော်လင့်ရတာက မူလ Orders၊ Delivered only၊ Add draft နဲ့ Details တို့ အရင်အတိုင်း အလုပ်လုပ်တာပါ။ Target of URI doesn't exist ဆိုတဲ့ error ရရင် import လမ်းကြောင်းက file တည်နေရာအသစ်ကို ညွှန်မညွှန် စစ်ပါ။ `package:order_tracker/...` က pubspec ရဲ့ name တန်ဖိုးနဲ့ ကိုက်ဖို့လိုတယ်။ ကိုယ့် project name က တခြားနာမည်ဖြစ်ရင် test imports ကို လိုက်ပြောင်းပါ။

## နားလည်မှုစစ်ဆေးချက်

1. Filter ပြောင်းတဲ့အခါ repository က HTTP request ပြန်ပို့သင့်လား။
2. TextEditingController ကို app-wide provider ထဲ ထားဖို့လိုလား။
3. App restart မှာ draft ပြန်ပေါ်ဖို့ Riverpod တစ်ခုတည်းနဲ့ လုံလောက်လား။
4. Folder တွေ ပြောင်းပြီးမှ tests run ရတဲ့ အကြောင်းရင်းက ဘာလဲ။

**အဖြေ။** (၁) မလို၊ ရှိပြီးသား orders ပေါ်မှာ filter လုပ်နိုင်တယ်။ (၂) မလို၊ form route ပိတ်ရင် dispose လုပ်ရမယ့် ephemeral state ပါ။ (၃) မလုံလောက်၊ durable storage နဲ့ read/write policy ထပ်လိုတယ်။ (၄) Behavior မပြောင်းဘဲ import paths အမှန်ရှိသေးကြောင်း အတည်ပြုဖို့ပါ။

ဖတ်ရန်: [Flutter app architecture](https://docs.flutter.dev/app-architecture/guide) · [Flutter state management fundamentals](https://docs.flutter.dev/data-and-backend/state-mgmt/ephemeral-vs-app) · [Riverpod versions](https://pub.dev/packages/flutter_riverpod/versions) · [shared_preferences versions](https://pub.dev/packages/shared_preferences/versions).
