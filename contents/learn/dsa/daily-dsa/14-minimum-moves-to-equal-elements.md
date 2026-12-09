---
title: "LC 453: Minimum Moves to Equal Array Elements"
---

LeetCode daily, 1 Nov 2026. Medium. Problem: [open on LeetCode](https://leetcode.com/problems/minimum-moves-to-equal-array-elements/).

## Hints (try before reading on)

1. Adding 1 to `n - 1` elements feels hard to track. Look at it another way.
2. Only the **gaps** between numbers matter. What does one move do to the gaps?
3. Adding 1 to everyone except one is the same as **taking 1 away from that one**.

## 1. The key idea: flip the move

"Add 1 to all but one" changes the differences exactly like "subtract 1 from one element".
So the question becomes: **how many single -1 steps make all numbers equal?**

Lowering is the only step, so everyone must go down to the **minimum**.
Each element needs `nums[i] - min` steps.

**Answer = sum(nums) - min × n**

## 2. Example

`nums = [1, 2, 3]`, min = 1.

| Element | Steps down to 1 |
|---------|-----------------|
| 1 | 0 |
| 2 | 1 |
| 3 | 2 |
| **Total** | **3** ✅ |

Check: sum = 6, min × n = 3, 6 - 3 = 3.

## 3. Cost

One pass. Time O(n), space O(1).
Use `Long` for the sum: values up to 1e9 and n up to 1e5 overflow `Int`.

## Key takeaways

- **When a move touches "everything but one", flip it to "only that one, the other way".** Relative gaps are what matter.
- Follow-up: LC 462 (Moves to Equal Array Elements II) allows +1 or -1 on one element. There the target is the **median**, not the min.
- Don't simulate. Look for a math formula when the answer only depends on gaps.

## Full solution (Kotlin)

```kotlin
// LC 453. Minimum Moves to Equal Array Elements (Medium)
// Idea:
//   - "Add 1 to n-1 elements" = "subtract 1 from one element" (same gaps).
//   - So bring every element down to the min.
//   - Answer = sum(nums) - min * n.
//
// Time: O(n). Space: O(1).

class Solution {
    fun minMoves(nums: IntArray): Int {
        var sum = 0L
        var min = Int.MAX_VALUE
        for (x in nums) {
            sum += x
            if (x < min) min = x
        }
        return (sum - min.toLong() * nums.size).toInt()
    }
}
```
