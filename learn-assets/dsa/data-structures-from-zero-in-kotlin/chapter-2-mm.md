---
title: "၂။ Arrays၊ ArrayList နဲ့ Row နေရာရွှေ့ရတဲ့ စရိတ်"
---

Board မှာ `Waiting`၊ `On the way`၊ `Done` အတွက် counter သုံးခုရှိတယ်ဆိုပါစို့။ အမျိုးအစား သုံးခုပဲ အမြဲရှိလို့ `IntArray(3)` နဲ့ သိမ်းနိုင်တယ်။ Actual stop list ကတော့ stop အသစ်ဝင်တိုင်း ရှည်လာလို့ `ArrayList` လို dynamic list တစ်ခု လိုပါတယ်။ နှစ်မျိုးလုံးက index နဲ့ ဖတ်နိုင်ပေမယ့် ပြောင်းလဲခွင့် ကွာပါတယ်။

![Row အစမှာ Stop အသစ် ထည့်လိုက်တဲ့အခါ ArrayList ရဲ့ ရှိပြီးသား slots တွေ ညာဘက်ကို ရွှေ့သွားတာကို ပြထားတယ်။](array-shift.png)

## Fixed size နဲ့ mutable list ကို တစ်ခါတည်း စမ်းမယ်

အခန်း ၁ ရဲ့ terminal lab folder မှာ `Ch2.kt` ဖန်တီးပါ။

```kotlin
fun main() {
    val counts = IntArray(3)
    counts[0] += 2
    counts[2]++
    println(counts.joinToString())
    check(counts.getOrNull(3) == null)

    val stops = arrayListOf("S-010", "S-020", "S-030")
    check(stops[1] == "S-020")
    stops[1] = "S-025"
    stops.add("S-040")
    stops.add(0, "S-005")
    val removed = stops.removeAt(2)
    println("removed=$removed, rows=$stops")
    check(stops == listOf("S-005", "S-010", "S-030", "S-040"))

    val readOnly: List<String> = stops
    val snapshot = stops.toList()
    stops.add("S-050")
    check(readOnly.size == 5)
    check(snapshot.size == 4)
}
```

```bash
kotlinc Ch2.kt -include-runtime -d ch2.jar
java -jar ch2.jar
```

Expected output က `2, 0, 1` နဲ့ `removed=S-025, rows=[S-005, S-010, S-030, S-040]` ပါ။ `IntArray(3)` က `0` မှ `2` ထိ slots ရှိတယ်။ `counts[3]` သုံးရင် index bounds error ဖြစ်နိုင်ပါတယ်။ User ဆီက index လက်ခံရင် `getOrNull` သို့မဟုတ် `indices` သုံးပြီး safe access လုပ်ပါ။ Integer တန်ဖိုးတွေအတွက် `IntArray` က Kotlin ရဲ့ primitive array type ပါ။ `arrayOf("A", "B")` ကတော့ `Array<String>` ဖြစ်ပြီး capacity က ဖန်တီးချိန် သတ်မှတ်ပါတယ်။

## Operation ရွေးတဲ့အခါ cost ကို စစ်ပါ

| Operation | Array | JVM ArrayList |
| --- | --- | --- |
| `get(i)` သို့ `set(i, value)` | `O(1)` | `O(1)` |
| အဆုံးမှာ add | Fixed size ဖြစ်လို့ ပိုကြီးတဲ့ array သီးသန့် လို | Amortized `O(1)` |
| ရှေ့မှာ insert | ရှိပြီးသား values တွေ ရွှေ့ရနိုင် | Worst case `O(n)` |
| ရှေ့က item ဖယ် | ရှိပြီးသား values တွေ ရွှေ့ရနိုင် | Worst case `O(n)` |

**Amortized** က operations အများကြီးကို ဆက်တိုက်လုပ်တဲ့အခါ ပျမ်းမျှ စရိတ်ကို ဖြန့်တွက်တာပါ။ ArrayList က အတွင်းက storage ပြည့်သွားရင် ပိုကြီးတဲ့ storage အသစ်လုပ်ပြီး values ကူးရတတ်တယ်။ အဲဒီ append တစ်ကြိမ်က `O(n)` ဖြစ်နိုင်ပေမယ့် append အများစုက လွတ်နေတဲ့ slot ကိုပဲ ဖြည့်ပါတယ်။ ရှေ့မှာ insert လုပ်တာက capacity ရှိနေလည်း ရှိပြီးသား rows ကို ရွှေ့ရနိုင်တာကြောင့် အတူတူ မတွက်ပါဘူး။

`val` က reference အသစ် ပြန် assign မလုပ်နိုင်ကြောင်း သတ်မှတ်တာပါ။ ArrayList ထဲက elements တွေ ပြင်လို့ရတယ်။ `List<String>` reference က `add()` ကို မဖွင့်ပေးတဲ့ read-only interface ဖြစ်ပေမယ့် မူလ `stops` ကို တခြား reference ကနေ ပြင်ရင် အဲဒီပြောင်းလဲမှုကို `readOnly` က မြင်နိုင်ပါတယ်။ `toList()` ကို ဒီ lab မှာ ကိုယ်ပိုင် snapshot ရဖို့ သုံးထားတယ်။ `String` တွေက immutable ဖြစ်လို့ တန်ဖိုးတွေထပ်ပြောင်းတာ မရှိပါဘူး။ Mutable object တွေအတွက်တော့ list copy က object အတွင်းတန်ဖိုးတွေကို အလိုအလျောက် deep copy မလုပ်ပါဘူး။

**နားလည်မှုစစ်ဆေးချက်။** Pending sync job တစ်ခုပြီးတိုင်း `ArrayList.removeAt(0)` လုပ်တာ ဘာကြောင့် အလုပ်များလာမလဲ။ **အဖြေ။** ပထမ item တစ်ခုဖယ်တိုင်း နောက်က rows တွေ index တစ်နေရာစီ ရွှေ့ရပါတယ်။ အခန်း ၄ မှာ ရှေ့ဖယ်၊ နောက်ထည့်အတွက် `ArrayDeque` သုံးပါမယ်။

[Kotlin Arrays](https://kotlinlang.org/docs/arrays.html) · [Kotlin collections overview](https://kotlinlang.org/docs/collections-overview.html) · [JVM ArrayList cost](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/ArrayList.html)
