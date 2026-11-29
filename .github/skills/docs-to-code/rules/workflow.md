# Quy trình sinh NestJS REST API (đọc trước mọi bước)

Quy trình này không yêu cầu hoặc đọc profile tự tạo. Khảo sát dự án theo nhu cầu của API và dùng quy ước đã xác minh. Ví dụ chỉ minh họa, không chứng minh dự án có một thư viện hay thành phần cụ thể.

## 1. Khảo sát và lựa chọn quy tắc

1. Xác định ứng dụng NestJS chứa endpoint; với monorepo, chọn đúng ứng dụng theo wiki và cấu trúc source, hỏi nếu không rõ. Đọc các hướng dẫn dự án áp dụng, `package.json`, cấu hình TypeScript, bootstrap, module đích và 2–3 endpoint tương tự khi có.
2. Tìm theo nhu cầu wiki: DTO và validation pipe; Controller, global prefix và route; guard toàn cục (`APP_GUARD`, `useGlobalGuards`), guard/decorator trên class và handler, metadata và role; Service, repository, Entity/ORM, transaction; exception filter, hằng số lỗi, response serializer/wrapper và Swagger. Lần theo import, provider và cách đăng ký để xác nhận thành phần thực sự được sử dụng và có hiệu lực; không suy ra từ tên file, dependency hay một ví dụ đơn lẻ.
3. Ghi bằng chứng đường dẫn/symbol và quyết định tạm thời cho đúng các tầng cần xử lý. Không ghi profile hoặc cấu hình mới.
4. Hành vi API theo thứ tự ưu tiên: yêu cầu người dùng → wiki → code hiện có. Cách viết theo thứ tự: yêu cầu người dùng → quy ước dự án đã xác minh → code hiện có → mặc định của skill. Giữ nguyên hợp đồng đang chạy; nếu wiki yêu cầu đổi hợp đồng, hoặc có mâu thuẫn chưa thể giải quyết an toàn, nêu rõ ảnh hưởng và hỏi trước khi sửa.
5. Phong cách, tên và kiến trúc khác mặc định không tự động là sai. Nếu có lỗi khách quan kiểm chứng được, nêu bằng chứng và chỉ áp dụng cách đúng trong phạm vi thay đổi; không sửa lỗi cũ không liên quan. Nếu lựa chọn ảnh hưởng bảo mật, hợp đồng API/client hoặc cấu hình chung, hỏi trước.
6. Wiki thiếu hành vi, có mâu thuẫn nội bộ, nhiều cách cùng hợp lý hoặc không xác định được bảo mật: nêu điểm chưa rõ và hỏi; không đoán. Đặc biệt, không tạo endpoint thiếu xác thực/phân quyền theo wiki hoặc giả định endpoint public. Khi không có quy ước và lựa chọn không ảnh hưởng hợp đồng/bảo mật, dùng mặc định mục 2.

### 1.1. Đối chiếu wiki trước khi sinh code

Mỗi API phải có `Purpose`, `Endpoint`, `Request`, `Processing Flow` và `Response`. `Header` là tùy chọn. Nếu mục/tiểu mục ghi `None` hoặc `Not used`, không sinh DTO, xử lý hay code tương ứng cho mục đó.

Trước khi lập kế hoạch file và sửa code, đối chiếu các điều sau; báo cụ thể điểm thiếu/mâu thuẫn và hỏi nếu nó làm thay đổi hành vi:

- Mỗi `{param}` trong path có mô tả ở `Path Variables` và ngược lại; JSON mẫu khớp tên và kiểu field trong bảng Request.
- Header bắt buộc và `Content-Type` có cơ chế kiểm tra hiệu lực đã xác minh; header tùy chỉnh được đọc ở đúng tầng nếu nghiệp vụ cần.
- Roles xác định được cơ chế xác thực/phân quyền hiện có.
- Mọi step `Next` đi đến step tồn tại; các nhánh thành công kết thúc ở `Return`, nhánh lỗi ánh xạ rõ tới lỗi đã khai báo; không có step mồ côi hoặc nhánh thiếu đích.
- Mọi `Target` có trong `Entity/Schema` hoặc là request/output/helper/service đã được định nghĩa; quyền read/write khớp thao tác.
- Mọi mã `On failure` được khai báo trong `Response > Error` với đúng `Raised at`, và mọi lỗi trong bảng Error được step phát ra.
- Mỗi `Output` được tạo trước khi step khác sử dụng; property và status trong `Response > Success` khớp với request/output và response dự kiến.
- Tên bảng, cột và quan hệ được đối chiếu với entity/schema thật trong repository. Không tạo entity/schema mới để hợp thức hóa wiki.

