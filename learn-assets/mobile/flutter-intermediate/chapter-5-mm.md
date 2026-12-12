---
title: "၅။ Offline Lab၊ Production Tradeoffs နှင့် Final Project"
---

A-101 ရဲ့ status ကို မနက် ၈ နာရီမှာ နောက်ဆုံး fetch လုပ်ထားတယ်။ ညနေမှာ network ပြတ်နေတယ်ဆိုပါစို့။ User ကို Shipped လို့ပြတာက အဆင်ပြေပေမဲ့ ညနေအထိ status မပြောင်းဘူးလို့ မဆိုနိုင်ပါဘူး။ ဒီ chapter မှာ app ကို တကယ်ပိတ်ပြီး ပြန်ဖွင့်ကြည့်မယ်။ မနက်က cache ကို ပြန်ရမရ၊ cache မရှိတဲ့ device မှာ error ကို မှန်မှန်ပြမပြနဲ့ Retry အပြုအမူကို စစ်မယ်။

## Device lab — cache ရှိတဲ့အခါ

Project root မှာ emulator သို့မဟုတ် phone ချိတ်ပြီး run ပါ။ Chrome သုံးလို့ရပေမဲ့ browser storage ရဲ့ origin/profile တူဖို့လိုလို့ ပထမဆုံး native device တစ်ခုနဲ့ စမ်းတာ ပိုလွယ်မယ်။

```bash
flutter devices
flutter run
```

1. Order နှစ်ခု ပေါ်လာတဲ့အထိ စောင့်ပါ။ Cache write warning မပေါ်ရဘူး။
2. Delivered only နှိပ်ပြီး Paper filters တစ်ခုပဲ ရှိတာ စစ်ပါ။ Add draft မှာ Tea bags ထည့်ပါ။ Refresh orders နှိပ်ပြီး draft မပျောက်တာ စစ်ပါ။
3. App process ကို အပြည့်အဝ stop လုပ်ပါ။ Hot reload သို့မဟုတ် hot restart တစ်ခုတည်းနဲ့ မစမ်းပါနဲ့။ Terminal ထဲက run ကို quit လုပ်ပြီး app data မဖျက်ဘဲ တူညီတဲ့ app id နဲ့ device မှာ အောက်က command နဲ့ ပြန်ဖွင့်ပါ။

```bash
flutter run --dart-define=DEMO_OFFLINE=true
```

မျှော်လင့်ထားတဲ့ example output (တကယ်ရိုက်ထားတဲ့ screenshot မဟုတ်ပါ) က ဒီလိုပါ။

```text
Orders                         [Refresh]
Cached · Remote unavailable
Last fetched: 2026-01-01 08:00:00.000
[Delivered only]
Coffee beans
A-101 · Shipped
Paper filters
A-102 · Delivered
[Add draft]
```

DateTime တန်ဖိုးက အမှန်တကယ် ပထမ fetch လုပ်တဲ့အချိန်နဲ့ timezone ပေါ်မူတည်ပါတယ်။ Example ထဲက time အတိုင်း အတိအကျ ဖြစ်စရာမလိုဘူး။ Tea bags က ပျောက်သွားသင့်ပါတယ်။ Drafts Notifier ကို disk ထဲ မရေးထားဘဲ session state အဖြစ်သာ ရွေးထားလို့ပါ။ Remote rows ကတော့ last successful snapshot အဖြစ် PreferencesOrderCache ထဲ ရေးထားခဲ့လို့ ပြန်ပေါ်နိုင်တယ်။ Cached label မြင်ရင် order အဟောင်းဖြစ်နိုင်ကြောင်း user သိနိုင်တယ်။

