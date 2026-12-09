---
title: "Sliding Window"
---

Find the best piece of an array or string in one pass, instead of checking every piece.

## 1. The idea

A **window** is a part of the array between two pointers, `left` and `right`.

- `right` moves forward every step. This makes the window bigger.
- When the window breaks the rule, `left` moves forward. This makes it smaller.
- Both pointers only go forward. Each item comes in once and goes out once.

So the time is **O(n)**, not O(n²) like checking every subarray.

## 2. How to spot it

Think "sliding window" when the problem says:

`longest / shortest` · `subarray` · `substring` · `contiguous` · `at most k` · `without repeating`

The input is usually an array or a string, and the answer is about a piece of it that has no gaps.

## 3. See it move

**Example:** find the longest subarray with sum ≤ 5. `nums = [2, 1, 3, 1, 1, 4]`. The window is in brackets.

| Step | Window | Sum | What happened | Best |
| --- | --- | --- | --- | --- |
| 1 | **[2]** 1 3 1 1 4 | 2 | Add 2. OK. | 1 |
| 2 | **[2 1]** 3 1 1 4 | 3 | Add 1. OK. | 2 |
| 3 | 2 **[1 3]** 1 1 4 | 4 | Add 3 → sum 6, too big. Remove 2. | 2 |
| 4 | 2 **[1 3 1]** 1 4 | 5 | Add 1. OK. | 3 |
| 5 | 2 1 **[3 1 1]** 4 | 5 | Add 1 → sum 6. Remove 1. | 3 |
| 6 | 2 1 3 1 **[1 4]** | 5 | Add 4 → sum 9. Remove 3, then 1. | 3 |

Answer: **3**, from `[1, 3, 1]`. We looked at each number only a few times.

## 4. The template

Every sliding window problem follows the same 3 moves:

1. **Add:** put `nums[right]` into the window.
2. **Shrink:** while the window breaks the rule, remove `nums[left]`, then `left++`.
3. **Record:** the window is valid now. Update the best answer.

```kotlin
fun longestWindow(nums: IntArray, limit: Int): Int {
    var left = 0
    var sum = 0
    var best = 0
    for (right in nums.indices) {
        sum += nums[right]                    // 1. Add
        while (sum > limit) {                 // 2. Shrink while broken
            sum -= nums[left]
            left++
        }
        best = maxOf(best, right - left + 1)  // 3. Record
    }
    return best
}
```

For a new problem, you only change two things: **what you track** (here, `sum`) and **the rule** (here, `sum > limit`).

## 5. Practice problem

**[Longest Substring Without Repeating Characters](https://leetcode.com/problems/longest-substring-without-repeating-characters/)** (LC 3, Medium). Also on [NeetCode](https://neetcode.io/problems/longest-substring-without-duplicates).

Given a string `s`, return the length of the longest substring with no repeated characters. Example: `"abcabcbb"` → `3` (`"abc"`). Goal: **O(n)** time.

Try for 20 minutes first. Stuck? Read one hint at a time.

1. **What is the rule?** The window is valid when no character shows up twice in it.
2. **What do you track?** You need to check fast if a character is already in the window. Which data structure answers "is this inside?" in O(1)?
3. **How do you shrink?** Use a `HashSet<Char>`. If `s[right]` is already in the set, remove `s[left]` from the set and do `left++`. Repeat until `s[right]` is gone. Then add it.

**Bonus:** [Longest Repeating Character Replacement](https://leetcode.com/problems/longest-repeating-character-replacement/) (LC 424). Same template, harder rule.

> [!TIP]
> Remember: Add, Shrink, Record.