Lập kế hoạch ngắn gọn các file sẽ tạo/sửa và giả định sau khi khảo sát, trước khi sinh code. Hỏi trước nếu thiếu thông tin, cần tạo thành phần ngoài phạm vi, hoặc cần thay đổi hợp đồng; nếu không, tiếp tục trong phạm vi đã yêu cầu.

## 2. Mặc định NestJS REST khi dự án chưa có quy ước

- Suy ra Module, Controller và Handler từ Method + Path và source; hỏi nếu chưa rõ. Giữ nguyên path, tên field và status wiki; không đổi hợp đồng chỉ để hợp style REST.
- Ưu tiên `class-validator`/`class-transformer` và `ValidationPipe` nếu đã cài và cấu hình; dùng cơ chế tương đương nếu dự án có. Thiếu dependency hoặc validation cần thiết thì dừng, báo và hỏi; không tự cài hay sửa cấu hình toàn cục.
- Response chỉ chứa trường wiki cho phép, không lộ field nhạy cảm; dùng response DTO/serializer đã có hoặc dựng object tường minh. Nếu dự án dùng `class-transformer`, có thể dùng `@Expose()` và `plainToInstance(..., { excludeExtraneousValues: true })`; không bắt buộc thư viện này.
- Dùng `HttpException` hoặc exception NestJS phù hợp nếu dự án không có cơ chế lỗi riêng; status và thông báo theo wiki. Dùng enum/constant hiện có khi phù hợp. Không tự tạo cấu trúc lỗi, wrapper hay thư viện mới.
- Dùng ORM/model và repository pattern hiện có. Chỉ thêm custom repository khi dự án đã dùng mẫu đó hoặc truy vấn thực sự phức tạp; không tạo repository trùng lặp cho thao tác đơn giản.
- Không mặc định ORM, driver, auth, guard, transaction hay đường dẫn common. TypeORM chỉ dùng khi source/dependency xác nhận; ORM khác theo cách đang dùng trong dự án, nếu không đủ bằng chứng thì hỏi.

## 3. Quy tắc riêng của skill (không phụ thuộc dự án)

- Một wiki = một API = một handler. Không tự thêm field, bước, điều kiện, transaction hay Swagger decorator mà wiki hoặc dự án không yêu cầu.
- Không suy đoán ràng buộc, thông báo hoặc cấu hình mà wiki không nêu; hỏi người dùng. Giữ nguyên thông báo lỗi của wiki, từng ký tự.
- Trong `Processing Flow > Detail`, nhận diện từng bước bằng mỗi khối `<details>`; theo template hiện tại, lấy số bước và `Action` từ `<summary>` theo mẫu `Step [step_no]: [action_step]`, và lấy `Target`, `Details`, `Output`, `Next`, `On failure` từ phần nội dung của khối. Để tương thích, vẫn đọc wiki cũ có `Step: [step_no] | Action: [action_step] | Next: [next_step]` trong `<summary>` hoặc tiêu đề `#### Step <N>: <Action>`.
- `Create helper` là thay đổi mã nguồn, không phải bước runtime.
- Không hard-code secret, thời hạn token hay URL; dùng cấu hình dự án.
- Không log hoặc trả về mật khẩu, token, field nội bộ. Dùng thư viện băm mật khẩu và luồng xác thực đã có; không tự viết cơ chế mã hóa/xác thực.
- Không nuốt lỗi, không trả về thành công giả.
- Không thêm dependency khi chưa được đồng ý. Thiếu thư viện thì ghi vào báo cáo và hỏi.
- Không tạo Entity/schema, migration, hạ tầng, dịch vụ dùng chung, guard hay decorator phân quyền mới; thiếu thì nêu và hỏi trước khi mở rộng phạm vi. Repository, service, controller, module, DTO, RO và exception mapping thuộc phạm vi khi được yêu cầu hoặc là phụ thuộc đã thống nhất.
- Không sửa file wiki. Không ghi đè code hoặc handler đã có khi chưa hỏi (ngoại lệ: phạm vi thay đổi người dùng đã xác nhận ở chế độ ĐỒNG BỘ, mục 5). Có thể patch tối thiểu module hiện có để đăng ký controller/provider cần thiết; nếu handler cùng method + path hoặc file cần sửa ngoài tích hợp module đã tồn tại, hỏi trước.
- Thêm/cập nhật test tập trung cho hành vi mới và các trường hợp lỗi liên quan khi có test phù hợp. Tự chạy build, lint và test liên quan bằng script/công cụ sẵn có; không cần hỏi trước. Chọn lệnh ít tác động nhất: tránh chạy script lint có `--fix` trên toàn repository nếu có thể lint riêng file đã đổi.
- Không tự tải hay cài công cụ. Nếu lệnh kiểm tra thiếu dependency, báo rõ và chỉ khôi phục/cài sau khi thay manifest hoặc khi người dùng đồng ý.
- Cập nhật tài liệu API khi hành vi bên ngoài thay đổi; ví dụ không chứa secret hay dữ liệu thật.