DEMO_OFFLINE flag ကြောင့် MockClient က 503 ပြန်ပေးတာဖြစ်ပါတယ်။ တကယ့် airplane mode စမ်းတာ မဟုတ်ပါဘူး။ Flag true ဖြစ်နေသရွေ့ Refresh နှိပ်လည်း 503 ပဲ ရမယ်။ Cache ရှိလို့ cached list ပြန်မြင်ရမယ်။ Fresh data ပြန်ရဖို့ process ကို stop လုပ်ပြီး `flutter run` (flag မပါ) နဲ့ ပြန်ဖွင့်ပါ။ ဒီအခါ Cached label ပျောက်ပြီး last snapshot အသစ်ရေးသင့်တယ်။

## Cold start — cache မရှိတဲ့အခါ

Test device မှာပဲ စမ်းပါ။ အခြား app data မဖျက်ပါနဲ့။ Order Tracker က fictional project ဖြစ်ကြောင်း သေချာစစ်ပြီး device settings ထဲက အဲဒီ demo app ရဲ့ storage ကို clear လုပ်ပါ (သို့) အသစ်ဖန်တီးထားတဲ့ emulator သုံးပါ။ Chrome မှာ demo origin ရဲ့ local storage သီးသန့် ရှင်းနိုင်ပါတယ်။ App ကို offline flag နဲ့ ပြန် run ပါ။

```bash
flutter run --dart-define=DEMO_OFFLINE=true
```

ဒီတစ်ခါ `Could not load orders` နဲ့ Retry ပဲ မြင်သင့်တယ်။ Cache မရှိတာကို `No orders to show.` လို့ မပြသင့်ဘူး။ Retry က flag true နေသရွေ့ ပြန် error ဖြစ်မယ်။ App ကို stop လုပ်ပြီး online demo run ပြန်လုပ်ရင် rows နှစ်ခု ရသင့်တယ်။ Device cache မျှော်လင့်သလို မရရင် app id တူမတူ၊ storage clear လုပ်မိသလား၊ cache warning ပေါ်ခဲ့လား၊ plugin ပြောင်းပြီး full rebuild လုပ်ထားလားကို စစ်ပါ။

| စမ်းသပ်မှု | အရင် data | Expected UI |
| --- | --- | --- |
| First launch, success | none | Fresh two rows |
| Filter | two rows | Paper filters only |
| Add draft + refresh | fresh rows | Tea bags + refreshed rows |
| Process restart, simulated 503 | saved snapshot | Cached label + two remote rows; no draft |
| Cold start, simulated 503 | no cache | Error + Retry |
| Recovery | any | Fresh rows, no Cached label |

Run လုပ်ရင်း ဖုန်းပေါ် UI လက်ရှိ state ကို network data အခြေအနေနဲ့ တိုက်စစ်ပါ။ Screenshot ရိုက်မှတ်တမ်းထားချင်ရင် actual device UI ကိုသာ ရိုက်ပါ။ ဒီ guide ထဲက diagram တွေက flow illustration တွေဖြစ်ပြီး actual UI screenshot မဟုတ်ပါဘူး။

## Cache policy ကို production requirement အလိုက် ရွေးချယ်မယ်

တကယ့် order app တစ်ခုမှာ user စာရင်းကြည့်တာ မြန်ဖို့ အရေးကြီးနိုင်သလို order status မှန်ဖို့လည်း အရေးကြီးနိုင်ပါတယ်။ Network-first ကို သုံးထားလို့ cache ရှိရင်တောင် HTTP attempt ပြီးသည်အထိ စောင့်ရတယ်။ Network timeout 5 seconds ဖြစ်နေတုန်း စာရင်းမပေါ်ဘူး။ Cache-first နဲ့ stale-while-revalidate ကို ပြောင်းရင် ဘာတွေကွာမလဲ။

| Policy | User အရင်မြင်တာ | Tradeoff |
| --- | --- | --- |
| Network-first (ဒီ lab) | Remote result; ပျက်ရင် cache | Freshness ပိုဦးစားပေး၊ offline မှာ စောင့်ရနိုင် |
| Cache-first | Cache ရှိလျှင် ချက်ချင်းပြ | Cache သက်တမ်းမစစ်လျှင် အဟောင်းကြာနိုင် |
| Stale-while-revalidate | Cached rows + refresh progress၊ ပြီးရင် fresh rows | UX ပိုမြန်၊ multi-stage state နဲ့ concurrency ပိုရှုပ် |
| Online-only | Network result သာ | Critical operation အတွက် သင့်နိုင်၊ offline မှာ အသုံးမရ |

