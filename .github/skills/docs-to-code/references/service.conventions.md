# Service từ Processing Flow

Áp dụng [workflow](../rules/workflow.md). Kiểm tra DTO, Controller và model/schema cần dùng; nếu thiếu phụ thuộc, báo và hỏi trước khi mở rộng phạm vi. Không tạo Entity hay migration.

## Luồng và dữ liệu

- Thực hiện `Processing Flow > Detail` theo `Target`, `Details`, `Output`, `Next` và `On failure`; giữ đúng nhánh, thứ tự và các bước song song được nêu. Ánh xạ output giữa các bước, không nhầm kết quả truy vấn với kiểm tra nghiệp vụ. Nhận diện các định dạng wiki cũ theo workflow; hỏi khi action hoặc hành vi không rõ.
- `Create helper` chỉ hướng dẫn thay đổi mã nguồn, không phải thao tác runtime hay lỗi HTTP. Tái sử dụng helper phù hợp; nếu cần tạo, `Target` và `Details` phải đủ để xác định vị trí, chữ ký và hành vi trước bước sử dụng.
- Xác minh ORM/driver, model, property và Repository từ source trước khi thao tác. Với TypeORM, đọc [convention TypeORM](./orm-typeorm.conventions.md); ORM khác theo dự án. Điều kiện và payload chỉ dùng field có trong model. Tái sử dụng helper và dependency hiện có.
- Với mã/trạng thái nghiệp vụ đã xác nhận, tái sử dụng enum/constant phù hợp; nếu thiếu, thêm vào nơi dùng chung phù hợp. Hỏi khi mapping, giá trị hay vị trí chưa rõ; không tự đoán.
- Chữ ký và dependency phải khớp Controller và module. Nếu flow cần người dùng hiện tại, dùng cơ chế dự án đã xác minh; nếu không rõ, hỏi.

## Transaction

Chỉ dùng transaction khi wiki hoặc người dùng yêu cầu rõ; nếu có nhiều bước ghi mà yêu cầu nhất quán chưa rõ, hỏi. Các bước đọc/kiểm tra cần nhất quán với ghi phải dùng cùng transaction context với isolation/locking phù hợp; hỏi khi ranh giới hoặc điều kiện cạnh tranh không rõ. Mọi thao tác ghi thuộc transaction dùng cùng context. Khi lỗi, rollback và giữ lỗi gốc; báo lỗi rollback, giải phóng tài nguyên và không trả thành công giả.

Database rollback không hoàn tác side effect ngoài database. Khi cần, hỏi về thứ tự, compensation và retry thay vì giả định tính nguyên tử.

## Xử lý lỗi

Đối chiếu `On failure` với `Response > Error` và `Raised at`, giữ đúng status và thông báo, áp dụng chính sách lỗi tại mục 4 của workflow. Nếu mâu thuẫn, hỏi. Chọn exception theo cơ chế dự án và xác minh body cuối qua filter; giữ cause hoặc log theo dự án khi ánh xạ lỗi. Không nuốt lỗi hay log dữ liệu nhạy cảm. Chi tiết validation và duplicate key: [RO/Exception](./ro-exception.conventions.md).

## Giá trị trả về

Bước `Return` phải tạo đúng property và giá trị của `Response > Success`, kể cả object lồng nhau, không lộ field nội bộ. Dùng serializer/wrapper được xác minh của dự án hoặc map object tường minh; không tự thêm dependency.
