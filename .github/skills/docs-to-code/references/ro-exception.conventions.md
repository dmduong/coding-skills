# RO và Exception từ Response

Áp dụng [workflow](../rules/workflow.md). Dùng `Response > Success` và `Response > Error`; nếu cần kết nối Service mà Service chưa có, báo và hỏi trước khi mở rộng phạm vi.

## Response

- Bảng `Property` trong `Success` xác định body, kiểu và tên field; không suy đoán shape từ ví dụ. Với 204 hoặc không có property, không tạo RO hay body.
- Dùng response class, serializer hoặc object tường minh theo dự án; kết quả JSON cuối cùng phải đúng wiki, kể cả object lồng nhau và wrapper hiện có, không lộ field khác. Với `class-transformer` và `excludeExtraneousValues`, khai báo `@Expose()` cho field được phép và xử lý kiểu lồng nhau phù hợp.
- Kiểu, tính optional và nullable theo hợp đồng; xác minh kiểu ID và cách serialize ngày giờ. Không thêm input validator cho response.

## Exception

- Đối chiếu từng lỗi wiki với bước ở `Raised at`, status, thông báo và body cuối qua exception/filter; dùng chính sách lỗi tại mục 4 của workflow. Nếu body hoặc mapping chưa rõ, hỏi. Báo các `throw` thừa, không tự xóa.
- Với validation, xác minh shape response thực tế của pipe; nếu cần thay đổi cấu hình toàn cục để khớp wiki, hỏi trước và báo ảnh hưởng.
- Nếu wiki yêu cầu lỗi trùng, xác minh unique constraint và xử lý lỗi driver tương ứng cả khi có request đồng thời; giữ nguyên các lỗi khác. Dùng helper sẵn có, hỏi trước khi tạo helper mới. Ví dụ MySQL/TypeORM: [duplicate key](../assets/orm-typeorm.templates.md#duplicate-key).