### Báo cáo hoàn tất

Báo file đã tạo/sửa, giả định và điểm tài liệu còn thiếu/mâu thuẫn, phần chưa làm, cùng các lệnh build/lint/test đã chạy và kết quả. Kèm bảng truy vết từng Step/lỗi từ wiki đến file và method tương ứng; nếu kiểm tra không chạy được, nêu rõ lý do.

## 4. Thông báo và mã lỗi (chính sách của skill)

Trước `throw` đầu tiên, khảo sát exception/filter và 2–3 ví dụ tương tự. Dùng lại enum/constant và hình dạng lỗi của dự án khi có; nếu không có, dùng exception NestJS với thông báo chính xác từ wiki. Không tạo enum hoặc thư mục chung chỉ vì skill yêu cầu.

| Tình huống | Hành động |
| --- | --- |
| Có đúng một enum phù hợp | Thêm member mới vào cuối, theo định dạng key/value hiện có; không sửa hay sắp xếp lại member cũ |
| Có cặp enum mã + nội dung | Thêm vào **cả hai**, theo cặp mà các `throw` hiện có dùng |
| Có nhiều enum, không rõ | Hỏi người dùng chọn |
| Không có enum nào | Dùng thông báo wiki trực tiếp với exception NestJS; không tự tạo enum |

**Ánh xạ thông báo wiki sang member:**

- Thông báo dạng mã (`UPPER_SNAKE_CASE`, ví dụ `ERR_CREATE_DOCUMENT_FAILED`): key = value = chuỗi wiki, vào enum mã lỗi.
- Thông báo dạng câu (ví dụ `Permission name already exists`): vào enum nội dung; key `UPPER_SNAKE_CASE` rút từ ý nghĩa, value giữ nguyên câu wiki.
- Đã có member cùng value thì **tái sử dụng**. Các chỗ cùng thông báo dùng chung một member.
- Liệt kê trong báo cáo cuối: enum đã dùng/tạo và các member đã thêm.

## 5. Snapshot và chế độ chạy (tạo mới / đồng bộ)

Skill lưu snapshot và manifest trong `<gốc dự án>/.docs-to-code/generated/`, commit cùng repo; không cần profile hay skill `project-profile`. Trước khi xác định chế độ, bắt buộc chạy script ở mục 5.2 để kiểm tra vị trí này, vị trí cũ `.project-profile/generated/` và các vị trí snapshot khác đã biết trong dự án hoặc do người dùng cung cấp. Nếu tìm thấy baseline cũ duy nhất cho đúng wiki, tiếp tục đọc và cập nhật tại vị trí cũ để tương thích; không tự di chuyển. Nếu nhiều baseline khớp hoặc manifest trỏ wiki khác cùng tên, dừng và hỏi; không chọn hay ghi đè. Không xóa baseline cũ.

### 5.1. Định dạng snapshot (mỗi wiki hai file, tên theo tên file wiki không gồm đuôi)

- `<tên-wiki>.snapshot.md`: bản sao nguyên văn wiki tại thời điểm sinh code xong.
- `<tên-wiki>.manifest.json`:

```json
{
  "wiki": "docs/create-document.md",
  "wikiHash": "sha256 của UTF-8 sau khi đổi CRLF thành LF và bỏ space/tab cuối mỗi dòng",
  "generatedAt": "ISO 8601",
  "endpoint": { "method": "POST", "path": "/document" },
  "files": ["src/document/dto/create-document.dto.ts"]
}
```

- Snapshot không phải wiki: ghi snapshot không vi phạm quy tắc "không sửa file wiki".
- Chỉ ghi hoặc cập nhật baseline toàn API khi đã hoàn tất và đối chiếu mọi tầng liên quan với wiki. Nếu người dùng chỉ yêu cầu một phần, không tạo hoặc cập nhật snapshot/manifest toàn API; giữ nguyên baseline cũ và báo phần chưa đồng bộ. Hủy hoặc lỗi giữa chừng thì không đụng snapshot.

### 5.2. Xác định chế độ (trước khi sinh bất cứ code nào)

