# docs-to-code

Skill này trực tiếp chuyển wiki API thành mã NestJS, toàn bộ hoặc theo từng tầng: DTO, RO, exception mapping, repository, service, controller và module.

- Điểm vào và lựa chọn tài liệu theo phạm vi: [SKILL.md](./SKILL.md)
- Rule dùng chung: [rules/workflow.md](./rules/workflow.md)
- Convention theo tầng trong `references/`; mẫu wiki và ví dụ tùy chọn trong `assets/`.

Skill khảo sát source, cấu hình và hướng dẫn dự án theo nhu cầu API, không yêu cầu profile tự tạo. Quy ước dự án hợp lệ được ưu tiên; khi có lỗi khách quan, mâu thuẫn với wiki hoặc thay đổi ảnh hưởng client, xử lý theo [workflow](./rules/workflow.md).

## Hướng dẫn cách sử dụng

1. Đính kèm wiki (file/path/nội dung) trong phiên chat.
2. Gửi yêu cầu bằng một trong các câu lệnh sau:

- Chạy toàn bộ flow:
  - `Convert this wiki to complete code`
  - `Generate full code from this wiki`
- Chỉ tạo DTO:
  - `Create a DTO from this wiki`
- Chỉ tạo Controller:
  - `Create a controller from this wiki`
- Chỉ tạo Service:
  - `Create a service from this wiki`
- Chỉ tạo Repository:
  - `Create a repository from this wiki`
- Chỉ cập nhật Module:
  - `Register this API in its module`
- Chỉ tạo RO/Exception:
  - `Create an RO and exception mapping from this wiki`

Lưu ý:
- Với yêu cầu đầy đủ, `docs-to-code` xử lý lần lượt DTO → RO → exception → repository → service → controller → module, bỏ qua phần tài liệu ghi `None` hoặc `Not used`.
- Nếu prompt chỉ yêu cầu một phần, skill chỉ xử lý tầng tương ứng và phụ thuộc bắt buộc đã thống nhất.
- Trước khi sinh code, skill kiểm tra tính nhất quán giữa endpoint, request, processing flow, entity/schema, lỗi và response. Hành vi theo yêu cầu người dùng rồi đến wiki; cách viết theo convention dự án đã xác minh.
- Không tạo entity/schema, migration, hạ tầng, dịch vụ dùng chung, guard hay decorator phân quyền mới. Nếu thiếu thành phần bắt buộc, skill báo và hỏi trước khi mở rộng phạm vi.
- Sau khi thực hiện, skill báo file thay đổi, truy vết Step/lỗi đến code và kết quả build/lint/test liên quan.

## Template wiki

Sử dụng mẫu [`assets/docs-template.md`](./assets/docs-template.md) đi kèm skill. Trong `Processing Flow > Detail`, mỗi bước được thu gọn trong một khối `<details>`; số bước và hành động hiển thị trong `<summary>`, còn `Next` và các trường khác nằm trong nội dung có thể mở rộng.

## Cách hoàn thiện wiki

Hãy viết wiki như một đặc tả đủ rõ để một người chưa biết nghiệp vụ có thể triển khai API mà không phải tự đoán. Ưu tiên diễn đạt bằng ngôn ngữ tự nhiên, hướng tới nghiệp vụ; chỉ dùng tên field, bảng, mã enum, hàm và giá trị kỹ thuật khi cần xác định chính xác dữ liệu hoặc liên kết với code. Dùng dữ liệu giả hoặc placeholder trong ví dụ; không đưa token, mật khẩu, thông tin cá nhân hay secret thật vào tài liệu.

### Điền các section chung

| Section | Cách điền |
| --- | --- |
| `Purpose` | Mô tả ngắn gọn API làm gì. Nội dung này cũng được dùng làm Swagger summary. |
| `Endpoint` | Ghi HTTP method, path đầy đủ theo quy ước dự án, và role được phép gọi. Nêu rõ `Public` hoặc `Authenticated` nếu không phải danh sách role cụ thể. |
| `Header` | Liệt kê header bắt buộc/tùy chọn và giá trị/định dạng cần gửi. Không ghi giá trị bí mật thật. |
| `Request` | Liệt kê mọi path param, query param và body field trong bảng gồm tên field và mô tả bằng ngôn ngữ tự nhiên. Mô tả phải cho biết ý nghĩa, kiểu dữ liệu, field bắt buộc hay tùy chọn, cùng giới hạn/format/range/enum nếu có. Với object/array lồng nhau, mô tả từng field con và kiểu phần tử. |
| `Processing Flow > Entity/Schema` | Liệt kê từng bảng/entity API đọc hoặc ghi, vai trò `read`, `write`, hoặc `read + write`, và liên kết schema/entity thật nếu có. Tên bảng phải đủ để đối chiếu với field trong Detail. |
| `Response > Success` | Ghi status và mô tả thành công; bên dưới liệt kê chính xác shape trả về, kiểu và ý nghĩa từng property. Nếu không có body, nói rõ. |
| `Response > Error` | Mỗi lỗi có status, mã/thông báo chính xác và step gây lỗi trong `Raised at`. Mỗi mã xuất hiện ở `On failure` phải khớp dòng trong bảng này. |

