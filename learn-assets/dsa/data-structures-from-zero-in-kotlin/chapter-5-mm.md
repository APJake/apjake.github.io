---
title: "၅။ Binary Search Tree နဲ့ Delivery Board Project"
---

Board ထဲ stop သုံးခုကို `S-020`၊ `S-040`၊ `S-010` အစဉ်နဲ့ register လုပ်လိုက်တယ်။ UI မှာတော့ `S-010` က အပေါ်ဆုံး ပေါ်စေချင်တယ်။ Map က ID နဲ့ detail ကို ရှာပေးပြီး **Binary Search Tree** က ID အစဉ်ကို ဖတ်ပေးနိုင်ပါတယ်။ Project မှာ အဲဒီနှစ်ခုနဲ့ sync queue ကို တွဲသုံးမယ်။

![Binary search tree မှာ S-020 ရဲ့ ဘယ်ဘက်မှာ S-010၊ ညာဘက်မှာ S-040 ရှိတယ်။ In-order traversal က S-010၊ S-020၊ S-040 အစဉ်နဲ့ ဖတ်တယ်။](ordered-tree.png)

## Root ကနေ ဘယ်ကို ဆင်းမလဲ

**Root** က အပေါ်ဆုံး **node** ပါ။ Node ဆိုတာ key နဲ့ နောက်ဆက်တဲ့ children ကို သိမ်းတဲ့ အပိုင်းပါ။ Binary Search Tree မှာ node တစ်ခုစီရဲ့ ဘယ် subtree ထဲ keys အားလုံးက သူ့ key ထက် ငယ်ပြီး ညာ subtree ထဲ keys အားလုံးက ကြီးရမယ်။ ဒီ lab မှာ key တူတာကို ထပ်မထည့်ပါဘူး။ IDs ကို အလျားတူတဲ့ `S-001` ပုံစံ သုံးထားလို့ string နှိုင်းယှဉ်တဲ့အစဉ်က ID နံပါတ်အစဉ်နဲ့ ကိုက်ပါတယ်။ `S-2` နဲ့ `S-10` လို mixed widths ဖြစ်လာရင် ID format သို့ comparator ကို သီးသန့် ဆုံးဖြတ်ပါ။

**In-order traversal** က node တစ်ခုမှာ `left → current → right` အစဉ် ဖြတ်ဖတ်တာပါ။ ဘယ်ဘက်မှာ အငယ်တွေရှိလို့ sorted result ရမယ်။ **Height** က root ကနေ အောက်ဆုံးထိ ဆင်းရနိုင်တဲ့ အရှည်ကို ဖော်ပြတယ်။ Lookup / insert အတွက် node တစ်ခုစီမှာ ဘယ် သို့မဟုတ် ညာ တစ်ဖက်ပဲ ဆင်းလို့ စရိတ်က height အလိုက် `O(h)` ပါ။ အကိုင်းနှစ်ဖက် ညီမျှသလို ကြီးလာရင် height က `O(log n)` ဖြစ်နိုင်တယ်။ Sorted IDs ကို တစ်ဖက်တည်း ဆက်ထည့်မိရင် ဒီရိုးရိုး tree က height `O(n)` ဖြစ်နိုင်ပါတယ်။

## `Ch5.kt` ထဲ Board တည်ဆောက်ပါ

Terminal lab folder မှာ `Ch5.kt` ဖန်တီးပါ။ `StopIndex` က sorted IDs အတွက်၊ `DispatchBoard` က records နဲ့ pending jobs ကို ထိန်းဖို့ပါ။ Dashboard က Stop တစ်ခုစီကို Map မှာ ဖတ်ပြီး tree ထဲ ID ပဲ သိမ်းထားပါတယ်။

```kotlin
data class Stop(val id: String, val name: String)

class StopIndex {
    private class Node(val key: String) {
        var left: Node? = null
        var right: Node? = null
    }

    private var root: Node? = null

    fun add(key: String) {
        root = insert(root, key)
    }

    private fun insert(node: Node?, key: String): Node {
        if (node == null) return Node(key)
        when {
            key < node.key -> node.left = insert(node.left, key)
            key > node.key -> node.right = insert(node.right, key)
        }
        return node
    }

    fun contains(key: String): Boolean {
        var current = root
        while (current != null) {
            current = when {
                key < current.key -> current.left
                key > current.key -> current.right
                else -> return true
            }
        }
        return false
    }

    fun sortedKeys(): List<String> {
        val keys = mutableListOf<String>()
        fun visit(node: Node?) {
            if (node == null) return
            visit(node.left)
            keys.add(node.key)
            visit(node.right)
        }
        visit(root)
        return keys
    }
}

class DispatchBoard {
    private val byId = HashMap<String, Stop>()
    private val index = StopIndex()
    private val pending = ArrayDeque<String>()
    private val pendingIds = HashSet<String>()

    fun register(stop: Stop): Boolean {
        if (stop.id in byId) return false
        byId[stop.id] = stop
        index.add(stop.id)
        return true
    }

    fun details(id: String): Stop? = byId[id]

    fun sortedStops(): List<Stop> = index.sortedKeys().map { byId.getValue(it) }

    fun enqueue(id: String): Boolean {
        if (id !in byId || !pendingIds.add(id)) return false
        pending.addLast(id)
        return true
    }

    fun takeNextJob(): String? {
        val id = pending.removeFirstOrNull() ?: return null
        pendingIds.remove(id)
        return id
    }
}

fun main() {
    val index = StopIndex()
    check(!index.contains("S-030"))
    listOf("S-020", "S-040", "S-010", "S-030", "S-030").forEach(index::add)
    check(index.contains("S-030"))
    check(!index.contains("S-999"))
    check(index.sortedKeys() == listOf("S-010", "S-020", "S-030", "S-040"))

    val board = DispatchBoard()
    check(board.sortedStops().isEmpty())
    check(board.takeNextJob() == null)
    check(board.register(Stop("S-020", "Tea Corner")))
    check(board.register(Stop("S-040", "Station Kiosk")))
    check(board.register(Stop("S-010", "River Cafe")))
    check(!board.register(Stop("S-020", "Duplicate")))
    check(board.details("S-020")?.name == "Tea Corner")
    check(board.details("S-999") == null)

    val sorted = board.sortedStops().map { it.id }
    check(sorted == listOf("S-010", "S-020", "S-040"))
    println("Display -> $sorted")

    check(!board.enqueue("S-999"))
    check(board.enqueue("S-040"))
    check(board.enqueue("S-010"))
    check(!board.enqueue("S-040"))
    val first = board.takeNextJob()
    val second = board.takeNextJob()
    check(first == "S-040" && second == "S-010")
    check(board.takeNextJob() == null)
    println("Sync -> $first, $second")
    check(board.enqueue("S-040"))
    check(board.takeNextJob() == "S-040")
}
```

