# TypeORM

Chỉ áp dụng khi đã xác minh TypeORM từ dependency và source; với ORM khác theo dự án. Xem [ví dụ TypeORM](../assets/orm-typeorm.templates.md) khi cần.

- Tìm Entity và lấy property, quan hệ, kiểu và ràng buộc từ source, không suy đoán tên property từ tên cột wiki. Với soft-delete hoặc trạng thái hoạt động, theo hành vi dự án và hỏi nếu wiki chưa rõ.
- Tái sử dụng Repository và API phù hợp phiên bản TypeORM đang dùng. Chọn truy vấn, `save` hoặc `insert` theo kết quả, lifecycle, cascade và behavior thực tế; không giả định `insert` trả Entity hay generated ID luôn có sẵn. Với QueryBuilder, truyền giá trị qua parameters.
- Khi có transaction, mọi thao tác thuộc transaction phải dùng cùng manager/context; xem quy tắc ranh giới và lỗi trong [Service](./service.conventions.md#transaction). Không giả định mã lỗi database của driver khác là MySQL `ER_DUP_ENTRY`.
