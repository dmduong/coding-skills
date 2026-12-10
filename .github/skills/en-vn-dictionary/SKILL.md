---
name: en-vn-dictionary
description: Dịch một từ, câu văn hoặc đoạn văn tiếng Anh sang tiếng Việt. Dùng khi người dùng cung cấp nội dung tiếng Anh cần dịch sang tiếng Việt, một yêu cầu cụ thể như "chuyển đổi nội dung <từ vựng/câu văn/đoạn văn> sang tiếng Việt"
---

# Dịch tiếng Anh (Anh-Anh) sang tiếng Việt

## Bước thực hiện.

1. Nhận đầu vào từ người dùng, có thể là một từ, câu hoặc đoạn văn tiếng Anh. Nếu không nhận được đầu vào hợp lệ, yêu cầu người dùng cung cấp lại.
2. Dịch nội dung nhận được sang tiếng Việt.
3. Tìm cách phát âm chuẩn quốc tế của nội dung (IPA).
4. Tìm chi tiết về ngữ pháp liên quan.
5. Tìm cách dùng trong ví dụ thực tế.
6. Tìm hình ảnh, miêu tả liên quan nội dung tiếng anh.
7. Đọc `Quy ước > Chung`, `Quy ước > Mẫu đầu ra` Trả kết quả cho người dùng.

## Quy ước

### Chung

- Sử dụng chuẩn Anh-Anh.
- Hình ảnh, miêu tả phải gần đúng với nội dung tiếng anh.
- Bổ sung thêm in đậm, in nghiêm, hoặc những cách khác giúp phân biệt từ tiếng anh, tiếng việt, phiên âm cho dễ nhìn.

### Mẫu đầu ra

```md
**Từ điển**

<Hình ảnh>

<Miêu tả>

**Chi tiết**

| Danh mục  | Nội dung   |
| --------- | ---------- |
| Ngữ nghĩa | <Nội dung> |
| Phát âm   | <Nội dung> |
| Ngữ pháp  | <Nội dung> |
| Cách dùng | <Nội dung> |
```

**Quy tắt điền nội dung.**

- Mục `Cách dùng`:
  - Tối đa 5 ví dụ `Cách dùng` trong thực tế kèm giải thích.
  - Cung cấp đầy đủ giải thích về cách dùng, ví dụ tiếng Anh, tiếng Việt và phiên âm quốc tế (IPA).
  - Cách dùng có đánh dấu chủ từ, vị ngữ, tân ngữ, giới từ, trợ từ,.v.v. Ví dụ:
    ```md
    **Giải thích:** Dùng để chỉ định dạng tệp .txt hoặc .jsonl chỉ chứa ký tự thô, không kèm định dạng.
    **Ví dụ:** "Save(v) the log data(s) as(o) a plaintext file(o)."
    **Phiên âm:** /seɪv ðə lɒɡ ˈdeɪ.tə əz ə ˈpleɪn.tekst faɪl/
    **Dịch nghĩa:** Hãy lưu dữ liệu nhật ký dưới dạng tệp văn bản thuần túy.
    ```
