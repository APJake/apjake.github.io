---
title: "၄။ Stack နဲ့ Queue ကို ArrayDeque ဖြင့် ဆောက်မယ်"
---

Delivery Board ပေါ်မှာ driver က `S-010` ပြီးမှ `S-020` status ကို ပြင်လိုက်တယ်။ Undo တစ်ကြိမ်လုပ်ရင် နောက်ဆုံးပြင်ခဲ့တဲ့ `S-020` ကို အရင်ပြန်ပြောင်းရမယ်။ Sync jobs ကတော့ အစောဆုံး စာရင်းသွင်းခဲ့တဲ့ `S-010` ကို အရင်ယူချင်တယ်။ တူတဲ့ IDs တွေကို အသုံးပြုထားပေမယ့် ထုတ်ယူဖို့ အစဉ်နှစ်မျိုး ရှိပါတယ်။

![တူညီတဲ့ Stop နှစ်ခုထဲ Stack က နောက်ဆုံးထည့်တဲ့ S-020 ကို အရင်ထုတ်ပြီး Queue က အရင်ထည့်တဲ့ S-010 ကို အရင်ထုတ်တယ်။](stack-and-queue.png)

## LIFO နဲ့ FIFO ကို လက်တွေ့ကြည့်မယ်

**Stack** က နောက်ဆုံးထည့်တာကို အရင်ထုတ်တဲ့ **LIFO** (last in, first out) structure ပါ။ **Queue** က အရင်ထည့်တာကို အရင်ထုတ်တဲ့ **FIFO** (first in, first out) structure ပါ။ Kotlin ရဲ့ `ArrayDeque` ကို နှစ်မျိုးလုံး တည်ဆောက်ဖို့ သုံးနိုင်တယ်။ Deque က အစနဲ့ အဆုံး နှစ်ဖက်လုံးကနေ ထည့်နိုင်၊ ဖယ်နိုင်တဲ့ collection ပါ။ ဒီနမူနာမှာ stack အတွက် နောက်ထည့်/နောက်ဖယ်၊ queue အတွက် နောက်ထည့်/ရှေ့ဖယ် သုံးထားတယ်။

Terminal lab folder မှာ `Ch4.kt` ဖန်တီးပါ။

```kotlin
data class Edit(val id: String, val before: String)

fun main() {
    val statuses = mutableMapOf("S-010" to "Waiting", "S-020" to "Waiting")
    val edits = ArrayDeque<Edit>()

    fun markDone(id: String) {
        val old = statuses.getValue(id)
        edits.addLast(Edit(id, old))
        statuses[id] = "Done"
    }

    markDone("S-010")
    markDone("S-020")
    val latest = edits.removeLastOrNull()
    if (latest != null) statuses[latest.id] = latest.before
    println("Undo -> ${latest?.id}, statuses=$statuses")
    check(statuses["S-010"] == "Done")
    check(statuses["S-020"] == "Waiting")

    val jobs = ArrayDeque<String>()
    jobs.addLast("S-010")
    jobs.addLast("S-020")
    check(jobs.firstOrNull() == "S-010")
    val first = jobs.removeFirstOrNull()
    val second = jobs.removeFirstOrNull()
    println("Sync -> $first, $second")
    check(first == "S-010" && second == "S-020")
    check(jobs.removeFirstOrNull() == null)
}
```

```bash
kotlinc Ch4.kt -include-runtime -d ch4.jar
java -jar ch4.jar
```

Expected output က `Undo -> S-020` နဲ့ `Sync -> S-010, S-020` ပါ။ Undo ပြီး `S-010` က `Done` ဆက်ရှိပြီး `S-020` က `Waiting` ပြန်ဖြစ်ပါတယ်။ `firstOrNull()` က ရှေ့ဆုံး item ကို ကြည့်ပေးပြီး မဖယ်ပါဘူး။ `removeFirstOrNull()` က ရှေ့ဆုံး item ကို ယူပြီး ဖယ်ပေးတယ်။ Queue အလွတ်မှာ `null` ရလို့ UI က `No jobs to sync` ပြနိုင်ပါတယ်။

`ArrayDeque` က storage ကြီးအောင် resize လုပ်ရတတ်လို့ end insert ကို amortized `O(1)` လို့ တွက်ပါတယ်။ ပုံမှန် front/back remove က ရှိသမျှ entries အားလုံးကို ရွှေ့ဖို့ မလိုပါဘူး။ ဒါကြောင့် FIFO ကို `ArrayList.removeAt(0)` နဲ့ ထပ်ခါထပ်ခါ လုပ်တာထက် ရည်ရွယ်ချက်နဲ့ ပိုကိုက်ပါတယ်။ Index အလယ်မှာ insert လုပ်မယ့် app အတွက်တော့ deque ရွေးလိုက်တာနဲ့ အလယ် insert စရိတ် ပျောက်မသွားပါဘူး။

ဒီ lab မှာ job ID ထုတ်တာနဲ့ sync လုပ်မယ့် အစဉ်ကိုပဲ စစ်ပါတယ်။ Request fail တတ်တဲ့ app မှာ queue item ကို server အတည်ပြုပြီးမှ ဖယ်တာ၊ retry လုပ်တာနဲ့ app restart အပြီး ကျန်ဖို့ disk ထဲ သိမ်းတာတွေကို ထပ်ဒီဇိုင်း လုပ်ရပါမယ်။ Undo stack ကလည်း user edit အဟောင်းနဲ့ အသစ် ပြန်ချိတ်နိုင်ဖို့ လိုတဲ့ data ကို သိမ်းဖို့ တာဝန်ရှိပါတယ်။

**နားလည်မှုစစ်ဆေးချက်။** `addLast()` နှစ်ကြိမ်ပြီး sync ကို `removeLastOrNull()` နဲ့ ရေးလိုက်ရင် ဘာဖြစ်မလဲ။ **အဖြေ။** `S-020` အရင်ထွက်ပြီး FIFO အစဉ် ပျက်သွားမယ်။ ထည့်တဲ့ operation တူလည်း ဖယ်တဲ့ဘက်က behavior ကို ဆုံးဖြတ်ပါတယ်။

[Kotlin ArrayDeque](https://kotlinlang.org/api/core/kotlin-stdlib/kotlin.collections/-array-deque/) · [Kotlin collections overview](https://kotlinlang.org/docs/collections-overview.html)
