---
title: "LC 3841: Palindromic Path Queries in a Tree"
---

LeetCode daily, 29 Oct 2026. Hard. Problem: [open on LeetCode](https://leetcode.com/problems/palindromic-path-queries-in-a-tree/).

## 1. What the problem asks

A tree. Each node has a letter. Two kinds of queries:
- `update u c`: change the letter at node `u`.
- `query u v`: can the letters on the path `u → v` be **rearranged** into a palindrome?

`n` and `q` are up to `5 * 10^4`. Walking the path each time is `O(n)` per query → too slow.

## 2. Palindrome check = parity

Letters can be rearranged into a palindrome **if at most one letter appears an odd number of times**.

We only care about odd/even. So use a **26-bit mask**: bit `i` is `1` if letter `i` appears an odd number of times.
- Add a letter = flip its bit = `mask xor (1 shl letter)`.
- Answer is `true` if the mask has 0 or 1 bits set: `mask and (mask - 1) == 0`.

## 3. Path mask with prefix XOR

Root the tree at node `0`. Let `pre[v]` = XOR of all letter-bits from the root down to `v`.

For a path `u → v` with lowest common ancestor `L`:

```
pre[u] xor pre[v]  = everything on the path, but L cancels out (it is in both)
path mask          = pre[u] xor pre[v] xor bit(L)
```

Everything above `L` is also in both, so it cancels. Nice.

LCA is found with **binary lifting** (`up[k][v]` = the `2^k`-th parent). `O(log n)` per query.

## 4. The hard part: updates

Changing the letter at `u` changes `pre[]` for **every node in u's subtree**. All of them get `xor d`, where `d = oldBit xor newBit`.

Trick: **Euler tour**. Number nodes in DFS order (`tin`). A subtree is then one **range** `[tin[u], tout[u]]`.

So we need: "XOR a range" and "read one point". A **Fenwick tree with XOR** does both in `O(log n)`:
- range update: `add(tin[u], d)` and `add(tout[u] + 1, d)`
- point read: prefix XOR up to `tin[v]`

Current `pre[v] = base[v] xor get(tin[v])`, where `base` is the starting value.

## 5. Steps

1. Build the tree. Iterative DFS from node `0`: fill `tin`, `tout`, `depth`, parent, `base`.
2. Build the binary lifting table.
3. For each query:
   - `update`: `d = old xor new`. Fenwick range-XOR on u's subtree. Save the new letter.
   - `query`: `mask = pre(u) xor pre(v) xor bit(lca)`. Check 0 or 1 bits.

## 6. Complexity

- Time: `O((n + q) log n)`.
- Space: `O(n log n)` for the lifting table.

Tested on both examples, 2000 random small trees vs brute force, and a 50,000-node chain (about 40 ms).

## Key takeaways

- **"Rearrange into a palindrome"** → only parity matters → bitmask + XOR.
- **Path on a tree** → `pre[u] xor pre[v] xor lca`. Same idea as prefix sums on an array.
- **Update a subtree** → Euler tour turns the subtree into a range → Fenwick / segment tree.
- Use an **iterative DFS** when the tree can be a long chain (deep recursion can crash).

## Full solution (Kotlin)

```kotlin
// LC 3841: Palindromic Path Queries in a Tree
// Each char = 1 bit. Path mask = pre[u] ^ pre[v] ^ bit(lca).
// Palindrome possible <=> at most one bit set in the path mask.
// Update changes pre[] for a whole subtree -> Euler tour + XOR Fenwick tree.
// Time O((n + q) log n). Space O(n log n).
class Solution {
    fun palindromePath(n: Int, edges: Array<IntArray>, s: String, queries: Array<String>): List<Boolean> {
        val adj = Array(n) { mutableListOf<Int>() }
        for ((a, b) in edges) { adj[a].add(b); adj[b].add(a) }

        val ch = IntArray(n) { 1 shl (s[it] - 'a') }   // bit of each node
        val LOG = 17                                     // 2^16 > 5 * 10^4
        val up = Array(LOG) { IntArray(n) }              // up[k][v] = 2^k-th parent
        val depth = IntArray(n)
        val base = IntArray(n)                           // pre[] at the start
        val tin = IntArray(n)
        val tout = IntArray(n)

        // Iterative DFS from root 0 (recursion can overflow on a long chain).
        var timer = 0
        val stack = IntArray(n)
        val next = IntArray(n)                           // next child index to visit
        var top = 0
        stack[top++] = 0
        base[0] = ch[0]
        tin[0] = timer++
        while (top > 0) {
            val v = stack[top - 1]
            if (next[v] < adj[v].size) {
                val c = adj[v][next[v]++]
                if (c == up[0][v]) continue              // skip parent (root's parent is itself)
                up[0][c] = v
                depth[c] = depth[v] + 1
                base[c] = base[v] xor ch[c]
                tin[c] = timer++
                stack[top++] = c
            } else {
                tout[v] = timer - 1
                top--
            }
        }
        for (k in 1 until LOG) for (v in 0 until n) up[k][v] = up[k - 1][up[k - 1][v]]

        fun lca(a0: Int, b0: Int): Int {
            var a = a0; var b = b0
            if (depth[a] < depth[b]) { val t = a; a = b; b = t }
            var diff = depth[a] - depth[b]
            var k = 0
            while (diff > 0) {
                if (diff and 1 == 1) a = up[k][a]
                diff = diff shr 1; k++
            }
            if (a == b) return a
            for (j in LOG - 1 downTo 0) {
                if (up[j][a] != up[j][b]) { a = up[j][a]; b = up[j][b] }
            }
            return up[0][a]
        }

        // Fenwick tree with XOR: range xor update, point query.
        val bit = IntArray(n + 2)
        fun add(i0: Int, x: Int) { var i = i0 + 1; while (i <= n + 1) { bit[i] = bit[i] xor x; i += i and -i } }
        fun get(i0: Int): Int { var i = i0 + 1; var r = 0; while (i > 0) { r = r xor bit[i]; i -= i and -i }; return r }
        fun pre(v: Int) = base[v] xor get(tin[v])

        val ans = mutableListOf<Boolean>()
        for (q in queries) {
            val p = q.split(" ")
            if (p[0] == "update") {
                val u = p[1].toInt()
                val nb = 1 shl (p[2][0] - 'a')
                val d = ch[u] xor nb
                if (d != 0) {
                    ch[u] = nb
                    add(tin[u], d)          // whole subtree of u: [tin, tout]
                    add(tout[u] + 1, d)
                }
            } else {
                val u = p[1].toInt()
                val v = p[2].toInt()
                val mask = pre(u) xor pre(v) xor ch[lca(u, v)]
                ans.add(mask and (mask - 1) == 0)   // 0 or 1 bit set
            }
        }
        return ans
    }
}
```
