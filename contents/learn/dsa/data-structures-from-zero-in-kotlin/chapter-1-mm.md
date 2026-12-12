---
title: "၁။ Big-O နဲ့ Data Structure ရွေးချယ်ရတဲ့ အကြောင်း"
---

Delivery Board မှာ ပို့ရမယ့် stop သုံးခု ရှိတယ်ဆိုပါစို့။ User က `S-030` ကို ဖွင့်ချင်ရင် စာရင်းအစကနေ တစ်ခုချင်း ID စစ်လို့ ရပါတယ်။ Stop တစ်သောင်းရှိလာရင် အဆုံးက stop ကို ရှာဖို့ တစ်သောင်းလုံး စစ်ရနိုင်တယ်။ Data အရေအတွက် တိုးလာတဲ့အခါ အလုပ်ပမာဏ ဘယ်လိုတိုးမလဲ ဆိုတာကို ကြည့်ပြီး data structure ကို ရွေးပါမယ်။

| အခန်း | Delivery Board မှာ စမ်းမယ့်အရာ |
| --- | --- |
| ၁ | Stop ရှာရာမှာ ဘယ်နှစ်ကြိမ် စစ်လဲ ရေတွက်မယ် |
| ၂ | Array နဲ့ ArrayList သုံးပြီး row နေရာနဲ့ order ပြောင်းမယ် |
| ၃ | ID နဲ့ stop ရှာပြီး scan တူတာကို ထပ်မထည့်အောင် စစ်မယ် |
| ၄ | Undo history နဲ့ sync jobs အတွက် Stack / Queue ဆောက်မယ် |
| ၅ | Binary Search Tree နဲ့ stops ကို ID အစဉ်လိုက် ပြမယ့် board တည်ဆောက်မယ် |

## Terminal မှာ Kotlin/JVM ပြင်ပါ

