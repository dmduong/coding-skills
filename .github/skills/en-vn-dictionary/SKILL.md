---
name: en-vn-dictionary
description: Translate an English word, sentence, or paragraph into Vietnamese. Use when the user provides English content to be translated into Vietnamese, for a specific request such as "translate <word/sentence/paragraph> to Vietnamese" ("chuyển đổi nội dung <từ vựng/câu văn/đoạn văn> sang tiếng Việt").
---

# Translate English (British) to Vietnamese

## Steps

1. Receive the input from the user, which may be an English word, sentence, or paragraph. If no valid input is received, ask the user to provide it again.
2. Translate the received content into Vietnamese.
3. Find the international standard pronunciation (IPA) of the content.
4. Find the related grammar details.
5. Find usage in real-world examples.
6. Find an image or description related to the English content.
7. Read `Conventions > General` and `Conventions > Output Template`, then return the result to the user.

## Conventions

### General

- Use British English standards.
- The image or description must closely match the English content.
- Add bold, italics, or other means to make English, Vietnamese, and pronunciation easy to tell apart.

### Output Template

```md
**Dictionary**

<Image>

<Description>

**Details**

| Category      | Content   |
| ------------- | --------- |
| Meaning       | <Content> |
| Pronunciation | <Content> |
| Grammar       | <Content> |
| Usage         | <Content> |
```

**Rules for filling in the content.**

- `Usage` section:
  - Up to 5 real-world `Usage` examples, each with an explanation.
  - Provide a full explanation of the usage, the English example, the Vietnamese translation, and the international phonetic transcription (IPA).
  - Mark the subject, predicate, object, preposition, particle, etc. in the usage. Example:
    ```md
    **Explanation:** Used to refer to a .txt or .jsonl file format that contains only raw characters, without formatting.
    **Example:** "Save(v) the log data(s) as(o) a plaintext file(o)."
    **Pronunciation:** /seɪv ðə lɒɡ ˈdeɪ.tə əz ə ˈpleɪn.tekst faɪl/
    **Translation:** Hãy lưu dữ liệu nhật ký dưới dạng tệp văn bản thuần túy.
    ```