Xác định thư mục chứa `SKILL.md` của skill đang được tải từ thông tin vị trí skill; script nằm tại `scripts/check-wiki.js` tương đối với thư mục đó, không mặc định skill nằm trong `.github`, `.claude` hay `.agents`. Nếu không xác định được vị trí skill hoặc script, báo lỗi và dừng. Từ gốc dự án, chạy `node "<đường-dẫn-tuyệt-đối-tới-script>" "<đường-dẫn-wiki>"`; thư mục làm việc phải là gốc dự án để script xác định wiki và baseline đúng. Với mỗi vị trí baseline khác đã biết hoặc do người dùng cung cấp, thêm `--baseline-dir <thư-mục>`; hai vị trí mặc định luôn được kiểm tra. Script chỉ đọc file, xuất JSON và dùng mã thoát 0 khi kiểm tra thành công, 1 khi lỗi. Nếu wiki chỉ được cung cấp dưới dạng nội dung hoặc attachment mà không xác định được đường dẫn wiki thực tế, hỏi đường dẫn trước khi chạy; không tự sửa hay tạo file wiki.

- `unchanged`: hash wiki khớp snapshot và manifest.
- `changed`: hash wiki khác baseline; agent vẫn đối chiếu section và đánh giá ý nghĩa theo mục 5.3.
- `no-baseline`: không có cặp snapshot/manifest tại các vị trí được kiểm tra; vẫn phải tìm handler để chọn chế độ.
- `error` hoặc script không chạy được: báo lỗi và dừng, không tự kết luận không đổi hay tự tính thay script. Baseline thiếu file, sai hash, trùng hoặc trỏ wiki khác phải được giải quyết trước khi tiếp tục; hỏi người dùng khi cần.

Script trả `wikiHash` của wiki hiện tại và đường dẫn baseline đã chọn. Trước khi ghi baseline, chạy lại script với cùng các tham số và so `wikiHash` với lần kiểm tra trước: nếu khác hoặc có lỗi, dừng và đối chiếu lại trước khi ghi. Dùng `wikiHash` đã kiểm tra khi ghi manifest; sau khi ghi cặp file, chạy lại script và xác nhận `unchanged`, báo lỗi nếu không xác nhận được.

Ưu tiên yêu cầu ghi đè tường minh trước khi xét hash. Khi chạy một phần, manifest cũ có thể không bao phủ tầng được yêu cầu: kiểm tra danh sách file và phạm vi đã sinh, không kết luận KHÔNG ĐỔI chỉ vì hash trùng nếu tầng đó chưa được sinh hoặc không xác định được; hỏi khi phạm vi không rõ. Không ghi snapshot làm baseline toàn API nếu mới chạy một phần.

| Điều kiện | Chế độ |
| --- | --- |
| Script trả `no-baseline` và Controller chưa có handler cùng Method + Path | TẠO MỚI |
| Script trả `unchanged` | KHÔNG ĐỔI: báo "không có thay đổi", dừng |
| Script trả `changed` | ĐỒNG BỘ |
| Script trả `no-baseline` nhưng handler đã tồn tại (code có trước khi có snapshot) | ĐỒNG BỘ KHÔNG BASELINE (mục 5.5) |
| Người dùng nói rõ "tạo lại", "ghi đè", "regenerate" | Hỏi xác nhận ghi đè riêng, không coi là ĐỒNG BỘ |

Người dùng không cần mô tả thêm kiểu "tài liệu đã chạy trước đó". Chế độ do skill tự xác định và nêu trong báo cáo đầu tiên.

### 5.3. Quy trình ĐỒNG BỘ

1. So wiki hiện tại với `snapshot.md` theo section, rồi ánh xạ khác biệt sang tầng:

   | Section đổi | Tầng bị ảnh hưởng |
   | --- | --- |
   | `Request` (field, kiểu, tính bắt buộc, ràng buộc hoặc ý nghĩa thay đổi) | DTO |
   | `Endpoint`, `Header`, `Roles`, `Response > Success` (status) | Controller |
   | `Processing Flow` | Repository/Service (và enum lỗi nếu cần) |
   | `Response > Error` | Service và RO/Exception (chuẩn hóa exception; Repository, enum lỗi nếu cần) |
   | `Response > Success` (property) | RO, và Controller nếu kiểu trả về đổi |
   | Đăng ký tầng mới/phụ thuộc cần thiết | Module |

   Section nào đổi chỉ do định dạng, câu chữ không đổi nghĩa thì không tính là khác biệt.
