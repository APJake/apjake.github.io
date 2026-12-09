---
title: "Same BST, New Order"
---

This lesson gives you the three tools for a Hard problem about BSTs and counting. It does not give you the answer. The full walk-through is in the next chapter.

## 1. Tool one: how a BST is built

Insert numbers one by one into an empty BST.

- The **first** number always becomes the root.
- Every number **smaller** than the root goes to the left side. Every **bigger** one goes right.
- The left side is built only from the small numbers, in the order they came. Same for the right.

Example: insert `[5, 2, 8, 1, 9]`.

```
       5
     /   \
    2     8        small: 2, 1
   /       \       big:   8, 9
  1         9
```

Now ask yourself: does it matter if `8` comes before or after `2`? They live on different sides. They never meet.

> [!IMPORTANT]
> **Key fact:** the order **inside** one side matters. The order **between** the two sides does not.

## 2. Tool two: mixing two lists

You have two lists. You want to merge them into one, but each list must keep its own order. How many ways?

Lists `A B` and `x y`:

```
A B x y    A x B y    A x y B
x A B y    x A y B    x y A B
```

6 ways. Why 6? The result has 4 slots. Pick which 2 slots get the letters from the first list. Then the order fills itself.

> [!IMPORTANT]
> **Ways to mix a list of size a with a list of size b = C(a + b, a).** C(n, k) means "choose k from n". C(4, 2) = 6.

This idea shows up a lot: "keep the order inside each group, mix freely between groups."

## 3. Tool three: C(n, k) without overflow

C(n, k) gets huge fast. Problems ask for the answer modulo `1_000_000_007`. You can't just compute factorials and divide, because division doesn't work with `%` directly.

When n is small (up to about 1000 to 5000), use **Pascal's triangle**. It only adds, so `%` is safe.

> [!IMPORTANT]
> **C(n, k) = C(n−1, k−1) + C(n−1, k).** Either you pick item n, or you don't.

```kotlin
const val MOD = 1_000_000_007L

fun pascal(n: Int): Array<LongArray> {
    val c = Array(n + 1) { LongArray(n + 1) }
    for (i in 0..n) {
        c[i][0] = 1
        for (j in 1..i) {
            c[i][j] = (c[i - 1][j - 1] + c[i - 1][j]) % MOD
        }
    }
    return c   // c[n][k] = C(n, k) % MOD
}
```

Time and memory: **O(n²)**. For n = 1000 that is 1 million cells. Fine.

For bigger n (like 10⁵), people use factorials plus "modular inverse" (Fermat's little theorem). Pascal is enough here.

## 4. Putting tools together: divide and conquer

Many tree counting problems follow one shape:

- Split the problem at the root into a **left part** and a **right part**.
- Count each part with the same function (recursion).
- Combine the counts. Independent choices **multiply**.

"Multiply" is the rule of product: 3 shirts and 4 pants give 3 × 4 = 12 outfits. If the left side can be done in L ways and the right in R ways, and they don't affect each other, together it's L × R. Ask yourself what else is a free, independent choice here.

Remember to do `% MOD` after every multiply, using `Long`.

## 5. Practice problem

**[Number of Ways to Reorder Array to Get Same BST](https://leetcode.com/problems/number-of-ways-to-reorder-array-to-get-same-bst/)** (LC 1569, Hard).

You get an array. Build a BST by inserting its numbers in order. Count how many **other** orders of the array build the exact same BST.

Warm-up if you want one: [Unique Binary Search Trees](https://leetcode.com/problems/unique-binary-search-trees/) (LC 96, Medium). Same "split at the root and multiply" shape, smaller.

Try for 25 minutes first. Draw the tree for each example on paper. Read a hint only when stuck.

1. Which number can never move? Look at section 1.
2. After that number, you have a "small" list and a "big" list. Which of these orders are you allowed to change, and which not? Section 1's key fact again.
3. The small list builds the left subtree. That subtree has the same question inside it. So write one function `ways(list)` and call it on both sides.
4. **Big hint:** for one node you have three independent choices: how to mix the two sides (section 2), how to order the left side, how to order the right side. Multiply them. A list of size 0, 1 or 2 has only one way.

> [!WARNING]
> Read the question again: it asks for **other** orders. The original array is one of the orders you counted. And check example 3 to see the answer can be 0.

> [!TIP]
> Remember: order inside a side matters, order between sides doesn't. Mixing two lists = C(a + b, a).