Cache policy မှာ TTL (time to live) ဆိုတာ data ကို fresh လို့ ယူဆမယ့် အချိန်ကာလ သတ်မှတ်ချက်ပါ။ ဥပမာ order snapshot ကို 10 minutes ကျော်ရင် stale badge ပြမယ်ဆိုတဲ့ product requirement ရှိနိုင်တယ်။ TTL ကျော်တာနဲ့ cache ကို မဖြစ်မနေ ဖျက်ရမယ် မဟုတ်ဘူး။ Stale data ကို label နဲ့ ပြဖို့၊ မပြဖို့ဆိုတာ data အမျိုးအစားနဲ့ အန္တရာယ်ပေါ်မူတည်တယ်။ ဒီ lab က cached result ရလာတိုင်း stale ဖြစ်နိုင်ကြောင်း label ပြထားပြီး TTL ဖြင့် cutoff မလုပ်သေးပါဘူး။

Network interface ရှိတာနဲ့ API endpoint ရောက်နိုင်ပြီလို့ မဆိုလိုဘူး။ Wi-Fi ချိတ်ထားပေမဲ့ DNS၊ captive portal၊ server failure ဖြစ်နိုင်တယ်။ DNS က domain name ကို network address ဆီ ရှာပေးတဲ့စနစ်ပါ။ ဒါကြောင့် connectivity status ကို hint အဖြစ် သုံးနိုင်ပေမဲ့ real request outcome ကိုလည်း ကိုင်တွယ်ရမယ်။ Lab မှာ HTTP error၊ timeout နဲ့ malformed response ကို repository မှာ handle လုပ်ထားတာ ဒီအတွက်ပါ။

Production မှာ 401/403 က network failure နဲ့ မတူပါဘူး။ Session expire ဖြစ်တာ သို့မဟုတ် access မရှိတော့တာ ဖြစ်နိုင်တယ်။ ဒီ demo ရဲ့ all non-200 fallback ကို production authentication rule အဖြစ် မကူးပါနဲ့။ Auth failure ကို သီးခြားခွဲ၊ login/logout စီမံ၊ user account အလိုက် cache key/database scope ခွဲပြီး sign-out အချိန် sensitive cache ရှင်းဖို့လိုပါတယ်။ Cached list ကို ပြလို့ရတာနဲ့ server action လုပ်ခွင့်ရှိတယ်လို့ မယူဆရပါဘူး။

## Offline write က ဘာကြောင့် ပိုခက်သလဲ

ဒီ app မှာ Add draft က session-only item ဖြစ်ပြီး server ကို request မပို့ပါဘူး။ User က offline မှာ တကယ် order တင်နိုင်ရမယ်ဆိုတဲ့ requirement အသစ်ရလာရင် ဒီ Notifier state သာနဲ့ မလုံလောက်တော့ပါဘူး။ App ပိတ်သွားလည်း pending order ကို မပျောက်အောင် transaction ပါတဲ့ local storage ထဲရေးဖို့လိုမယ်။ Sync job က online ပြန်ဖြစ်ချိန် server ဆီပို့မယ်။ Request timeout ဖြစ်သွားပေမဲ့ server က လက်ခံပြီးသား ဖြစ်နိုင်တာကြောင့် retry ပို့တိုင်း order နှစ်ခါဖန်တီးမိခြင်း မဖြစ်စေရန် idempotency key လိုလာမယ်။ Idempotency ဆိုတာ တူညီတဲ့ operation ကို ထပ်လုပ်လျှင်လည်း ရလဒ်အကျိုးသက်ရောက်မှုကို တစ်ကြိမ်စာသာ ဖြစ်စေတဲ့ contract ပါ။

