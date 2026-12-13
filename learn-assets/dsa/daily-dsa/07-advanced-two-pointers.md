---
title: "Advanced Two Pointers"
---

You already know the basic idea: one pointer on each end, move them closer. Hard problems use the same idea. The skill is knowing **why a move is safe**, and **what you get from each move**.

## 1. The one question to ask

Brute force checks every pair: O(n²). Two pointers is fast because each move **throws away many pairs at once**.

> [!IMPORTANT]
> **Before you move a pointer, ask:** "Can any answer still use this item?" If no, move past it. That's the whole trick.

If you can explain **why** the item is useless, your solution is correct. If you can't, two pointers may be the wrong tool.

## 2. Pattern A: move the weaker side

Example: **Container With Most Water** (LC 11). Area = `min(h[l], h[r]) × (r − l)`.

Say `h[l] < h[r]`. Pair `l` with any closer `r`:

- The width gets smaller.
- The height can't go above `h[l]`.

So `l` can never do better than right now. Record the area, then `l++`.

> [!IMPORTANT]
> **The smaller side is the limit.** It has already given its best answer. Drop it.

You will use this exact idea in the practice problem.

## 3. Pattern B: count many pairs in one step

Question: in a **sorted** array, how many pairs have sum < target?

If `a[l] + a[r] < target`, then `a[l]` plus **anything between l and r** is also small enough. That's `r − l` pairs at once.

Sorted `[1, 2, 3, 5, 8]`, target = 7:

```
 1   2   3   5   8
 l           r
```

`1 + 5 = 6 < 7`, so (1,2), (1,3), (1,5) all work. Add `r − l = 3`, then `l++`.

```kotlin
var count = 0L
var l = 0; var r = a.size - 1
while (l < r) {
    if (a[l] + a[r] < target) { count += r - l; l++ }  // all of l's pairs counted
    else r--                                            // a[r] too big for everyone left
}
```

Answer: 4. Time **O(n)** after sorting. Many Hard problems say "count", not "find". This is how you count fast.

## 4. Pattern C: fix one, then two pointers

For 3 numbers (3Sum), loop over `i`. Then solve 2Sum on the rest with two pointers. O(n²) instead of O(n³).

The hard part is **duplicates**. Skip the same value in two places:

```kotlin
nums.sort()
for (i in nums.indices) {
    if (i > 0 && nums[i] == nums[i - 1]) continue   // skip 1: same first number
    var l = i + 1; var r = nums.size - 1
    while (l < r) {
        val s = nums[i] + nums[l] + nums[r]
        when {
            s < 0 -> l++
            s > 0 -> r--
            else -> {
                res.add(listOf(nums[i], nums[l], nums[r]))
                l++; r--
                while (l < r && nums[l] == nums[l - 1]) l++  // skip 2: same second number
            }
        }
    }
}
```

For 4Sum, add one more outer loop. Use `Long` for the sum, or it can overflow.

## 5. Pattern D: read and write pointers

Both pointers go the same way. `i` reads every item. `w` marks where the next "kept" item goes. This edits the array in place with O(1) space.

Example: **Remove Duplicates II** (LC 80), keep each number at most twice:

```kotlin
var w = 0
for (x in nums) {
    if (w < 2 || x != nums[w - 2]) nums[w++] = x   // compare with 2 kept spots back
}
return w
```

Change `2` to `k` and it keeps each number at most k times.

## 6. Which pattern? Quick guide

| You see… | Try |
| --- | --- |
| Best pair from two ends, the smaller one limits | A: move the weaker side |
| "How many pairs…" + you can sort | B: add `r − l` |
| 3 or 4 numbers, no repeats in output | C: fix one, skip duplicates |
| "In place", "O(1) extra space" | D: read / write pointers |

## 7. Practice problem

**[Trapping Rain Water](https://leetcode.com/problems/trapping-rain-water/)** (LC 42, Hard). Pattern A.

Bars have heights `height[i]`. Rain falls. How much water stays between the bars?

**Your challenge:** solve it in O(n) time and O(1) space. Don't read the hints until you've tried for 20 minutes.

1. Look at one bar only. Water on top of it = `min(tallest on its left, tallest on its right) − height[i]`. If that is negative, it's 0.
2. You don't need both maxes exactly. You only need the **smaller** one. Keep `leftMax` and `rightMax` as you move the two pointers in.
3. **Big hint:** if `leftMax < rightMax`, the bar at `l` is limited by `leftMax`. The right side is at least `rightMax`, which is taller. So water at `l` = `leftMax − height[l]`, for sure. Add it, then `l++`. Otherwise do the same on the right. This is Pattern A again.

## 8. Level up after

- [Count Pairs Whose Sum is Less than Target](https://leetcode.com/problems/count-pairs-whose-sum-is-less-than-target/) (LC 2824, Easy). Warm up for Pattern B.
- [Number of Subsequences That Satisfy the Given Sum Condition](https://leetcode.com/problems/number-of-subsequences-that-satisfy-the-given-sum-condition/) (LC 1498, Medium). Pattern B, but each step adds `2^(r − l)`, not `r − l`.
- [4Sum](https://leetcode.com/problems/4sum/) (LC 18, Medium). Pattern C with two outer loops. Watch for overflow.

> [!TIP]
> Remember: before every move, ask "can any answer still use this item?" The smaller side is the limit. Sorted + "count" means add many pairs at once.
