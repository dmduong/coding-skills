# Controller từ Endpoint

Áp dụng [workflow](../rules/workflow.md). Dựa vào `Endpoint`, `Header`, `Request` và `Response > Success`; nếu DTO cần thiết chưa có, báo và hỏi trước khi mở rộng phạm vi tạo DTO.

## Route và request

- Route thực tế phải khớp Method và Path đầy đủ của wiki sau khi xét global prefix, ngoại lệ prefix và prefix Controller. Chuyển biến path của wiki sang cú pháp dự án. Nếu không rõ cách kết hợp prefix hoặc route xung đột, hỏi; không đổi hợp đồng. Đảm bảo route tĩnh không bị route động che khuất.
- Nhận body, query, path, header và file theo nội dung wiki và cơ chế đã xác minh. Chỉ đọc header trong handler khi nghiệp vụ cần; xác minh header bắt buộc được middleware, guard hoặc pipe kiểm tra. Nếu chưa có cơ chế phù hợp, hỏi.
- Handler ủy quyền nghiệp vụ cho Service; dùng response serializer theo dự án. Đăng ký Controller và dependency theo cấu trúc dự án, giữ các handler hiện có.
- Status thực tế khớp `Response > Success`; với 204 không trả body. Kiểm tra cấu hình mặc định NestJS trước khi đặt status.

## Phân quyền

Kiểm tra guard toàn cục, guard tại class/handler và metadata thực sự được guard sử dụng:

| `Roles` trong wiki | Kiểm tra |
| --- | --- |
| Public | Không có guard áp dụng hoặc có cơ chế bỏ qua guard hoạt động. |
| Authenticated | Guard thực sự từ chối request thiếu xác thực, kể cả khi không có metadata role. |
| Danh sách role | Guard/decorator và role được xác minh đúng; hỏi nếu chưa có role hoặc mapping không rõ. |

Không giả định endpoint public hoặc guard toàn cục đã bảo vệ endpoint. Nếu không xác minh được cơ chế, dừng và hỏi; không tạo guard/decorator mới theo workflow.