Mô tả field nên viết thành câu tự nhiên, không tách kiểu, tính bắt buộc và ràng buộc thành các cột riêng. Ràng buộc phải đo được, ví dụ “từ 1 đến 10 ký tự”, “ISO 8601”, “một trong `A`, `B`”, thay vì “hợp lệ” hoặc “đúng định dạng”. Nếu kiểu dữ liệu, tính bắt buộc, quy tắc nghiệp vụ, giá trị enum, cách xử lý bản ghi không tồn tại, hoặc trạng thái thành công chưa rõ, hãy xác nhận với người có thẩm quyền trước khi ghi; không để người triển khai tự suy diễn.

### Viết `Processing Flow > Detail`

Mỗi khối `<details>` là đúng một bước trong luồng. `Step [step_no]` phải duy nhất; có thể dùng nhãn như `x`, `x1` cho bước chuẩn bị. `Action` là một trong các loại ở bảng dưới. Các bước runtime nối theo `Next`; các bước chạy song song phải ghi rõ chúng bắt đầu cùng lúc và cùng hội tụ về bước kế tiếp. Nhánh phải ghi điều kiện và đích đến rõ ràng.

| Action | Dùng để mô tả | `Output` thường dùng | Điều cần nêu trong `Details` |
| --- | --- | --- | --- |
| `Find` | Đọc một hay nhiều bản ghi; không tự xác nhận điều kiện nghiệp vụ ngoài điều kiện truy vấn. | Tên biến chứa Entity, danh sách Entity, hoặc kết quả truy vấn có shape được mô tả. Dùng đúng tên này ở các bước sau. | Bảng/Target, điều kiện lọc, join/quan hệ cần dùng, field cần lấy, thứ tự/phân trang nếu có, và cách biểu diễn kết quả không tìm thấy. |
| `Check` | Kiểm tra giá trị đã có từ request hoặc Output bước trước; không tạo/cập nhật/xóa dữ liệu. | Thường là `-` nếu chỉ kiểm tra; nếu bước tạo giá trị mới, ghi tên và kiểu/ý nghĩa giá trị đó. | Điều kiện chính xác, trường hợp đạt/không đạt và mã lỗi cho trường hợp không đạt. Không dùng `Check` để ngầm thêm quy tắc chưa nêu. |
| `Create` | Tạo bản ghi mới. | Tên biến chứa bản ghi đã tạo nếu bước sau cần ID/default/generated fields; nếu không cần kết quả, `-`. | Target và ánh xạ từng cột sang input/Output trước đó/hằng số đã xác nhận. Nêu rõ transaction nếu bắt buộc. |
| `Update` | Sửa bản ghi đã xác định. | Bản ghi đã cập nhật nếu bước sau dùng; nếu không, `-`. | Cách xác định bản ghi đích, các field được sửa và giá trị mới; nêu điều kiện không tìm thấy hoặc không cập nhật nếu có. |
| `Delete` | Xóa bản ghi đã xác định. | `-` nếu không dùng kết quả; nếu có, nêu rõ giá trị trả về. | Cách xác định bản ghi và loại xóa nếu nghiệp vụ yêu cầu (soft/hard); không để người triển khai tự chọn. |
| `Compute` | Tính/chuyển đổi dữ liệu bằng biểu thức, thư viện hoặc helper đã có; không tự ghi database. | Tên biến chứa kết quả và kiểu/format, hoặc `-` nếu không có kết quả cần dùng tiếp. | Công thức, input, quy tắc làm tròn/format/timezone nếu liên quan và cách xử lý lỗi. |
| `Call` | Gọi service nội bộ hoặc hệ thống bên ngoài. | Tên biến chứa kết quả trả về nếu bước sau dùng; nếu call chỉ gây side effect, `-`. | Service/operation, tham số, kết quả mong đợi, side effect và lỗi cần ánh xạ. Không ghi secret/URL nhạy cảm trực tiếp. |
| `Create helper` | Hướng dẫn tạo helper dùng chung khi chưa có helper phù hợp; đây là thay đổi mã nguồn, không phải thao tác lúc API chạy. | Tên helper cần tạo. | File/Target, chữ ký, kiểu input/output và thuật toán. Đặt trước bước runtime đầu tiên sử dụng helper; không mô tả lại việc chạy helper ở bước này. |
| `Return` | Hoàn tất và trả response API. | Thường là `-`; shape response được khai báo ở `Response > Success`. | Giá trị/field trả về và cách map từ các Output trước đó; phải khớp bảng Success. |