2. Hiển thị **bảng khác biệt** gồm: section, giá trị cũ → mới, file sẽ sửa, hành động dự kiến. Dùng công cụ hỏi người dùng với hai lựa chọn: **Áp dụng** hoặc **Hủy**.
3. **Hủy**: dừng ngay, không sửa file nào, không cập nhật snapshot. Báo rõ không có gì thay đổi.
4. **Áp dụng**: chỉ xử lý các tầng bị ảnh hưởng trong phạm vi yêu cầu, theo thứ tự DTO → RO → exception → repository → service → controller → module, ở **chế độ cập nhật** với danh sách thay đổi đã xác nhận.
   Nếu khác biệt cần sửa phụ thuộc ở tầng khác để code nhất quán, nêu rõ trong bảng và hỏi trước khi mở rộng phạm vi.
5. **Phát hiện lệch** (drift): với phần wiki không đổi, nếu code hiện tại không khớp những gì wiki mô tả, báo riêng và hỏi (giữ code / sửa theo wiki). Không tự sửa, vì có thể là chỉnh sửa tay có chủ đích.
6. Chạy kiểm tra phù hợp theo mục 3. Chỉ cập nhật snapshot và manifest sau khi code, đối chiếu mọi tầng liên quan và các kiểm tra đều hoàn tất thành công; nếu chỉ chạy một phần hoặc có kiểm tra thất bại/chưa chạy được, giữ nguyên baseline và báo rõ lý do.

### 5.4. Quy tắc chế độ cập nhật

- Phạm vi sửa chỉ gồm các thay đổi đã được người dùng xác nhận. Việc xác nhận này thay cho câu hỏi "đã tồn tại, ghi đè không?"; ngoài phạm vi đó vẫn phải hỏi.
- Sửa kiểu patch tối thiểu: chỉ đụng các dòng liên quan. Không viết lại file, không đổi tên file, class, handler, method, không sắp xếp lại import hay đổi style phần không liên quan.
- Giữ nguyên chỉnh sửa tay không liên quan đến khác biệt. Nếu code dùng `// Step N`, đánh số lại khi bước được thêm/xóa/đổi thứ tự; các comment khác giữ nguyên.
- Phần bị xóa khỏi wiki (field, bước, mã lỗi): liệt kê rõ trong bảng khác biệt trước khi xóa khỏi code. Không xóa member enum lỗi đã có (có thể nơi khác đang dùng).
- Vẫn tuân thủ mục 3 và 4 cho mọi đoạn code thêm mới.
- Báo cáo cuối nêu: thay đổi đã áp dụng, thay đổi bỏ qua và lý do.

Theo tầng:

- **DTO:** chỉ sửa field, validation, Swagger và comment thuộc `Request` đã đổi; giữ tên file/class, thứ tự và field không đổi. Báo phụ thuộc Controller/Service khi xóa field.
- **Controller:** tìm handler theo Method + Path cũ, chỉ sửa phần liên quan (route, phân quyền, status, Swagger, tham số hoặc kiểu trả về); không tạo handler hay Controller mới. Giữ tên handler và các handler khác; báo khi path đổi.
- **Repository:** chỉ sửa truy vấn/phương thức cần cho Processing Flow; dùng entity/schema có sẵn và giữ các caller khác tương thích. Model thiếu thì dừng và báo; không tạo model.
- **Service:** chỉ sửa method tương ứng; không đổi method đang được nơi khác dùng. Lỗi mới theo mục 4, không xóa hoặc đổi member enum cũ.
- **Module:** chỉ thêm controller/provider và đăng ký entity/schema đã tồn tại nếu cần; giữ nguyên đăng ký hiện có và không tạo model mới.
- **RO/Exception:** chỉ sửa property response, serializer/Swagger hoặc exception mapping đã đổi; giữ tên file/class và field không đổi. Điều chỉnh nơi chuyển response nếu kiểu handler đổi; không xóa member enum cũ.

### 5.5. ĐỒNG BỘ KHÔNG BASELINE

Chưa có snapshot thì không biết wiki cũ. Khi đó:

1. So wiki hiện tại trực tiếp với code đang có (DTO, RO/Exception, Repository, Service, Controller, Module) và lập bảng khác biệt như mục 5.3.
2. Không có khác biệt: nếu đã đối chiếu mọi tầng liên quan, đề nghị tạo snapshot làm mốc và dừng (hỏi trước khi ghi); nếu chỉ đối chiếu một phần thì không tạo baseline toàn API.
3. Có khác biệt: hiển thị bảng, hỏi Áp dụng/Hủy như mục 5.3. Khác biệt không chắc chắn (code có thể do chỉnh tay) thì ghi rõ "không chắc" trong bảng.
4. Sau khi áp dụng thành công, chỉ tạo snapshot và manifest nếu đã hoàn tất và đối chiếu mọi tầng liên quan; nếu chỉ chạy một phần thì không tạo baseline toàn API.
