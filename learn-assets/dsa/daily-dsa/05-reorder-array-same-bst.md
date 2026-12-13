---
title: "LC 1569: Number of Ways to Reorder Array to Get Same BST"
---

The full walk-through for the problem from the previous chapter. Try it yourself first.

Problem: [open on LeetCode](https://leetcode.com/problems/number-of-ways-to-reorder-array-to-get-same-bst/). Hard.

## 1. What the problem asks

You insert the numbers of `nums` one by one into an empty BST. That gives one tree.

Question: how many **other** orders of the same numbers build the **exact same tree**?

`n` can be 1000, and there are up to 1000! orders. We can't try them all. We need to **count** them with math.

## 2. Look at the root first

The first number you insert becomes the root. Forever.

So in every valid order, `nums[0]` must still be **first**. If anything else goes first, it becomes the root, and the tree is different.

Example: `nums = [3, 4, 5, 1, 2]`. Every valid order starts with `3`.

## 3. Split the rest into two groups

After the root, every number goes left or right:

- **small** = numbers `< root` go to the left subtree
- **big** = numbers `> root` go to the right subtree

For `[3, 4, 5, 1, 2]`:

```
small = [1, 2]    (in the order they appear)
big   = [4, 5]

        3
       / \
      1   4
       \   \
        2   5
```

## 4. Which order matters, and which doesn't

**Inside one group, order matters.** In `small`, `1` comes before `2`, so `1` is the parent of `2`. If you swap them, `2` becomes the parent. Different tree.

**Between groups, order does NOT matter.** A small number and a big number go to different sides. They never compare with each other, only with the root. So `1` before `4`, or `4` before `1`, gives the same tree.

So a valid order is:

> root first, then any mix of `small` and `big`, as long as each group keeps its own order **and** each group's order is itself valid for its subtree.

## 5. Count the ways to mix

How many ways can you mix `[1, 2]` with `[4, 5]`, keeping each group's order?

After the root there are 4 slots. Pick which 2 slots get small numbers. The rest get big numbers. Inside each group the order is fixed, so the picking is all that matters.

```
_ _ _ _   choose 2 slots for small:  C(4, 2) = 6

S S B B   ->  1 2 4 5
S B S B   ->  1 4 2 5
S B B S   ->  1 4 5 2
B S S B   ->  4 1 2 5
B S B S   ->  4 1 5 2
B B S S   ->  4 5 1 2
```

General rule: mixing `a` items with `b` items = **C(a + b, a)**.

## 6. Go deeper: recursion

Wait. The `small` group is not just "fixed order". It builds the left subtree, and that subtree **also** has many valid orders. Same for `big`.

So it's the same question again, on a smaller list. That is the recursion.

Three independent choices at each node:

1. How to mix the two groups: `C(a + b, a)`
2. Which valid order for the left group: `ways(small)`
3. Which valid order for the right group: `ways(big)`

Independent choices **multiply**:

```
ways(list) = C(small.size + big.size, small.size) * ways(small) * ways(big)
```

Base case: a list with 0, 1 or 2 items has only **1** valid order. (With 2 items, the first is the parent, the second is its child. You can't swap them.)

## 7. Worked example 1: `[3, 4, 5, 1, 2]`

```
ways([3,4,5,1,2])
  root 3, small [1,2], big [4,5]
  = C(4, 2) * ways([1,2]) * ways([4,5])
  = 6 * 1 * 1
  = 6
```

`6` includes the original order. The question wants **other** orders, so answer = `6 - 1 = 5`. Matches example 2.

## 8. Worked example 2: a full tree

`nums = [4, 2, 6, 1, 3, 5, 7]`

```
          4
        /   \
       2     6
      / \   / \
     1   3 5   7
```

```
ways([4,2,6,1,3,5,7])
  root 4, small [2,1,3], big [6,5,7]
  = C(6, 3) * ways([2,1,3]) * ways([6,5,7])

ways([2,1,3])
  root 2, small [1], big [3]
  = C(2, 1) * 1 * 1 = 2        // [2,1,3] and [2,3,1]

ways([6,5,7]) = 2              // same shape

total = 20 * 2 * 2 = 80
answer = 80 - 1 = 79
```

I checked 79 by brute force over all 5040 orders.

## 9. Why `[1, 2, 3]` gives 0

```
ways([1,2,3])
  root 1, small [], big [2,3]
  = C(2, 0) * ways([]) * ways([2,3])
  = 1 * 1 * 1 = 1
answer = 1 - 1 = 0
```

A straight line tree has only one order. Nothing can move.

## 10. Computing C(n, k) mod 1e9+7

C(n, k) is huge (C(1000, 500) has about 300 digits). We need it mod `1_000_000_007`.

Since n ≤ 1000, build **Pascal's triangle** once:

```
C[i][0] = 1
C[i][j] = (C[i-1][j-1] + C[i-1][j]) % MOD
```

Only additions, so `%` is safe. 1000 × 1000 = 1 million cells. Fast.

## 11. Code walkthrough (Kotlin)

```kotlin
private fun ways(list: List<Int>): Long {
    if (list.size <= 2) return 1               // base case
    val root = list[0]
    val small = list.filter { it < root }      // filter keeps the order
    val big = list.filter { it > root }
    val mix = c[small.size + big.size][small.size]
    return mix * ways(small) % MOD * ways(big) % MOD
}

// in numOfWays:
return ((ways(nums.toList()) - 1 + MOD) % MOD).toInt()
```

Three details to notice:

- `filter` keeps the original order. That's exactly the "order inside a group" we need.
- `% MOD` after **every** multiply. Two numbers below 1e9 multiply to below 1e18, which fits in `Long`. Three would not.
- `- 1 + MOD`: if `ways` came out as `0` after mod, then `0 - 1` is negative. Adding `MOD` first keeps it positive.

## 12. Complexity

- Pascal table: **O(n²)** time and memory.
- Recursion: each level filters lists. The total work is the sum of subtree sizes, which is **O(n²)** in the worst case (a straight-line tree) and about O(n log n) for a balanced one.
- Recursion depth can be 1000 (straight line). That's fine on LeetCode.

## 13. Common mistakes

| Mistake | What happens |
|---|---|
| Forgetting `- 1` | Off by one on every test |
| Multiplying three numbers before `%` | `Long` overflow, wrong answer |
| Computing C(n, k) with factorials and `/` | Division doesn't work with `%` |
| Base case only `size == 0` | Still works, just slower. `size <= 2` is a shortcut |

## 14. The pattern to remember

> When two groups never affect each other, you can **mix them freely**. The count of mixes is **C(a + b, a)**. Multiply by the ways inside each group.

You'll see this again in problems like counting topological orders of a tree, or "ways to build rooms" (LC 1916, Hard).

## 15. Retry plan

1. Close this file.
2. Write `ways(list)` from memory: root, split, mix, multiply.
3. Add Pascal's triangle.
4. Don't forget `- 1`.
5. Test on `[4, 2, 6, 1, 3, 5, 7]`. You should get 79.

## Full solution (Kotlin)

```kotlin
// LC 1569. Number of Ways to Reorder Array to Get Same BST (Hard)
// Idea:
//   - nums[0] is the root. It can never move.
//   - The rest split into "small" (< root) and "big" (> root).
//   - Order inside each side must stay. Order between sides is free.
//   - ways(list) = C(small + big, small) * ways(small) * ways(big)
//   - The answer counts OTHER orders, so subtract 1 (the original).
//
// Time: O(n^2) (Pascal table + splitting lists). Space: O(n^2).

class Solution {
    private val MOD = 1_000_000_007L
    private lateinit var c: Array<LongArray>   // c[n][k] = C(n, k) % MOD

    fun numOfWays(nums: IntArray): Int {
        val n = nums.size
        c = Array(n + 1) { LongArray(n + 1) }
        for (i in 0..n) {
            c[i][0] = 1
            for (j in 1..i) c[i][j] = (c[i - 1][j - 1] + c[i - 1][j]) % MOD
        }
        // -1 removes the original order. +MOD keeps it non-negative.
        return ((ways(nums.toList()) - 1 + MOD) % MOD).toInt()
    }

    private fun ways(list: List<Int>): Long {
        if (list.size <= 2) return 1               // only one valid order
        val root = list[0]
        val small = list.filter { it < root }      // keeps their order
        val big = list.filter { it > root }
        val mix = c[small.size + big.size][small.size]
        return mix * ways(small) % MOD * ways(big) % MOD
    }
}

// Examples:
//   [2,1,3]     -> 1
//   [3,4,5,1,2] -> 5
//   [1,2,3]     -> 0
```
