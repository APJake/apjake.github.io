---
title: "Where Does It Land? Lower Bound"
---

An Easy problem that sorting solves fast. But it hides two ideas you will use in many Medium problems: **lower bound** and **"position = how many are smaller"**.

## 1. Idea one: lower bound

In a **sorted** array, **lower bound of x** = the first index whose value is **≥ x**.

Sorted `[1, 3, 3, 3, 7, 9]`, x = 3:

```
value:  1  3  3  3  7  9
index:  0  1  2  3  4  5
           ^^^^^^^
```

- lowerBound(3) = **1** (first 3)
- lowerBound(4) = **4** (first value ≥ 4 is 7)

> [!IMPORTANT]
> **All copies of x sit in [lowerBound(x), lowerBound(x + 1)).** For integers, "first index ≥ x + 1" is just past the last x.

If x is missing, both are the same index, so the range is empty. No special case needed.

## 2. Kotlin template

Learn this one version and use it everywhere. It never loops forever.

```kotlin
fun lowerBound(a: IntArray, x: Int): Int {
    var lo = 0
    var hi = a.size          // answer is in [lo, hi]; a.size means "none"
    while (lo < hi) {
        val mid = lo + (hi - lo) / 2
        if (a[mid] < x) lo = mid + 1   // mid is too small, answer is right of it
        else hi = mid                  // mid could be the answer, keep it
    }
    return lo
}
```

Time: **O(log n)**. Rule to remember: `<` goes to `lo = mid + 1`, else `hi = mid`.

Kotlin also has `a.binarySearch(x)`, but with duplicates it returns **any** matching index, not the first. That's why people write their own.

## 3. Idea two: you may not need to sort

Think about one number in the final sorted array. What decides its index?

> [!IMPORTANT]
> **Index after sorting = how many numbers are smaller** (plus how many equal ones come before it).

Example: in `[8, 1, 5, 1]`, two numbers are smaller than 5. So after sorting, 5 lands at index 2. Check: `[1, 1, 5, 8]`.

Counting is one loop, **O(n)**. Sorting is **O(n log n)**. This trick shows up in problems like "How Many Numbers Are Smaller Than the Current Number" (LC 1365).

## 4. Three ways, compared

| Way | Time | When to use |
| --- | --- | --- |
| Sort, then scan | O(n log n) | Fine for an Easy. Simplest. |
| Sort, then two lower bounds | O(n log n) | Array is **already sorted**: then it's only O(log n). |
| Count only | O(n) | You just need positions, not the sorted array. |

## 5. Practice problem

**[Find Target Indices After Sorting Array](https://leetcode.com/problems/find-target-indices-after-sorting-array/)** (LC 2089, Easy).

Sort `nums`. Return every index where the value equals `target`, in increasing order.

**Your challenge:** solve it twice. First with sort + lower bound. Then again in O(n) with no sorting at all.

1. For the binary search way: the answer is a range of indices. Which two lower bounds give its two ends? See section 1.
2. For the O(n) way: you don't need the sorted array. You only need two numbers from one pass over `nums`.
3. **Big hint:** count how many values are smaller than target, and how many are equal. Section 3 tells you where the first target lands. The rest follow right after it.

**Level up:** [Find First and Last Position of Element in Sorted Array](https://leetcode.com/problems/find-first-and-last-position-of-element-in-sorted-array/) (LC 34, Medium). The array is already sorted and you must be O(log n). The template from section 2 does almost all the work.

> [!TIP]
> Remember: lower bound = first index ≥ x. Index after sorting = how many are smaller.