Kotlin/JVM command-line compiler 2.x နဲ့ JDK 17 သို့ နောက်ပိုင်း version လိုပါတယ်။ Kotlin guide အတိုင်း compiler ထည့်ပြီး `kotlinc`၊ `java` နှစ်ခုလုံး terminal က ခေါ်လို့ရကြောင်း စစ်ပါ။ Android Studio project စဖို့ မလိုပါဘူး။ နမူနာတစ်ခန်းစီရဲ့ `main()` ကို သီးခြား file ထဲ run ပါမယ်။ [Kotlin command line](https://kotlinlang.org/docs/command-line.html)

```bash
kotlinc -version
java -version
mkdir -p delivery-board-lab
cd delivery-board-lab
```

Folder ထဲ `Ch1.kt` ဖန်တီးပြီး ဒီနမူနာ ထည့်ပါ။ `Probe` ထဲတွေ့တဲ့ နေရာနဲ့ ဘယ်နှစ်ကြိမ် နှိုင်းယှဉ်ခဲ့လဲ နှစ်ခုလုံး ထည့်ပြန်ပေးမယ်။

```kotlin
data class Probe(val index: Int?, val comparisons: Int)

fun findStop(ids: List<String>, target: String): Probe {
    var comparisons = 0
    for ((index, id) in ids.withIndex()) {
        comparisons++
        if (id == target) return Probe(index, comparisons)
    }
    return Probe(null, comparisons)
}

fun main() {
    val ids = listOf("S-010", "S-020", "S-030")
    for (target in listOf("S-010", "S-030", "S-999")) {
        println("$target -> ${findStop(ids, target)}")
    }
    check(findStop(emptyList(), "S-010") == Probe(null, 0))
    check(findStop(ids, "S-030") == Probe(2, 3))
}
```

```bash
kotlinc Ch1.kt -include-runtime -d ch1.jar
java -jar ch1.jar
```

Expected output မှာ `S-010 -> Probe(index=0, comparisons=1)`၊ `S-030 -> Probe(index=2, comparisons=3)` နဲ့ `S-999 -> Probe(index=null, comparisons=3)` ပါမယ်။ `index` က `0` ကနေ စတယ်။ နောက်က `check()` တွေက condition မှန်ရင် စာမထုတ်ဘဲ assertion ကို ဖြတ်ပါတယ်။ `kotlinc: command not found` ဆို `PATH` စစ်ပါ။ `Unable to access jarfile` ဆို compile လုပ်တဲ့ folder နဲ့ JAR filename ကို တိုက်စစ်ပါ။

## Big-O ကို input တိုးပုံနဲ့ ဖတ်ပါ

**Data structure** က တန်ဖိုးတွေကို ဘယ်လို စီသိမ်းမလဲ သတ်မှတ်တာပါ။ ဥပမာ stop တန်ဖိုးတွေကို list အစဉ်အတိုင်း သိမ်းနိုင်သလို ID ကို key လုပ်ပြီး Map နဲ့ သိမ်းနိုင်တယ်။ အဲဒီ တန်ဖိုးတွေထဲက target ကို ရှာဖို့ လုပ်ဆောင်ချက် အဆင့်ဆင့်ကတော့ **algorithm** ပါ။

`n` ကို input size လို့ သတ်မှတ်ပါတယ်။ ဒီဥပမာမှာ stop အရေအတွက် ပါ။ **Big-O** က `n` ကြီးလာတဲ့အခါ အလုပ်ပမာဏ တိုးပုံရဲ့ upper bound ကို ဖော်ပြပါတယ်။ နောက်ဆုံး ID ရှာရင် `n` ကြိမ်အထိ နှိုင်းရတာကြောင့် scan ရဲ့ worst-case time ကို `O(n)` လို့ ဖော်ပြနိုင်တယ်။ ပထမ ID နဲ့ တိုက်မိရင် comparison တစ်ကြိမ်တည်းနဲ့ ပြီးတာလည်း တစ်ချိန်တည်း မှန်ပါတယ်။

| အလုပ်ပမာဏ | Delivery Board ဥပမာ |
| --- | --- |
| `O(1)` | Index သိပြီးသား array slot တစ်ခု ဖတ်ခြင်း |
| `O(log n)` | Sorted array မှာ ရှာစရာ အပိုင်းကို တစ်ဆင့်ချင်း တစ်ဝက်စီ လျှော့ခြင်း |
| `O(n)` | ရှိသမျှ stop IDs တစ်ကြိမ် လှည့်စစ်ခြင်း |
| `O(n²)` | Stop တစ်ခုစီကို အခြား stops အားလုံးနဲ့ တွဲစစ်ခြင်း |

**Space complexity** က data အရွယ်အစားနဲ့ memory အသုံးပြုပုံ ဘယ်လို တိုးလဲ ဆိုတာပါ။ `findStop` က မူလ list ကို အပြင်က ယူပြီး result တစ်ခုနဲ့ counters ပဲ သုံးလို့ extra space က `O(1)` ပါ။ ID တစ်ခုစီကို Map ထဲ ကြိုထည့်ရင် lookup မြန်နိုင်ပေမယ့် Map အတွက် `O(n)` နေရာ ထပ်လိုတယ်။ ဒီဥပမာတွေမှာ ID length ကို lab လို အကန့်အသတ်နဲ့ ထားတွက်ပါတယ်။

**နားလည်မှုစစ်ဆေးချက်။** Stops ၁,၀၀၀ ထဲမှာ target ID မပါရင် `findStop` ဘယ်နှစ်ကြိမ် နှိုင်းမလဲ။ **အဖြေ။** ၁,၀၀၀ ကြိမ်ပါ။ ဒီ lab မှာ milliseconds ကို မတိုင်းဘဲ အလုပ်အရေအတွက်ကို ရေတွက်တာကြောင့် စက်မြန်နှုန်း ပြောင်းလည်း algorithm တိုးပုံကို တူတူကြည့်နိုင်ပါတယ်။

[NIST Big-O notation](https://xlinux.nist.gov/dads/HTML/bigOnotation.html) · [Kotlin command-line compiler](https://kotlinlang.org/docs/command-line.html)
