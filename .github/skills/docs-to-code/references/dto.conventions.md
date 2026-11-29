# DTO từ Request

Áp dụng [workflow](../rules/workflow.md), kể cả quy tắc phạm vi và cập nhật. Dùng quy ước DTO và validation đã xác minh trong dự án.

- Ánh xạ `Path Variables`, `Query Params`, `Body (Raw)` và `Body (Form data)` có dữ liệu vào các input tương ứng; không tạo DTO cho section không dùng. Suy ra tên và vị trí theo dự án.
- Mỗi field cần đủ thông tin về kiểu, tính bắt buộc và ràng buộc; nếu mơ hồ, hỏi. Không suy ra ràng buộc từ JSON ví dụ. Giữ nguyên tên field; nếu mâu thuẫn với hợp đồng dự án, hỏi.
- Validation phải thực sự được áp dụng cho endpoint và phản ánh đúng hợp đồng, kể cả object/array lồng nhau. Phân biệt field vắng mặt, `null` và chuỗi rỗng; với `class-validator`, `@IsOptional()` bỏ qua cả `null` và `undefined`. Chỉ trim khi wiki yêu cầu chuẩn hóa, không thay việc từ chối khoảng trắng bằng trim.
- Với form data, chuyển kiểu số/boolean theo hợp đồng đã xác nhận trước validation; không dùng `Boolean('false')`. Field file được nhận bằng cơ chế upload của dự án, không dùng validator DTO thông thường; nếu chưa có cơ chế phù hợp, hỏi. Nếu cả raw và form đều có dữ liệu, hỏi cách hỗ trợ.
- Quy tắc cần truy vấn database, như tính duy nhất, thuộc nghiệp vụ Service. Nếu wiki quy định thông báo validation, giữ nguyên và đối chiếu response thực tế với filter/pipe của dự án.