```text
Local draft -> durable pending record -> sync request
                                  |        |
                                  |        +-> confirmed -> server id
                                  +----------> retry / conflict / failure
```

Server က reject လုပ်ရင် user ကို ဘယ် error ပြမလဲ၊ local draft ဘယ်မှာ ကျန်မလဲ၊ status ဘယ်လိုပြမလဲဆိုတာပါ product requirement လိုတယ်။ SQLite/Drift လို database၊ durable queue၊ server-side constraints နဲ့ retry/backoff လိုအပ်နိုင်တယ်။ ဒီ lesson ထဲမှာ အဲဒီ feature ကို အပြီးရေးထားတယ်လို့ မဆိုလိုပါဘူး။ လက်ရှိ UI draft behavior နဲ့ read cache ကိုပဲ ခိုင်ခိုင်မာမာ သိပြီးမှ roadmap ရဲ့ PostgreSQL၊ Docker နဲ့ backend guides တွေမှာ server implementation ဆက်လုပ်မယ်။

## Final hands-on project — cache age badge

လက်ရှိ cached data banner မှာ last fetched time တင် မဟုတ်ဘဲ အသက်အရွယ်ပါ ပြချင်တယ်။ Requirement: Cache အသက် 10 minutes ပြည့်လျှင် `Stale: 10+ min` label ထပ်ပြ၊ fresh result မှာတော့ label မပြပါနဲ့။ Order data ကို invalidate ထပ်လုပ်စရာ မလိုဘူး။ UI အတွက် derived value တစ်ခု ဖြစ်ပါတယ်။

ပထမဆုံး pure function တစ်ခု ရေးပါ။ `lib/features/orders/presentation/cache_age.dart` ဖန်တီးပါ။

```dart
bool isStale(DateTime fetchedAt, DateTime now) {
  final age = now.difference(fetchedAt);
  return age >= const Duration(minutes: 10);
}
```

ပြီးရင် `order_list_screen.dart` ရဲ့ imports မှာ `import 'cache_age.dart';` ထည့်ပါ။ `data: (snapshot) {` အောက်မှာ `final stale = snapshot.isCached && isStale(snapshot.data.fetchedAt, DateTime.now());` ထည့်ပါ။ Column children ထဲ Cached banner အောက်မှာ `if (stale) const Text('Stale: 10+ min'),` ထည့်ပါ။ DateTime.now က build အချိန်မှာပဲ တွက်တာကြောင့် app ကို ထားပြီး 10 minutes ပြည့်သွားတာနဲ့ အလိုအလျောက် rebuild ဖြစ်မယ်လို့ မဆိုလိုပါဘူး။ Live clock လိုရင် timer lifecycle ကို သီးခြား ထိန်းရမယ်။ ဒီ exercise က cached snapshot ပြသချိန် စစ်တာကိုပဲ ရည်ရွယ်ပါတယ်။

`test/cache_age_test.dart` ဖန်တီးပါ။

```dart
import 'package:flutter_test/flutter_test.dart';
import 'package:order_tracker/features/orders/presentation/cache_age.dart';

void main() {
  test('ten-minute threshold is inclusive', () {
    final start = DateTime.utc(2026, 1, 1, 8);
    expect(isStale(start, start.add(const Duration(minutes: 9))), isFalse);
    expect(isStale(start, start.add(const Duration(minutes: 10))), isTrue);
    expect(isStale(start, start.add(const Duration(minutes: 11))), isTrue);
  });
}
```

