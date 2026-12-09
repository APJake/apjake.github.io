---
title: "LC 2916: Subarrays Distinct Element Sum of Squares II"
---

Fix the right end, track every left end, and use a lazy segment tree.

Problem: [open on LeetCode](https://leetcode.com/problems/subarrays-distinct-element-sum-of-squares-ii/). Hard.

## 1. What the problem asks

For **every** subarray, count how many **different** numbers it has. Square that count. Add all squares together. Return the answer mod `1e9 + 7`.

`n` can be 100,000, so checking every subarray (O(n²)) is too slow. We need about O(n log n).

## 2. The big idea

Move the **right end** `r` from left to right, one step at a time.

For each start `l` (where `l ≤ r`), keep:

- `d[l]` = number of different values in `nums[l..r]`

Keep one running number:

- `cur` = `d[0]² + d[1]² + ... + d[r]²` = the answer for all subarrays that **end at `r`**

At each step, add `cur` to the final answer.

So the only question is: **when we add `nums[r]`, how does `cur` change?**

## 3. Which `d[l]` change?

Let `p` = the last index before `r` where the value `nums[r]` appeared (`-1` if never).

- If `l ≤ p`: the subarray already had this value. `d[l]` stays the same.
- If `p < l ≤ r`: the value is new for this subarray. `d[l]` goes up by 1.

So we add 1 to every `d[l]` in the range `[p+1, r]`.

## 4. How much does `cur` grow?

When a number `x` becomes `x + 1`, its square grows by:

```
(x + 1)² - x² = 2x + 1
```

Do this for every `l` in `[p+1, r]` and add them up:

```
growth = 2 * (sum of d[l] for l in p+1..r) + (r - p)
```

`(r - p)` is just how many `l` are in the range (one "+1" each).

So we need two things fast:

1. **Range sum** of `d` on `[p+1, r]`
2. **Range add +1** to `d` on `[p+1, r]`

That is exactly a **segment tree with lazy propagation**. Both steps are O(log n).

Order matters: **first** read the sum (old values), **then** add 1.

## 5. Small example: `nums = [1, 2, 1]`

Expected answer: `[1]=1, [2]=1, [1]=1, [1,2]=4, [2,1]=4, [1,2,1]=4` → **15**.

| r | nums[r] | p | range | sum of d in range (before) | growth = 2·sum + (r−p) | cur | d after | answer |
|---|---------|---|-------|----------------------------|------------------------|-----|---------|--------|
| 0 | 1 | -1 | [0,0] | 0 | 2·0 + 1 = 1 | 1 | [1] | 1 |
| 1 | 2 | -1 | [0,1] | 1 + 0 = 1 | 2·1 + 2 = 4 | 5 | [2, 1] | 6 |
| 2 | 1 | 0 | [1,2] | 1 + 0 = 1 | 2·1 + 2 = 4 | 9 | [2, 2, 1] | **15** |

Check `r = 2`: `cur` should be `2² + 2² + 1² = 9`. Correct.

Notice at `r = 2`: `d[0]` did **not** grow, because `[1,2,1]` already had a `1`.

## 6. Kotlin code

```kotlin
class Solution {
    private val MOD = 1_000_000_007L
    private lateinit var sum: LongArray   // sum of d[l] inside this node
    private lateinit var lazy: LongArray  // "+v" waiting to go to children

    fun sumCounts(nums: IntArray): Int {
        val n = nums.size
        sum = LongArray(4 * n)
        lazy = LongArray(4 * n)
        val last = HashMap<Int, Int>()
        var cur = 0L  // sum of d[l]^2 for all l <= r
        var ans = 0L

        for (r in 0 until n) {
            val p = last[nums[r]] ?: -1
            val s = query(1, 0, n - 1, p + 1, r) % MOD  // old values first
            cur = (cur + 2 * s + (r - p)) % MOD
            update(1, 0, n - 1, p + 1, r)               // then add +1
            ans = (ans + cur) % MOD
            last[nums[r]] = r
        }
        return ans.toInt()
    }

    private fun apply(node: Int, l: Int, r: Int, v: Long) {
        sum[node] += v * (r - l + 1)
        lazy[node] += v
    }

    private fun push(node: Int, l: Int, r: Int) {
        if (lazy[node] != 0L) {
            val m = (l + r) / 2
            apply(2 * node, l, m, lazy[node])
            apply(2 * node + 1, m + 1, r, lazy[node])
            lazy[node] = 0L
        }
    }

    private fun update(node: Int, l: Int, r: Int, ql: Int, qr: Int) {
        if (qr < l || r < ql) return
        if (ql <= l && r <= qr) { apply(node, l, r, 1L); return }
        push(node, l, r)
        val m = (l + r) / 2
        update(2 * node, l, m, ql, qr)
        update(2 * node + 1, m + 1, r, ql, qr)
        sum[node] = sum[2 * node] + sum[2 * node + 1]
    }

    private fun query(node: Int, l: Int, r: Int, ql: Int, qr: Int): Long {
        if (qr < l || r < ql) return 0L
        if (ql <= l && r <= qr) return sum[node]
        push(node, l, r)
        val m = (l + r) / 2
        return query(2 * node, l, m, ql, qr) + query(2 * node + 1, m + 1, r, ql, qr)
    }
}
```

Note: tree sums fit in `Long` without mod (max about 100,000 × 100,000 = 10¹⁰).

Time: **O(n log n)**. Space: **O(n)**.

## 7. Remember this pattern

- "Sum over all subarrays" → fix the right end, keep a value for every left end.
- "Distinct count" → use the **last position** of each value. Only lefts after it change.
- "Square grows by +1" → `(x+1)² − x² = 2x + 1`. So you only need the **sum** of `x`, not the squares.
- "Add to a range + sum a range" → **lazy segment tree**.

Easier warm-up: LC 2913 (Part I, `n ≤ 100`) can be solved with two loops and a set.
