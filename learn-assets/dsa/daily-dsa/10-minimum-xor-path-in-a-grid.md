---
title: "LC 3882: Minimum XOR Path in a Grid"
---

LeetCode daily, 28 Oct 2026. Medium. Problem: [open on LeetCode](https://leetcode.com/problems/minimum-xor-path-in-a-grid/).

## The trap

Normal "min path sum" DP keeps **one best number** per cell. That fails here.

Why: XOR is not like `+`. A big value now can become small later.
Example: path A has XOR `1`, path B has XOR `6`. Next cell is `6`.
- A: `1 ^ 6 = 7`
- B: `6 ^ 6 = 0` ← the "worse" path wins!

So you can't throw away the "worse" value early.

## Hints

1. Look at the limits: every value is `<= 1023`. So any XOR is also in `0..1023`. Only **1024** possible results.
2. The grid is small: `m * n <= 1000`.
3. Instead of one best number, keep **every XOR value you can reach** at each cell.

## First try: plain DFS → TLE

DFS over every path is correct, but the number of paths explodes.
A 30×33 grid has about **10^17** paths.

## The fix: remember (row, col, xor)

Two different paths can reach the **same cell with the same XOR**. From there, the future is identical. So explore it only once.

`seen[r][c][x] = true` the first time. Skip it after that.

States: `m * n * 1024 <= ~1 million`. Fast.

## Key takeaways

- If a DFS gets TLE, ask: **what fully describes my state?** Here it is `(r, c, xor)`. Memo on that.
- Small value range (`<= 1023`) is a hint: the value itself can be part of the state.
- Greedy "keep one best per cell" fails for XOR, because XOR can cancel bits later.

## Full solution (Kotlin)

```kotlin
// LC 3882: Minimum XOR Path in a Grid
// DFS + a "seen" table, so each (row, col, xor) state is visited once.
// States: m * n * 1024 <= ~1M. Time O(m * n * 1024).
class Solution {
    private var rows = 0
    private var cols = 0
    private var best = Int.MAX_VALUE
    private lateinit var seen: Array<Array<BooleanArray>>

    private fun dfs(grid: Array<IntArray>, r: Int, c: Int, result: Int) {
        if (r >= rows || c >= cols) return
        if (seen[r][c][result]) return   // same cell, same XOR: already done
        seen[r][c][result] = true

        if (r == rows - 1 && c == cols - 1) {
            best = minOf(best, result)
            return
        }
        if (r + 1 < rows) dfs(grid, r + 1, c, result xor grid[r + 1][c])
        if (c + 1 < cols) dfs(grid, r, c + 1, result xor grid[r][c + 1])
    }

    fun minCost(grid: Array<IntArray>): Int {
        rows = grid.size
        cols = grid[0].size
        seen = Array(rows) { Array(cols) { BooleanArray(1024) } }
        dfs(grid, 0, 0, grid[0][0])
        return best
    }
}
```