```bash
kotlinc Ch5.kt -include-runtime -d ch5.jar
java -jar ch5.jar
```

Expected output က `Display -> [S-010, S-020, S-040]` နဲ့ `Sync -> S-040, S-010` ပါ။ Register order၊ display order နဲ့ queue order မတူပါဘူး။ Queue က enqueue လုပ်ခဲ့တဲ့ အစဉ်ကို ဆက်ထိန်းထားပြီး sort က view အတွက် IDs ကိုပဲ ပြောင်းစီပေးပါတယ်။ `pendingIds` ထဲ job ID ကို ဖယ်ထားလို့ dequeue ပြီးသား ID ကို နောက်တစ်ကြိမ် ပြန် enqueue လုပ်လို့ရပါတယ်။

`contains("S-030")` စမ်းတဲ့ သီးသန့် index မှာ လမ်းကြောင်းက `S-020` → ညာဘက် `S-040` → ဘယ်ဘက် `S-030` ပါ။ `S-999` ကို ရှာရင် `S-040` ရဲ့ ညာဘက် `null` ရောက်လို့ မရှိကြောင်း သိနိုင်တယ်။ `DispatchBoard.details()` ကတော့ sorted order မလိုတဲ့ lookup ဖြစ်လို့ Map ကိုပဲ သုံးပါတယ်။

## မှားလွယ်တဲ့ အချက်နဲ့ နောက်ဆုံး စစ်ဆေးမှု

`getValue(it)` က index ထဲရှိ ID တစ်ခုအတွက် Map မှာ record ရှိမယ်လို့ ယူဆထားပါတယ်။ `register` က Map နဲ့ tree ကို တစ်ခါတည်း update လုပ်ပြီး delete operation မဖွင့်ထားတာကြောင့် ဒီ lab မှာ assumption ကို ထိန်းနိုင်ပါတယ်။ `NoSuchElementException` ရရင် `index.add` နဲ့ `byId[...]` updates နှစ်ခုကို တစ်နေရာတည်းကနေ လုပ်ထားလား စစ်ပါ။ Multiple threads နဲ့ store ပြင်မယ်ဆို coordination လိုပါတယ်။ ဒီ lab ကို thread တစ်ခုတည်း run ပါ။

In-order traversal က node အားလုံး တစ်ကြိမ်စီ ဖတ်လို့ `O(n)` time ပါ။ Output list က `O(n)` space ယူပြီး recursive call stack က height အလိုက် `O(h)` ယူတယ်။ `insert` နဲ့ `visit` တို့က recursive ဖြစ်လို့ ရှည်လွန်းတဲ့ tree အတွက် call stack ပြည့်နိုင်တယ်။ Production app မှာ sort လုပ်ရမယ့် အကြိမ်ရေ၊ data အရွယ်အစားနဲ့ လွယ်ကူမှုကို ကြည့်ပြီး list sort၊ balanced tree collection သို့ database ordering ရွေးနိုင်ပါတယ်။

- [ ] Empty board မှာ sorted list အလွတ်နဲ့ `takeNextJob()` က `null` ရတယ်။
- [ ] Unknown ID ကို details မှာ `null` ရပြီး enqueue လက်မခံဘူး။
- [ ] Duplicate stop ရဲ့ မူလ record မပျောက်ဘူး။ Pending job duplicates မတိုးဘူး။
- [ ] `S-030` ကို နောက်မှ register လုပ်ရင် display မှာ `S-020` နဲ့ `S-040` ကြား ပေါ်တယ်။
- [ ] `S-040` ကို အရင် enqueue လုပ်ထားရင် display အောက်ဆုံးမှာ ရှိနေလည်း queue က အရင်ထုတ်တယ်။

**နားလည်မှုစစ်ဆေးချက်။** IDs အများစုက အစဉ်လိုက် ဝင်နေတယ်ဆို ဒီ BST ရဲ့ insert စရိတ် ဘယ်လို တိုးမလဲ။ **အဖြေ။** အကိုင်းတစ်ဖက်ပဲ ရှည်လာပြီး အောက်ဆုံးထိ ဆင်းရလို့ တစ်ကြိမ်အတွက် `O(n)` ဖြစ်နိုင်တယ်။ Map ထဲ အားလုံးသိမ်းပြီး display လိုချိန်မှ sorted list ထုတ်တာက တချို့ workload တွေမှာ ပိုရိုးရှင်းပါတယ်။

[NIST Binary Search Tree](https://xlinux.nist.gov/dads/HTML/binarySearchTree.html) · [Java TreeMap and logarithmic operations](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/TreeMap.html)
