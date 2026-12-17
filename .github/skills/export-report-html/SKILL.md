---
name: export-report-html
description: Chuyển đổi chính xác nội dung, văn bản, tập tin có cấu trúc sang định dạng html. Sử dụng khi người dùng yêu cầu tạo báo cáo định dạng html, hoặc trong yêu cầu có các keyword như tạo báo cáo html, xuất báo cáo. Người dùng cung cấp tập tin có định dạng và yêu cầu tạo báo cáo từ tập tin.
---

# Xuất báo cáo định dạng HTML

## Bước thực hiện

- Đọc nội dung, tập tin, văn bản hoặc đường liên kết trang người dùng cung cấp.
- Lập kế hoạch chuyển đổi nội dung đã đọc được. Liệt kê chi tiết nội dung sẽ chuyển đổi cho người dùng xem. Người dùng có thể xác nhận nếu có nội dung không thể chuyển đổi.
- Đọc mục `quy ước` số 2 và 3, hiện chuyển đổi sang định dạng html.
- Đọc mục `tiện ích bổ sung` số 1, để thêm nội dung đi kèm với báo cáo. Vị trí đặt ở trên cùng bên phải.
- Đọc mục `quy ước` số 1, 4, và mục `vị trí đặc báo cáo`, lưu tập tin báo cáo.

## Quy ước

1. Tên tập tin báo cáo đặt theo ngày giờ lúc tạo ra, định dạng `report_yyyymmddhhmmss.html`.
2. Không thay đổi cấu trúc tập tin, văn bản, nội dung người dùng cung cấp.
3. Bố cục hiển thị của báo cáo:
   - Hiển thị tràn toàn bộ chiều ngang màn hình, không giới hạn chiều rộng tối đa hay bó khung ở giữa; bảng biểu và khối nội dung giãn hết chiều ngang vùng hiển thị kèm khoảng lề hai bên hợp lý.
   - Các nội dung kết xuất từ định dạng khác (như sơ đồ Mermaid, flowchart, biểu đồ, hình vẽ, khối mã...) phải tự động co giãn kích thước để hiển thị trọn vẹn toàn bộ nội dung; không cố định chiều rộng, chiều cao hoặc giới hạn khung nhìn làm phát sinh thanh cuộn riêng bên trong từng khối.
4. Nếu tập tin đã tồn tại, hỏi người dùng có muốn ghi đè hay tạo ra một bản khác.

## Tiện ích bổ sung

1. Báo cáo định dạng html phải có nút chuyển đổi ngôn ngữ gồm đầy đủ Tiếng Việt, Tiếng Anh (Anh), Tiếng Nhật.

## Vị trí đặt báo cáo

1. Thư mục `download` của máy tính người dùng.