`Target` cần chỉ rõ bảng, biến, helper hoặc service bị tác động. Trong `Details`, ưu tiên mô tả bằng câu văn tự nhiên; không cần viết biểu thức gán hoặc tên property có dấu chấm nếu có thể nói rõ ý nghĩa như “tên tài liệu trong yêu cầu”. Giữ nguyên tên kỹ thuật khi chúng giúp định danh chính xác field, helper, bảng hoặc mã nghiệp vụ; tránh biến cả phần mô tả thành giả mã. Mô tả phải đủ cụ thể để phân biệt điều kiện đọc với điều kiện kiểm tra nghiệp vụ, và nêu ánh xạ dữ liệu khi có ghi. `Output` là tên kết quả dùng trong bước sau, không phải tên hành động; không tạo Output mới nếu thao tác không trả dữ liệu cần dùng. Dùng `-` khi không có output runtime.

`Next` là số/nhãn step tiếp theo, `-` nếu kết thúc. Với nhánh, ghi điều kiện và step đích cho từng trường hợp. Với các bước song song, ghi rõ bước nào chạy song song và bước nào chờ tất cả hoàn tất; không dùng thứ tự liệt kê để ngầm thể hiện song song.

`On failure` là mã lỗi phát sinh nếu thao tác của step thất bại; ghi `-` chỉ khi step không có lỗi cần ánh xạ. Bổ sung cùng mã và HTTP status vào `Response > Error`; `Raised at` phải liệt kê step tương ứng. Không dùng mã lỗi để mô tả kết quả nghiệp vụ bình thường như “không có dữ liệu” trừ khi wiki quy định rõ đó là lỗi.

#### Ví dụ: Find rồi Check

```html
<details>
  <summary>Step 1: Find</summary>

- **Target:** user
- **Details:**
  - Tìm user có `user.id` bằng `path.id`.
- **Output:** user
- **Next:** 2
- **On failure:** ERR_USER_LOOKUP_FAILED

</details>

<details>
  <summary>Step 2: Check</summary>

- **Target:** user
- **Details:**
  - Xác nhận `user` tồn tại và `user.status` bằng trạng thái đã được định nghĩa là ACTIVE.
  - Nếu không đạt, trả lỗi `ERR_USER_NOT_ACTIVE`.
- **Output:** -
- **Next:** 3
- **On failure:** ERR_USER_NOT_ACTIVE

</details>
```

Trong ví dụ, Find chịu trách nhiệm truy vấn và đặt kết quả vào `user`; Check dùng đúng Output đó để kiểm tra nghiệp vụ. Các mã lỗi chỉ là ví dụ định dạng: trước khi dùng trong wiki thật, phải xác nhận mã, status và ý nghĩa; liệt kê chúng trong `Response > Error`.

## Chạy lần đầu và chạy lại (đồng bộ)

Skill tự xác định và báo chế độ trước khi sinh code. Khi đồng bộ, skill hiển thị khác biệt và hỏi **Áp dụng** hoặc **Hủy**; các thay đổi thủ công không liên quan được giữ nguyên. Quy trình đầy đủ, bao gồm đồng bộ không baseline và xử lý code bị lệch, ở mục 5 của [rules/workflow.md](./rules/workflow.md).

### Kiểm tra wiki bằng script

Script nằm trong `scripts/check-wiki.js` tương đối với thư mục chứa `SKILL.md` của skill, bất kể skill được cài trong `.github`, `.claude`, `.agents` hay vị trí khác. Từ gốc dự án, chạy lệnh sau sau khi thay placeholder bằng đường dẫn tuyệt đối tới script:

```sh
node "<đường-dẫn-tuyệt-đối-tới-script>" "docs/create-document.md"
```

Script kiểm tra wiki với snapshot và manifest tại `.docs-to-code/generated/` và `.project-profile/generated/`. Thêm `--baseline-dir <thư-mục>` cho mỗi vị trí baseline khác cần kiểm tra. Kết quả JSON có `status`: `unchanged`, `changed`, `no-baseline` hoặc `error` (mã thoát 1). Script không sửa file; agent vẫn đánh giá ý nghĩa của khác biệt và phạm vi code bị ảnh hưởng. So sánh dùng SHA-256 nội dung UTF-8 sau khi đổi CRLF thành LF và bỏ space/tab cuối mỗi dòng; các thay đổi định dạng khác vẫn được báo là `changed`.

### Snapshot và manifest

- Snapshot và manifest mới lưu tại `<gốc dự án>/.docs-to-code/generated/`; commit cùng repo. Không cần skill hoặc file profile.
- Snapshot và manifest toàn API chỉ được ghi sau khi hoàn tất và đối chiếu mọi tầng liên quan, nếu người dùng không hủy. Chạy một phần không tạo hoặc cập nhật baseline toàn API; không sửa tay hai file này.
- Baseline cũ tại `.project-profile/generated/` vẫn được đọc và cập nhật tại chỗ khi nhận diện duy nhất; không tự di chuyển hay xóa. Nếu trùng hoặc không rõ, hỏi người dùng.
- Thiếu một trong hai file snapshot/manifest là lỗi baseline; script không tự coi đó là "đồng bộ không baseline".
