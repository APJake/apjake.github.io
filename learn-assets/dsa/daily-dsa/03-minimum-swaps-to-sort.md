---
title: "Minimum Swaps to Sort"
---

How few swaps do you need to sort an array? There is a neat trick. Find the cycles.

## 1. The idea

Every number has a "home": the spot it should be in when the array is sorted.

Follow the arrows: "this number lives here, but its home is there." The arrows always make **loops**. We call them **cycles**.

A cycle with **k** numbers needs **k − 1** swaps to fix. Each swap puts one number home, and the last swap puts two home.

> [!IMPORTANT]
> **Min swaps = n − (number of cycles).** A number already home counts as a cycle of size 1.

## 2. How to spot it

- "Minimum number of swaps to sort" or "to make it ordered."
- You can swap **any two** items, not only neighbors.
- Items are **distinct**, so each one has exactly one home.

Careful: the kind of swap changes the answer.

| Swap allowed | Answer is |
| --- | --- |
| Any two positions | n − cycles (this lesson) |
| Only neighbors | Number of inversions (pairs out of order) |

## 3. A picture

Array `[4, 3, 1, 2]`. Sorted it is `[1, 2, 3, 4]`, so the home of value v is index v − 1.

```
index 0 → 3 → 1 → 2 → back to 0    (one cycle, size 4)
```

Read it as: index 0 holds 4, whose home is index 3. Index 3 holds 2, whose home is index 1. And so on.

So the answer is 4 − 1 = **3 swaps**. Check it by sending the number at index 0 home again and again:

| Step | Array | What happens |
| --- | --- | --- |
| Start | `[4, 3, 1, 2]` | 4 belongs at index 3. Swap index 0 and 3. |
| Swap 1 | `[2, 3, 1, 4]` | 4 is home. 2 belongs at index 1. Swap index 0 and 1. |
| Swap 2 | `[3, 2, 1, 4]` | 3 belongs at index 2. Swap index 0 and 2. |
| Swap 3 | `[1, 2, 3, 4]` | Sorted. The last swap put two numbers home. |

Another one: `[2, 1, 4, 3]` has two cycles of size 2. Answer: 4 − 2 = **2 swaps**.

## 4. Kotlin template

You don't really swap anything. You only count cycles.

```kotlin
fun minSwapsToSort(nums: IntArray): Int {
    val n = nums.size
    // order[i] = index (in nums) of the item that belongs at position i.
    // Change only this sort rule for other problems.
    val order = (0 until n).sortedBy { nums[it] }

    val seen = BooleanArray(n)
    var swaps = 0
    for (i in 0 until n) {
        if (seen[i]) continue
        var j = i
        var size = 0
        while (!seen[j]) {      // walk around one cycle
            seen[j] = true
            j = order[j]
            size++
        }
        swaps += size - 1       // a cycle of size k needs k - 1 swaps
    }
    return swaps
}
```

Time: **O(n log n)** for the sort. The cycle walk is O(n), because each index is visited once.

## 5. Practice problem

**[Minimum Swaps to Sort by Digit Sum](https://leetcode.com/problems/minimum-swaps-to-sort-by-digit-sum/)** (LC 3551, Medium).

Sort the numbers by their digit sum. If two have the same digit sum, the smaller number goes first. Return the minimum swaps.

Try it for 20 minutes first. Read a hint only when you are stuck.

1. Forget the swaps for a moment. Can you write down the final sorted array? It's just a sort with a special rule.
2. Once you know the final order, this is exactly the template above. Only the sort rule changes.
3. Use two keys: digit sum first, then the value. For `digitSum`, add `x % 10`, then do `x /= 10`, until x is 0.

   ```kotlin
   val order = (0 until n).sortedWith(
       compareBy({ digitSum(nums[it]) }, { nums[it] })
   )
   ```

**More practice:** [Minimum Number of Operations to Sort a Binary Tree by Level](https://leetcode.com/problems/minimum-number-of-operations-to-sort-a-binary-tree-by-level/) (LC 2471). It's BFS plus this exact template on each level.

> [!TIP]
> Remember: arrows from "where it is" to "where it should be" make cycles. Answer = n − cycles.
