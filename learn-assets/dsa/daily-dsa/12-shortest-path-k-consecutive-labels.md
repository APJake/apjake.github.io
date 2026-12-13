---
title: "LC 3970: Shortest Path With At Most K Consecutive Identical Characters"
---

LeetCode daily, 30 Oct 2026. Medium. Problem: [open on LeetCode](https://leetcode.com/problems/shortest-path-with-at-most-k-consecutive-identical-characters/).

## Hints (try before reading on)

1. Without the label rule, this is plain **Dijkstra** from node 0.
2. Two paths can reach the same node with the same cost, but one has a long run of the same letter. That path is **worse for the future**. So "node" alone is not enough.
3. Add the run length to the state: **(node, run)**. `k` is at most 50, so this is small.

## 1. The key idea: grow the state

Normal Dijkstra: `dist[node]`.
Here: `dist[node][run]`, where `run` = how many same letters in a row end at this node.

Moving along edge `u -> v`:
- `labels[v] == labels[u]` → new run = `run + 1`
- different letter → new run = `1`
- if new run `> k` → skip this edge

Start: `(0, run = 1)` with cost 0. Answer: smallest `dist[n-1][run]` over all runs.

## 2. Example

`labels = "aab"`, edges `0→1 (1)`, `1→2 (1)`, `0→2 (3)`.

| k | Path 0→1→2 | Path 0→2 | Answer |
|---|-----------|----------|--------|
| 1 | "aa" has run 2 > 1 ❌ | "ab" ✅ cost 3 | **3** |
| 2 | "aab" ✅ cost 2 | ✅ cost 3 | **2** |

## 3. Cost

States = `n × k` ≤ 2.5 million. Each edge is tried once per run value, so about `E × k` pushes.
Time: O(E·k·log(E·k)). Use `Long` for distances to be safe.

## Key takeaways

- **"Shortest path + an extra rule" → put the rule's info into the state.** Same trick as "shortest path with at most K stops" (LC 787) or "with K discounts".
- Ask: *"What do I need to know at this node to decide the next move?"* That is your state.
- Small limit like `k ≤ 50` is a hint that `k` goes in the state.
- Edge case: `n == 1` → answer 0.

## Full solution (Kotlin)

```kotlin
// LC 3970. Shortest Path With At Most K Consecutive Identical Characters (Medium)
// Idea:
//   - Dijkstra, but the state is (node, run).
//     run = how many same letters in a row end at this node.
//   - Edge u -> v: same letter -> run + 1, else run = 1. Skip if run > k.
//   - Answer = min dist[n-1][run] over all runs.
//
// Time: O(E * k * log(E * k)). Space: O(n * k).

import java.util.PriorityQueue

class Solution {
    fun shortestPath(n: Int, edges: Array<IntArray>, labels: String, k: Int): Int {
        val adj = Array(n) { mutableListOf<IntArray>() }
        for ((u, v, w) in edges) adj[u].add(intArrayOf(v, w))

        // dist[node * (k + 1) + run]
        val dist = LongArray(n * (k + 1)) { Long.MAX_VALUE }
        val pq = PriorityQueue<LongArray>(compareBy { it[0] })   // [cost, node, run]
        dist[0 * (k + 1) + 1] = 0
        pq.add(longArrayOf(0, 0, 1))

        while (pq.isNotEmpty()) {
            val (cost, nodeL, runL) = pq.poll()
            val u = nodeL.toInt()
            val run = runL.toInt()
            if (cost > dist[u * (k + 1) + run]) continue   // old entry
            if (u == n - 1) return cost.toInt()           // first pop of target is the best

            for ((v, w) in adj[u]) {
                val newRun = if (labels[v] == labels[u]) run + 1 else 1
                if (newRun > k) continue                   // too many same letters
                val id = v * (k + 1) + newRun
                val newCost = cost + w
                if (newCost < dist[id]) {
                    dist[id] = newCost
                    pq.add(longArrayOf(newCost, v.toLong(), newRun.toLong()))
                }
            }
        }
        return -1
    }
}
```
