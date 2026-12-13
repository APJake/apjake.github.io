---
title: "LC 1899: Merge Triplets to Form Target Triplet"
---

NeetCode 150 (Greedy). Medium. Problem: [open on LeetCode](https://leetcode.com/problems/merge-triplets-to-form-target-triplet/).

## Hints (try before reading on)

1. A merge takes the **max** of each position. Values can only go up, never down.
2. If a triplet has any value **bigger** than the target at that spot, can you ever use it?
3. After skipping bad triplets, merging **all** the good ones is safe. Why?

## 1. The key idea: skip bad, collect good

- **Bad triplet:** any `t[i] > target[i]`. Using it pushes that spot too high forever. Skip it.
- **Good triplet:** every value `<= target`. Merging it never hurts, because max stays `<= target`.

So merge every good triplet. Then just check: does each of the 3 spots hit the target exactly?

Simple way: keep 3 flags. For each good triplet, if `t[i] == target[i]`, set flag `i` to true.
Answer = all 3 flags true.

## 2. Example

`triplets = [[2,5,3], [1,8,4], [1,7,5]]`, `target = [2,7,5]`

| Triplet | Good? | Hits |
|---------|-------|------|
| [2,5,3] | yes | spot 0 (2) |
| [1,8,4] | no, 8 > 7 | skip |
| [1,7,5] | yes | spot 1 (7), spot 2 (5) |

All 3 spots hit, so answer = **true** ✅

## 3. Cost

One pass. Time O(n), space O(1).

## Key takeaways

- **When an operation can only grow values (max, OR), anything above the target is poison.** Throw it out first.
- After filtering, taking "everything safe" is the greedy choice. No need to pick a subset.

## Full solution (Kotlin)

```kotlin
// LC 1899. Merge Triplets to Form Target Triplet (Medium)
// Idea:
//   - Merge = max per spot, so values only go up.
//   - Skip any triplet with a value above the target (it can never be fixed).
//   - From the good ones, mark which spots hit the target exactly.
//   - Answer = all 3 spots hit.
//
// Time: O(n). Space: O(1).

class Solution {
    fun mergeTriplets(triplets: Array<IntArray>, target: IntArray): Boolean {
        val hit = BooleanArray(3)
        for (t in triplets) {
            if (t[0] > target[0] || t[1] > target[1] || t[2] > target[2]) continue
            for (i in 0..2) {
                if (t[i] == target[i]) hit[i] = true
            }
        }
        return hit[0] && hit[1] && hit[2]
    }
}
```