Clock ရဲ့အချိန်က နောက်ပြန်ပြောင်းသွားရင် age negative ဖြစ်နိုင်ပါတယ်။ ဒီ pure function မှာ negative ကို stale မဟုတ်ဘူးလို့ သတ်မှတ်ထားတယ်။ Real server data အတွက် clock skew နဲ့ server timestamp အပေါ် ထပ်စဉ်းစားရမယ်။ Exercise ပြီးရင် `dart format lib test`၊ `flutter analyze` နဲ့ `flutter test` ကို ပြန် run ပါ။ Chapter 4 ရဲ့ 14 tests နဲ့ exercise test 1 ခု စုစုပေါင်း 15 tests ဖြစ်သင့်တယ်။ Test count တခြားဖြစ်ရင် ကိုယ်ထည့်ထားတဲ့ tests အရေအတွက်ကို စစ်ပါ။

## နောက်ဆုံး စစ်ဆေးစာရင်း

- [ ] Basics က order list၊ details၊ filter နဲ့ form မပျက်ဘဲ အလုပ်လုပ်သည်။
- [ ] Presentation က HTTP response parsing နဲ့ cache plugin ကို မခေါ်ဘဲ provider ကိုသုံးသည်။
- [ ] FutureProvider က loading/data/error ကို ထိန်းသည်။ Manual Retry တစ်ကြိမ်က request တစ်ကြိမ်စတင်သည်။
- [ ] Filter နဲ့ draft update တို့က network request မဖြစ်စေပါ။
- [ ] Fresh success၊ empty success၊ no cache failure၊ cached fallback နဲ့ cache write failure တို့ကို ခွဲထားသည်။
- [ ] App process ပိတ်ပြီး offline demo ပြန်ဖွင့်လျှင် cached timestamp မပြောင်းပါ။ Session draft ပျောက်သည်။
- [ ] Repository၊ provider၊ widget tests အားလုံး run လုပ်ပြီး result မှတ်ထားသည်။
- [ ] Cache age exercise စမ်းပြီး architecture decision တစ်ခုချင်းစီကို ကိုယ့်စကားဖြင့် ရှင်းပြနိုင်သည်။

**နားလည်မှုစစ်ဆေးချက်။** (၁) Network-first နဲ့ stale-while-revalidate ဘယ်လိုကွာလဲ။ (၂) App restart ပြီး draft ပျောက်တာ bug လား။ (၃) HTTP 403 ဖြစ်ရင် ယခင် user's cache ကို အမြဲပြသင့်လား။ (၄) Cache TTL ပြည့်တာနဲ့ storage ကို မဖြစ်မနေ ဖျက်ရမလား။

**အဖြေ။** (၁) Network-first က network outcome ကို အရင်စောင့်တယ်၊ stale-while-revalidate က cache ကို အရင်ပြပြီး refresh လုပ်တယ်။ (၂) ဒီ demo requirement အရ မဟုတ်၊ session-only ဖြစ်တယ်။ Durable draft လိုရင် requirement နဲ့ storage ပြောင်းရမယ်။ (၃) မပြသင့်၊ authorization နဲ့ account-scoped cache policy လိုတယ်။ (၄) မလိုအပ်၊ stale data ကို label နဲ့ ပြနိုင်မပြနိုင် product က ဆုံးဖြတ်ရမယ်။

> [!NOTE]
> ဒီ guide ရဲ့ commands၊ SDK/dependency API နဲ့ file structure ကို official references နဲ့ စစ်ပြီး examples ကို code review လုပ်ထားပါတယ်။ Flutter/Dart SDK နှင့် emulator မရှိသော စာရေးသည့် environment မှာ flutter analyze၊ flutter test သို့မဟုတ် device lab ကို အမှန်တကယ် run မထားနိုင်ပါ။ အထက်က outputs နဲ့ counts တွေက expected results ဖြစ်ပါတယ်။ ကိုယ့် project မှာ run လုပ်ပြီး actual output ကို မှတ်တမ်းတင်ပါ။

ဖတ်ရန်: [Flutter offline-first support](https://docs.flutter.dev/app-architecture/design-patterns/offline-first) · [Flutter architecture](https://docs.flutter.dev/app-architecture/guide) · [shared_preferences storage limitations](https://pub.dev/packages/shared_preferences) · [Flutter testing](https://docs.flutter.dev/testing/overview).
