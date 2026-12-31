---
name: export-report-backlog-notation
description: Convert content, text, or structured files into a report written in Backlog notation (Backlog記法), saved as a .txt file ready to paste into a Nulab Backlog issue, comment, or wiki. Use whenever the user wants a report or document in Backlog format, or says things like "export report backlog", "backlog notation", "Backlog記法", "xuất báo cáo backlog", "tạo báo cáo dán lên Backlog", "chuyển sang định dạng Backlog", even if they do not name this skill. For HTML reports use export-report-html instead; for translating text that is already in Backlog notation, this skill is not needed.
---

# Export Report in Backlog Notation

The output is pasted straight into Backlog, so it must be faithful to the source and contain only the report itself.

## Steps

1. Read the content, file, text, or page link provided by the user. If something cannot be read, say so instead of guessing its content.
2. Plan the conversion: list each part of the source (headings, tables, lists, code, diagrams, images) and how it will be converted.
3. Show the plan, point out anything that cannot be converted and the proposed fallback, and wait for the user to confirm.
4. Convert to Backlog notation following `Conventions` and `Syntax`.
5. Save the file as described in `Report File`.
6. Check the saved file:
   - Every part of the source is present, in the same order.
   - Every `{code}` and `{quote}` is closed.
   - Every table row has the right number of columns.
   - Outside code blocks, no markup from the source format is left over (for example HTML tags, or Markdown's `[text](url)`, triple backticks, and `|---|` rows). Backlog macros such as `#contents` are fine.
7. Report the file path, anything whose presentation changed, and remind the user that the Backlog project's text formatting rule must be set to "Backlog", not "Markdown". Otherwise the markup shows up as plain characters.

## Conventions

1. Do not change the structure, order, or figures of the source. Do not summarize or add information.
2. Keep the source language. Translate only when the user asks.
3. Keep code, logs, commands, URLs, file paths, and issue keys (`PROJ-123`) exactly as written.
4. The file holds only the report. Put notes and questions in the chat reply.

## Syntax

The table covers the common cases. It is not the full list: sources will contain elements that are not in it, and those are handled as described in `Elements not in the table`.

The source can be in any format (Word, HTML, PDF, Markdown, plain text). Identify each element by its role in the document, not by the source's markup characters.

| Element                                  | Backlog notation                          |
| ---------------------------------------- | ----------------------------------------- |
| Heading level 1, 2, 3                    | `*`, `**`, `***` followed by a space      |
| Table of contents                        | `#contents`                               |
| Bold                                     | `''a''`                                   |
| Italic                                   | `'''a'''`                                 |
| Strikethrough                            | `%%a%%`                                   |
| Text color                               | `&color(red){a}`                          |
| Line break inside a line or table cell   | `&br;`                                    |
| Bulleted list, nested                    | `-`, `--`, `---`                          |
| Numbered list, nested                    | `+`, `++`, `+++`                          |
| Table header row                         | `\|a\|b\|h`                               |
| Quote                                    | `{quote}` ... `{/quote}`                  |
| Code block                               | `{code}` or `{code:java}` ... `{/code}`   |
| Link                                     | `[[label>url]]`                           |

Notes:

- Headings deeper than the levels Backlog shows distinctly can be written as a bold line. Mention this to the user.
- Inline code has no equivalent here: write it as plain text, or use a `{code}` block when the exact characters matter.
- Ordinary text that collides with markup (`|` inside a table cell, `%%`, `''`, a line starting with `*`, `-`, or `+`) must be escaped with a backslash or moved into a `{code}` block.

## Elements not in the table

Never drop an element, and never guess markup: Backlog shows markup it does not recognize as plain characters. Take the first option that applies.

1. **Backlog notation has its own syntax for it.** Use it if you know it reliably. If you cannot confirm it from documentation or from an example the user provided, mark it "unverified" in the plan and ask the user to check it in Backlog's preview.
2. **It can be expressed with elements from the table without losing meaning.** For example, a task list becomes a bulleted list that keeps `[x]` / `[ ]`, and footnotes become numbered markers such as `(*1)` with a list at the end of the section.
3. **Neither works.** Keep the original source inside a `{code}` block.

List every such element in the conversion plan (step 2) with the option chosen, so the user can change it before the file is written. When the user confirms how Backlog renders a new element, offer to add it to the table.

## Content that cannot be converted

- Diagrams (Mermaid, flowcharts): keep the source inside `{code}` and tell the user. Do not redraw them as text art.
- Local images and attachments: write the file name where it belonged and remind the user to attach it manually.

## Report File

1. Folder: the user's Downloads folder, unless the user names another.
2. Name: `report_yyyymmddhhmmss.txt`, using the creation date and time. Encoding: UTF-8.
3. If the file already exists, ask whether to overwrite it or create another copy.
