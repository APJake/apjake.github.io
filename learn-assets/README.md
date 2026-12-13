---
description: Notes, books and slides kept while learning. Markdown reads here; PDFs open as they are.
---

# Learn

Files here are published at https://aungminkhant.me/learn/. The front matter
above is the library's intro and share text. This file itself is not listed.

Only `.md` and `.pdf` files become pages. Images are used as posters or inside
lessons.

## Layout

```
contents/learn/
  android/                        a shelf (any top-level folder)
    README.md                     optional: title
    30-days-of-compose/           a series: a folder of lessons
      README.md                   optional: title, description
      poster.jpg                  cover
      poster-2.jpg, poster-3.jpg  more posters, shown as a gallery
      day-1.md … day-30.md        lessons, sorted by number
    kotlin-coroutines/
      chapter-1-en.md             one lesson in two languages
      chapter-1-mm.md
      timeline.png                a picture used inside a lesson
    system-design.md              a single lesson
    system-design.jpg             its poster (same name)
    performance.pdf               a PDF
  notes.md                        top-level files go on a shelf called "More"
```

## Rules

- **Series:** number the files: `day-1.md`, `chapter-1.md`, `part-1.md` or
  `01-intro.md`. `day-10` comes after `day-9`. A series made only of `day-N`
  files shows a day grid; others show a chapter list.
- **Titles:** a lesson's title is `title:` in its front matter, else its first
  `# Heading`. Folder and file names are used when neither is set.
- **Languages:** end the file name with `-en`, `-mm` or `-th`, like blog
  posts. English opens first unless a file sets `default: true`.
- **Posters:** `poster.jpg`/`.png`/`.webp` (or `cover.*`) inside a series
  folder, or an image with the same name as a single `.md` or `.pdf` file.
- **Pictures inside lessons:** link them by relative path,
  `![Caption](timeline.png)`. The alt text becomes the caption.
- **Callouts:** start a quote with `[!NOTE]`, `[!TIP]`, `[!IMPORTANT]`,
  `[!WARNING]` or `[!CAUTION]`.
- Folders inside a series are not read.

Pushing a change here rebuilds the site.
