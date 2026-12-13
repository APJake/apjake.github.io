---
title: "LC 3886: Sum of Sortable Integers"
---

LeetCode daily, 20 Oct 2026. Problem: [open on LeetCode](https://leetcode.com/problems/sum-of-sortable-integers/).

## 1. What "rotate" means

Rotating moves numbers around in a circle. The order around the circle stays the same.

- Rotate left: `[4,5,1,2]` becomes `[5,1,2,4]`
- Rotate right: `[4,5,1,2]` becomes `[2,4,5,1]`

Think of the block written on a ring. Rotating only picks where you **start reading**.

## 2. When can one block be sorted?

Go around the ring and count the **drops** (`a[i] > a[i+1]`, and the last one wraps back to the first).

| Block | Drops | Sortable? |
|-------|-------|-----------|
| `[4,5,1,2]` | 5>1 → **1** | ✅ becomes `[1,2,4,5]` |
| `[3,1,2]` | 3>1 → **1** | ✅ becomes `[1,2,3]` |
| `[2,1,3]` | 2>1, 3>2 (wrap) → **2** | ❌ |
| `[5,5,5]` | **0** | ✅ already sorted |

**Rule: at most 1 drop means the block can be sorted.**

Why: a sorted list has 0 drops in a line. On a ring, the only extra drop is the jump from the biggest number back to the smallest. So a sorted ring has at most 1 drop.

## 3. Between blocks

Numbers never leave their block. So after rotating, block `i` must end before block `i+1` starts:

**`max(block i) <= min(block i+1)`**

## 4. Full algorithm

For each `k` that divides `n`:
1. Cut `nums` into blocks of size `k`.
2. Each block needs at most 1 drop.
3. Each block's max must be `<=` the next block's min.
4. If all pass, add `k`.

Example: `nums = [2,1,4,3]`
- `k=1`: `[2][1][4][3]`, but 2 > 1 between blocks ❌
- `k=2`: `[2,1][4,3]` has 1 drop each, and max 2 <= min 3 ✅
- `k=4`: `[2,1,4,3]` has 2 drops (2>1, 4>3) ❌
- Answer = **2**

## 5. Cost

Each `k` takes O(n). A number up to 100,000 has at most 128 divisors. So the total is about 128 × 100,000, which is fast.

## Key takeaways

- "Rotate to sorted" = **at most 1 drop on the ring**. This trick shows up in other problems, like LC 1752 *Check if Array Is Sorted and Rotated*.
- When the input splits into groups that can't mix, check **inside each group** and **at the borders between groups** separately.
- "k divides n" is a hint that you can try every divisor, because there are few of them.

## Full solution (Kotlin)

```kotlin
// LC 3886. Sum of Sortable Integers (Hard)
// Idea:
//   - Try every k that divides n.
//   - One block can be rotated into sorted order if, going around it
//     like a ring, there is at most 1 "drop" (a[i] > a[i+1]).
//   - Rotation never moves numbers between blocks, so we also need
//     max(block i) <= min(block i+1).
//
// Time: O(d(n) * n), d(n) = number of divisors (at most 128 here). Space: O(1).

class Solution {
    fun sortableIntegers(nums: IntArray): Int {
        val n = nums.size
        var sum = 0
        for (k in 1..n) {
            if (n % k == 0 && isSortable(nums, k)) sum += k
        }
        return sum
    }

    private fun isSortable(nums: IntArray, k: Int): Boolean {
        var prevMax = Int.MIN_VALUE
        for (start in 0 until nums.size step k) {
            var drops = 0
            var mn = Int.MAX_VALUE
            var mx = Int.MIN_VALUE
            for (j in 0 until k) {
                val cur = nums[start + j]
                val next = nums[start + (j + 1) % k]   // wrap around the ring
                if (cur > next) drops++
                mn = minOf(mn, cur)
                mx = maxOf(mx, cur)
            }
            if (drops > 1) return false        // this block can't be sorted
            if (prevMax > mn) return false     // blocks are out of order
            prevMax = mx
        }
        return true
    }
}
```
