---
title: "LC 3505: Minimum Operations to Make Elements Within K Subarrays Equal"
---

LeetCode daily, 4 Nov 2026. Hard. Problem: [open on LeetCode](https://leetcode.com/problems/minimum-operations-to-make-elements-within-k-subarrays-equal/).

## The big idea

Split the problem into **two easy parts**:

1. **Cost of one window.** For every window of size `x`, find the cost to make it all equal.
2. **Pick k windows.** Choose `k` windows that don't overlap, with the smallest total cost. This is DP.

## Part 1: cost of one window = move everything to the median

To make numbers equal with `+1` / `-1` steps, the best target is the **median** (the middle number when sorted).

Why: if you move the target up by 1, every number below gets 1 more step, and every number above gets 1 less. At the median, "below" and "above" are balanced. So you can't do better.

Example: `[5, -2, 1]` → sorted `[-2, 1, 5]` → median `1`.
Cost = `|−2−1| + |1−1| + |5−1| = 3 + 0 + 4 = 7`.

### Doing it fast: sliding median with two halves

Sorting each window is too slow (`n` windows × `x log x`). Instead, keep the window in **two halves**:

- `low` = the smaller half. Its **max** is the median.
- `high` = the bigger half.
- Keep sizes equal, or `low` has one extra.

Also keep the **sum** of each half. Then:

```
cost = (median * low.size - low.sum)     // small numbers go UP
     + (high.sum - median * high.size)   // big numbers go DOWN
```

When the window slides: add the new number, remove the old one, rebalance. Each step is `O(log x)`.

In Kotlin, each half is a `TreeMap<value, count>` (a multiset), because numbers can repeat.

## Part 2: pick k windows (DP)

`dp[j][i]` = best cost to place `j` windows using only the first `i` numbers.

At position `i`, two choices for the last number `nums[i-1]`:

- **Skip it:** `dp[j][i-1]`
- **End a window here:** the window is `nums[i-x .. i-1]`, so `dp[j-1][i-x] + cost[i-x]`

```
dp[j][i] = min(dp[j][i-1], dp[j-1][i-x] + cost[i-x])
```

Start: `dp[0][i] = 0` (no windows = no cost). Answer: `dp[k][n]`.

This is the same "take it or skip it" shape as House Robber, just with blocks of size `x`.

## Walk through Example 1

`nums = [5,-2,1,3,7,3,6,4,-1]`, `x = 3`, `k = 2`

| Start | Window | Median | Cost |
|---|---|---|---|
| 0 | 5,-2,1 | 1 | 7 |
| 1 | -2,1,3 | 1 | **5** |
| 2 | 1,3,7 | 3 | 6 |
| 3 | 3,7,3 | 3 | 4 |
| 4 | 7,3,6 | 6 | 4 |
| 5 | 3,6,4 | 4 | **3** |
| 6 | 6,4,-1 | 4 | 7 |

Two windows can't overlap, so their starts must be at least 3 apart.
Best pair: start 1 (cost 5) + start 5 (cost 3) = **8**. ✅

## Cost

- Part 1: `O(n log x)`
- Part 2: `O(n * k)`, and `k <= 15`, so this is small.

Use `Long`. Values go up to 10^6 and windows up to 10^5 long, so sums pass the `Int` limit.

## Key takeaways

- **"Make all equal with +1/-1"** → the target is the **median**. (Same idea as LC 462 *Minimum Moves to Equal Array Elements II*.)
- **Sliding median** → two halves (two heaps or two TreeMaps). Keep their sums to get the cost in `O(1)`. (Practice: LC 480 *Sliding Window Median*.)
- **"Pick k non-overlapping blocks"** → DP with "skip or take a block". Small `k` (≤ 15) is the hint.
- Hard problems are often **two medium problems glued together**. Split them first.

## Full solution (Kotlin)

```kotlin
// LC 3505: Minimum Operations to Make Elements Within K Subarrays Equal
// Step 1: cost[i] = cost to make window nums[i..i+x-1] all equal
//         (move every number to the window's MEDIAN). Sliding median with 2 TreeMaps.
// Step 2: DP. dp[j][i] = min cost to pick j windows inside the first i numbers.
// Time O(n log x + n * k). Space O(n * k).
import java.util.TreeMap

class Solution {
    // A "multiset": number -> how many times it appears
    private class Bag {
        val map = TreeMap<Int, Int>()
        var size = 0
        var sum = 0L
        fun add(v: Int) { map[v] = (map[v] ?: 0) + 1; size++; sum += v }
        fun remove(v: Int) {
            val c = map[v]!!
            if (c == 1) map.remove(v) else map[v] = c - 1
            size--; sum -= v
        }
        fun max() = map.lastKey()
        fun min() = map.firstKey()
    }

    fun minOperations(nums: IntArray, x: Int, k: Int): Long {
        val n = nums.size
        val low = Bag()   // smaller half. Its max is the median.
        val high = Bag()  // bigger half

        // keep low.size == high.size or high.size + 1
        fun balance() {
            while (low.size > high.size + 1) { val v = low.max(); low.remove(v); high.add(v) }
            while (low.size < high.size) { val v = high.min(); high.remove(v); low.add(v) }
        }
        fun add(v: Int) {
            if (low.size == 0 || v <= low.max()) low.add(v) else high.add(v)
            balance()
        }
        fun remove(v: Int) {
            if (v <= low.max()) low.remove(v) else high.remove(v)
            balance()
        }

        // cost[i] for the window that STARTS at i
        val cost = LongArray(n - x + 1)
        for (i in 0 until n) {
            add(nums[i])
            if (i >= x) remove(nums[i - x])
            if (i >= x - 1) {
                val med = low.max().toLong()
                // numbers below median go UP to it, numbers above go DOWN to it
                cost[i - x + 1] = (med * low.size - low.sum) + (high.sum - med * high.size)
            }
        }

        // dp[j][i]: best cost for j windows using only nums[0 until i]
        val INF = Long.MAX_VALUE / 2
        val dp = Array(k + 1) { LongArray(n + 1) { INF } }
        for (i in 0..n) dp[0][i] = 0L
        for (j in 1..k) {
            for (i in j * x..n) {
                // skip nums[i-1], or end a window right at i-1
                dp[j][i] = minOf(dp[j][i - 1], dp[j - 1][i - x] + cost[i - x])
            }
        }
        return dp[k][n]
    }
}
```
