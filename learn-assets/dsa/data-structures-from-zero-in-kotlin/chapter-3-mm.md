---
title: "၃။ HashMap နဲ့ HashSet သုံးပြီး ID ဖြင့် ရှာမယ်"
---

Driver က `S-020` parcel barcode ကို scan လုပ်ပြီး စာရင်းထဲ အဲဒီ stop ရှိလား သိချင်တယ်။ Scan တူတာ မတော်တဆ နှစ်ကြိမ် ဝင်လာနိုင်ပါတယ်။ Stop ရဲ့ record ကို ID နဲ့ ရှာဖို့ `HashMap` သုံးမယ်။ လက်ရှိ batch မှာ scan လုပ်ပြီးသား ID ရှိမရှိ စစ်ဖို့ `HashSet` သုံးမယ်။ Scan ID တွေ သိမ်းထားတဲ့ set က business record ကို တိုက်ရိုက် မပိုင်ပါဘူး။

## Key နဲ့ value ကို သိမ်းမယ်

**Map** က key တစ်ခုနဲ့ value တစ်ခု ချိတ်ထားတဲ့ collection ပါ။ ဥပမာ key `S-020` နဲ့ `Stop("S-020", "Tea Corner")` ကို ချိတ်ထားတယ်။ **Set** က တူညီတဲ့ element တစ်ခုစီကို တစ်ခုပဲ သိမ်းတဲ့ collection ပါ။ `seen.add(id)` က ID အသစ်ဆို `true`၊ တူတာရှိပြီးသားဆို `false` ပြန်ပေးလို့ scan validation မှာ အဆင်ပြေပါတယ်။

Terminal lab folder မှာ `Ch3.kt` ဖန်တီးပါ။

```kotlin
data class Stop(val id: String, val name: String)

class ScanBoard(stops: List<Stop>) {
    private val byId = HashMap<String, Stop>()
    private val seen = HashSet<String>()

    init {
        for (stop in stops) {
            require(stop.id !in byId) { "Duplicate stop ID: ${stop.id}" }
            byId[stop.id] = stop
        }
    }

    fun scan(id: String): String {
        val stop = byId[id] ?: return "Unknown stop: $id"
        if (!seen.add(id)) return "Already scanned: $id"
        return "Checked in: ${stop.name}"
    }

    fun checkedInCount(): Int = seen.size
}

fun main() {
    val board = ScanBoard(listOf(Stop("S-010", "River Cafe"), Stop("S-020", "Tea Corner")))
    for (id in listOf("S-020", "S-020", "S-999")) {
        println(board.scan(id))
    }
    println("unique scans=${board.checkedInCount()}")
    check(board.checkedInCount() == 1)
    check(ScanBoard(emptyList()).scan("S-010") == "Unknown stop: S-010")
}
```

```bash
kotlinc Ch3.kt -include-runtime -d ch3.jar
java -jar ch3.jar
```

Expected output က `Checked in: Tea Corner`၊ `Already scanned: S-020`၊ `Unknown stop: S-999`၊ `unique scans=1` ပါ။ Unknown ID ကို အရင် return လုပ်လို့ `seen` ထဲ မဝင်ပါဘူး။ `Duplicate stop ID` exception ရရင် input feed ထဲ key တူနေတာပါ။ ဒီ lab မှာ မတူတဲ့ records နှစ်ခုကို မတော်တဆ overwrite မလုပ်မိအောင် constructor မှာ policy ထည့်ထားတယ်။ တကယ့် app က update endpoint ပေးရင် record edit နဲ့ duplicate registration ကို သီးသန့် သတ်မှတ်ပါ။

## Hash lookup က ဘယ်လို မြန်သလဲ

**Hash** က key ကနေ တွက်ထုတ်တဲ့ နံပါတ်ပါ။ HashMap က နံပါတ်ကို သုံးပြီး ရှာရမယ့် bucket (storage အပိုင်း) ကို ရွေးနိုင်တယ်။ Key နှစ်ခု hash တူတာကို **collision** လို့ ခေါ်ပါတယ်။ Collision ရှိလည်း အဲဒီ entries ကို equality နဲ့ ထပ်ခွဲစစ်လို့ key မတူရင် record နှစ်ခု သိမ်းနိုင်တယ်။ String IDs လို အရွယ်အစား အကန့်အသတ်ရှိတဲ့ keys နဲ့ hash ကောင်းကောင်း ဖြန့်ထားရင် lookup / insert က ပုံမှန်အားဖြင့် `O(1)` လို့ ခန့်မှန်းနိုင်တယ်။ Collision များတာနဲ့ table resize လုပ်တာက operation တစ်ကြိမ်စီရဲ့ စရိတ်ကို ပြောင်းစေနိုင်ပါတယ်။

`HashMap` နဲ့ `HashSet` ရဲ့ iteration order ကို မမှီခိုပါနဲ့။ UI အတွက် သိမ်းခဲ့တဲ့ အစဉ်လိုအပ်ရင် array list သို့ `LinkedHashMap` လို insertion order ပေးတဲ့ structure ကို သုံးနိုင်တယ်။ Key အစဉ်အတိုင်း ပြချင်ရင် explicit sort သို့ Chapter 5 က sorted index ကို စဉ်းစားပါ။ Custom object ကို key သုံးရင် သူ့ `equals` / `hashCode` ထဲ သုံးတဲ့ fields တွေ key ထည့်ပြီးနောက် မပြောင်းသင့်ပါဘူး။ ဒီ lab က `String` ID သုံးလို့ အဲဒီ ပြဿနာကို ရှောင်နိုင်ပါတယ်။

**နားလည်မှုစစ်ဆေးချက်။** `seen` ကို `ArrayList` ပြောင်းပြီး ID ရှိ/မရှိ စစ်ရင် ဘာကွာမလဲ။ **အဖြေ။** List `contains` က အဆုံးထိ လှည့်စစ်ရနိုင်လို့ worst-case `O(n)` ဖြစ်တယ်။ Order က အရေးမကြီးပြီး membership စစ်တာ များရင် HashSet နဲ့ ပိုကိုက်ပါတယ်။

[Kotlin collections overview](https://kotlinlang.org/docs/collections-overview.html) · [JVM HashMap behavior](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/HashMap.html) · [JVM HashSet behavior](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/HashSet.html)
