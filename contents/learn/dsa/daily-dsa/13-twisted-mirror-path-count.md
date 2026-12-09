---
title: "LC 3665: Twisted Mirror Path Count"
---

LeetCode daily, 31 Oct 2026. Medium. Problem: [open on LeetCode](https://leetcode.com/problems/twisted-mirror-path-count/).

## Hints (try before reading on)

1. Without mirrors, this is the classic **Unique Paths** (LC 62): `dp[i][j] = dp[i-1][j] + dp[i][j-1]`.
2. A mirror is a cell where the robot has **no choice**. Where it goes next depends on **which way it came in**.
3. So "cell" alone is not enough. Add the direction to the state: **(cell, came right / came down)**.

## 1. The key idea: cell + direction

Keep two tables:
- `right[i][j]` = ways to enter `(i, j)` moving **right**
- `down[i][j]` = ways to enter `(i, j)` moving **down**

Go row by row and **push** ways forward:

| Cell | What happens | Push to |
|------|--------------|---------|
| Empty | Robot stops, picks again. `total = right + down` | `total` → right cell (as `right`), `total` → cell below (as `down`) |
| Mirror, came right | Turned down | `right[i][j]` → cell below (as `down`) |
| Mirror, came down | Turned right | `down[i][j]` → right cell (as `right`) |

If the push goes outside the grid, just drop it. That path is invalid.

Chains of mirrors work for free: the next mirror cell is processed later and bounces again.

Start: `right[0][0] = 1`. Answer: `right[m-1][n-1] + down[m-1][n-1]`, mod 1e9+7.

## 2. Example

`grid = [[0,1,1],[1,1,0]]` → answer 1.

- (0,0): total 1 → right into (0,1), down into (1,0).
- (0,1) mirror, came right → down into (1,1).
- (1,0) mirror, came down → right into (1,1).
- (1,1) mirror: came right (1 way) → down = out of grid ❌. Came down (1 way) → right into (1,2) ✅.
- (1,2) = 1. ✅

## 3. Cost

Each cell is visited once. Time O(m·n), space O(m·n). Use `Long` before taking mod.

## Key takeaways

- **"The next move depends on how I got here" → put the direction in the state.** Same trick as yesterday (LC 3970: add the run length).
- **Push DP** (send my value forward) is often easier than pull DP when the move rules are odd.
- Row-by-row order is safe because every move goes right or down.
- Tested against a brute-force walk on 3000 random small grids.

## Full solution (Kotlin)

```kotlin
// LC 3665. Twisted Mirror Path Count (Medium)
// Idea:
//   - Grid DP, like "Unique Paths", but the state is (cell, direction you came in).
//     ways[i][j][0] = ways to enter (i, j) moving RIGHT
//     ways[i][j][1] = ways to enter (i, j) moving DOWN
//   - Empty cell: the robot stops here and may choose again.
//       total = right + down, push total to the right cell AND to the cell below.
//   - Mirror cell: no choice, it bounces.
//       came RIGHT -> goes DOWN  (push to cell below)
//       came DOWN  -> goes RIGHT (push to right cell)
//   - Every push goes right or down, so plain row-by-row order is safe.
//
// Time: O(m * n). Space: O(m * n).

class Solution {
    fun uniquePaths(grid: Array<IntArray>): Int {
        val MOD = 1_000_000_007L
        val m = grid.size
        val n = grid[0].size
        val right = Array(m) { LongArray(n) }   // entered moving right
        val down = Array(m) { LongArray(n) }    // entered moving down
        right[0][0] = 1                          // start: count it once

        for (i in 0 until m) {
            for (j in 0 until n) {
                val r = right[i][j]
                val d = down[i][j]
                if (r == 0L && d == 0L) continue

                if (grid[i][j] == 0) {
                    // free choice: go right or go down
                    val total = (r + d) % MOD
                    if (j + 1 < n) right[i][j + 1] = (right[i][j + 1] + total) % MOD
                    if (i + 1 < m) down[i + 1][j] = (down[i + 1][j] + total) % MOD
                } else {
                    // mirror: forced turn (out of grid = path dies)
                    if (i + 1 < m) down[i + 1][j] = (down[i + 1][j] + r) % MOD
                    if (j + 1 < n) right[i][j + 1] = (right[i][j + 1] + d) % MOD
                }
            }
        }
        return ((right[m - 1][n - 1] + down[m - 1][n - 1]) % MOD).toInt()
    }
}
```
