---
name: export-report-html
description: Accurately convert content, text, or structured files into HTML format. Use when the user asks to create an HTML report, or when the request contains keywords such as "create html report", "export report", "tạo báo cáo html", "xuất báo cáo". The user provides a formatted file and asks for a report to be generated from it.
---

# Export Report as HTML

## Steps

- Read the content, file, text, or page link provided by the user.
- Plan the conversion of the content that was read. List in detail the content to be converted and show it to the user. The user can confirm if any content cannot be converted.
- Read `Conventions` items 2 and 3, then convert to HTML format.
- Read `Add-ons` item 1 to add the accompanying content to the report. Place it at the top right.
- Read `Conventions` items 1 and 4 and the `Report Location` section, then save the report file.

## Conventions

1. Name the report file after the creation date and time, in the format `report_yyyymmddhhmmss.html`.
2. Do not change the structure of the files, text, or content provided by the user.
3. Report display layout:
   - Display across the full screen width, with no maximum width and no centered container; tables and content blocks stretch across the whole viewport with reasonable side margins.
   - Content rendered from other formats (such as Mermaid diagrams, flowcharts, charts, drawings, code blocks, etc.) must automatically resize to display all of its content; do not fix the width or height or limit the viewport in a way that creates a separate scrollbar inside each block.
4. If the file already exists, ask the user whether to overwrite it or create another copy.

## Add-ons

1. The HTML report must include a language switcher button with Vietnamese, English (UK), and Japanese.

## Report Location

1. The user's computer `download` folder.
