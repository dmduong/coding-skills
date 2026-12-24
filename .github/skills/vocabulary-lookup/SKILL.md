---
name: vocabulary-lookup
description: Helps users look up the meaning, translation, international standard pronunciation (IPA), grammar, structure, usage, and usage examples of a word, sentence, or paragraph that the user provides. Use when the user provides content together with a lookup request, for example "tra từ", "tra nghĩa", "dịch từ/câu/đoạn này", "từ này nghĩa là gì", "phiên âm của ...", "cách phát âm của ...", "cách dùng của ...", "cho ví dụ với từ ...", "giải thích ngữ pháp của câu này", "look up", "what does ... mean", "how to pronounce ...", "translate ...". Applies to content in any language, including when the user only sends a single word, sentence, or paragraph along with a question about its meaning, pronunciation, or usage. The language of the result follows the language of the user's request.
---

# Vocabulary lookup

## Steps

1. Receive the input content from the user. Identify which language it is in.
2. Look up the meaning of the content.
3. Look up the translation of the content.
4. Find an image, drawing, chart, or diagram that accurately illustrates the content.
5. Find the international standard pronunciation (IPA) of the content.
6. Look up the grammar and structure information of the content.
7. Find 5 real-world usages related to the content.
8. Return the lookup result to the user:
   - Read the `Conventions` section to apply its conventions to the result.
   - The result follows the format defined in the `Template` section.

> Content: a word, sentence, or paragraph.

## Conventions

- The language of the result (including template headings, table labels, and content) is determined by the language of the request the user types in the chat box, regardless of the language of the content being looked up, and applies to every language.
  - Translate the names of the sections in `Template` (for example: Meaning, Translation, Pronunciation, Grammar, Usage) into that language as well.
  - Examples:
    - "hãy tra từ xxxx" → present the result in Vietnamese.
    - "please lookup this word xxxx" → present the result in English.
    - "この単語を調べて: xxxx" → present the result in Japanese.

## Template

```md
# Vocabulary lookup ({{language the user is using}})

## Language

{{language of the content}}

## Illustration

| Description        | Image         |
| ------------------ | ------------- |
| <Description left> | <Image right> |

## Details

### Meaning

{{content}}

### Translation

{{content}}

### Pronunciation

{{content}}

### Grammar, structure

{{content}}

### Usage

| No. | Content       |
| --- | ------------- |
| 1   | {{content 1}} |
| 2   | {{content 2}} |
| 3   | {{content 3}} |
| 4   | {{content 4}} |
| 5   | {{content 5}} |
```

### Rules for filling in the template

1. Item 4
   - The usage content must include all of the following parts, each on its own line (not on the same line):
     - A topic label and a description of the usage.
     - An example sentence, in the same language as the content, with its pronunciation.
     - A translation in the user's language.
