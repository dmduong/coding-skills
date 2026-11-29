---
name: docs-to-code
description: Chuyển wiki API thành mã NestJS, toàn bộ hoặc theo tầng DTO, RO, exception, repository, service, controller, module. Dùng khi gọi "/docs-to-code", yêu cầu docs to code, generate code from a wiki, hoặc tạo một phần từ wiki.
argument-hint: Cung cấp wiki (path, attachment hoặc nội dung) và phạm vi nếu không tạo toàn bộ API.
---

# Docs to Code

Một skill trực tiếp thực hiện toàn bộ workflow; không gọi skill con.

1. Đọc wiki được cung cấp; nếu thiếu, hỏi người dùng. [`assets/docs-template.md`](./assets/docs-template.md) là mẫu tham khảo, chỉ đọc khi cần đối chiếu cấu trúc.
2. Đọc và thực hiện [`rules/workflow.md`](./rules/workflow.md): khảo sát phần liên quan, đối chiếu tính nhất quán của wiki, xác định và nêu chế độ chạy trước khi sinh code, xác nhận khi cần, sau đó thực hiện trong phạm vi yêu cầu. Mặc định là toàn bộ API; nếu chỉ yêu cầu một phần, không tạo các tầng khác ngoài phụ thuộc bắt buộc đã thống nhất.
3. Phạm vi có thể gồm DTO, RO, exception mapping, repository, service, controller và module. Không tạo entity/schema, migration, hạ tầng hay dịch vụ dùng chung mới. Nếu phần cần thiết chưa có, báo người dùng và hỏi trước khi mở rộng phạm vi.
4. Với toàn bộ API, xử lý theo thứ tự DTO → RO → exception → repository → service → controller → module. Bỏ qua tầng không dùng theo tài liệu. Khi đồng bộ, chỉ xử lý các tầng bị ảnh hưởng trong phạm vi và danh sách thay đổi đã xác nhận; giữ cùng thứ tự. Kiểm tra phụ thuộc của mỗi tầng trước khi sửa.
5. Chỉ đọc convention tương ứng với tầng cần xử lý:

   | Tầng | Convention |
   | --- | --- |
   | DTO | [DTO](./references/dto.conventions.md) |
   | Controller | [Controller](./references/controller.conventions.md) |
   | Repository | Khảo sát repository tương tự; thêm [TypeORM](./references/orm-typeorm.conventions.md) chỉ khi đã xác minh dự án dùng TypeORM |
   | Service | [Service](./references/service.conventions.md); thêm [TypeORM](./references/orm-typeorm.conventions.md) chỉ khi đã xác minh dự án dùng TypeORM |
   | RO/Exception | [RO/Exception](./references/ro-exception.conventions.md) |

   [Ví dụ TypeORM](./assets/orm-typeorm.templates.md) chỉ đọc khi cần, sau khi xác minh ORM và driver tương ứng.

   Repository và module chưa có convention riêng trong skill: khảo sát 2–3 ví dụ tương tự trong dự án, đăng ký provider/entity hiện có theo đúng module pattern, và không suy đoán ORM.

6. Hoàn tất và báo cáo theo workflow, bao gồm kiểm tra, phần còn thiếu và snapshot/manifest khi đủ điều kiện. Không cập nhật baseline toàn API khi chỉ xử lý một phần.
