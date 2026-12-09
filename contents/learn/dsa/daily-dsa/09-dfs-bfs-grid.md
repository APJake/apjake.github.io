---
title: "DFS and BFS on a Grid"
---

The practice problem is **Count Islands With Total Value Divisible by K** (LC 3619). It uses **DFS** (Depth-First Search). BFS (Breadth-First Search) works too. Both are ways to visit every cell that is connected to a start cell. Learn DFS first.

## 1. What is an island?

Read the grid like a map. A number `> 0` is **land**. `0` is **water**.

An island is land cells that touch **up, down, left, or right**. Diagonal does not count.

```
 ✗  ↑  ✗
 ← you →
 ✗  ↓  ✗
```

Here is Example 1 from the problem, with `k = 5`:

```
0 2 1 0 0
0 5 0 0 5
0 0 1 0 0
0 1 4 7 0
0 2 0 0 8
```

| Island | Sum | Divisible by 5? |
| --- | --- | --- |
| Top left: 2, 1, 5 | 8 | No |
| Top right: 5 | 5 | Yes |
| Middle: 1, 1, 4, 7, 2 | 15 | Yes |
| Bottom right: 8 | 8 | No |

**Answer = 2.**

## 2. The idea: flood fill

Think of pouring paint on one land cell. The paint spreads to every land cell it touches, then to their neighbors, and so on. It stops at water.

1. Scan every cell, row by row.
2. Find land you have **not** visited? That's a **new island**.
3. Spread from it. Visit every connected land cell. Mark each one visited.
4. When spreading stops, the island is done. Keep scanning.

> [!IMPORTANT]
> **Each cell is visited once.** So the whole thing is O(m × n). That's as fast as it gets, because you must at least look at every cell.

DFS and BFS are just two ways to do step 3. DFS runs down one path first. BFS goes out in rings, closest cells first.

## 3. DFS vs BFS

| | DFS | BFS |
| --- | --- | --- |
| Idea | Go deep, then come back | Go out ring by ring |
| Tool | Stack (or recursion) | Queue |
| Take next from | The newest item | The oldest item |
| Use for | Visit, count, sum | **Shortest steps** |

Here we only need the sum. The order doesn't matter, so either one works.

## 4. The grid template

Memorize this. You will use it in almost every grid problem.

```kotlin
val dirs = arrayOf(intArrayOf(1,0), intArrayOf(-1,0), intArrayOf(0,1), intArrayOf(0,-1))

for (d in dirs) {
    val nr = r + d[0]; val nc = c + d[1]
    if (nr !in 0 until m || nc !in 0 until n) continue  // outside the grid
    if (grid[nr][nc] == 0) continue                     // water, or already visited
    // visit (nr, nc)
}
```

> [!TIP]
> Set `grid[r][c] = 0` when you visit. Now it looks like water, so you never visit it again. No extra `visited` array needed.

## 5. Full solution in Kotlin

```kotlin
class Solution {
    fun countIslands(grid: Array<IntArray>, k: Int): Int {
        val m = grid.size; val n = grid[0].size
        val dirs = arrayOf(intArrayOf(1,0), intArrayOf(-1,0), intArrayOf(0,1), intArrayOf(0,-1))
        var count = 0
        val stack = ArrayDeque<Int>()

        for (i in 0 until m) for (j in 0 until n) {
            if (grid[i][j] == 0) continue
            var sum = 0L                                // new island
            sum += grid[i][j]; grid[i][j] = 0           // visit start
            stack.addLast(i * n + j)                    // (r, c) packed as one Int
            while (stack.isNotEmpty()) {
                val cur = stack.removeLast()            // removeFirst() = BFS
                val r = cur / n; val c = cur % n
                for (d in dirs) {
                    val nr = r + d[0]; val nc = c + d[1]
                    if (nr !in 0 until m || nc !in 0 until n || grid[nr][nc] == 0) continue
                    sum += grid[nr][nc]; grid[nr][nc] = 0
                    stack.addLast(nr * n + nc)
                }
            }
            if (sum % k == 0L) count++
        }
        return count
    }
}
```

Change `removeLast()` to `removeFirst()` and it's BFS. Same answer.

## 6. Three traps

> [!WARNING]
> **1. Int overflow.** Up to 100,000 cells × 1,000,000 = 10¹¹. That's too big for `Int`. Use `Long`.
>
> **2. Stack overflow.** Recursive DFS on a long snake-shaped island of 100,000 cells can crash the JVM. Your own stack (like above) is safe.
>
> **3. Mark when you push, not when you pop.** If you wait, the same cell can be pushed twice by two neighbors. Then it's added to the sum twice.

## 7. Dry run (Example 2, k = 3)

```
3 0 3 0
0 3 0 3
3 0 3 0
```

No two 3s touch up/down/left/right (only diagonal). So there are 6 islands, each sum = 3. All divisible by 3. Answer = **6**.

## 8. Practice problem

**[Count Islands With Total Value Divisible by K](https://leetcode.com/problems/count-islands-with-total-value-divisible-by-k/)** (LC 3619, Medium).

**Your challenge:** close this page and write it from memory. Start with the template from part 4.

**Hint:** outer loop: scan cells. Inner loop: spread with a stack, adding to `sum`. After the inner loop ends, check `sum % k`.

## 9. Same template, more practice

| Problem | What changes |
| --- | --- |
| [Number of Islands](https://leetcode.com/problems/number-of-islands/) (LC 200) | Just count islands. Do this first. |
| [Max Area of Island](https://leetcode.com/problems/max-area-of-island/) (LC 695) | Count cells, keep the biggest. |
| [Number of Closed Islands](https://leetcode.com/problems/number-of-closed-islands/) (LC 1254) | An island fails if it touches the border. |
| [Rotting Oranges](https://leetcode.com/problems/rotting-oranges/) (LC 994) | Needs **BFS**: each ring = one minute. |

> [!TIP]
> Remember: connected cells in a grid means flood fill. Scan, find new land, spread, mark visited when you push. Stack = DFS, queue = BFS.
