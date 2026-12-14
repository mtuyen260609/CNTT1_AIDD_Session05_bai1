# Đối chiếu năm quyết định
Nguồn: app/docs/design-decisions.md. Không có ảnh lỗi ban đầu nên không tự dựng lại lịch sử.

| STT | Điều cần kiểm | Đang thấy ban đầu | Phải là | Sau sửa / Bằng chứng |
|---|---|---|---|---|
| 1 | Danh sách | Đề cho mẫu là bảng; không có ảnh gốc | Thẻ | Đạt theo mã và ảnh 20261211-100132.jpg: article.booking-card |
| 2 | Ngày/giờ | Chưa có bằng chứng gốc | Thứ Hai, 14/12; 09:00–10:00 | Đạt theo ảnh 20261211-100132.jpg và formatBookingDate |
| 3 | Màu/nút | Chưa có bằng chứng gốc | #b3121b; bo góc nút 8px | Đạt khi đọc styles.css: --primary và button border-radius; ảnh cho thấy giao diện |
| 4 | Hủy lịch | Bối cảnh đề nói dễ mất lịch; không có ảnh lỗi gốc | Xác nhận trên thẻ, Chắc chắn hủy; không confirm() | Đạt theo ảnh 20261211-100132.jpg và confirmId trong MyBookings.jsx; có Giữ lịch |
| 5 | Rỗng | Chưa có bằng chứng gốc | Lời nhắn và nút Đặt phòng | Đạt về hiển thị theo ảnh 20261211-100225.jpg; main.jsx nối nút sang form |

Ảnh có từ bản trước, đã xem lại trong đợt bổ sung tài liệu. Không tuyên bố đã bấm lại toàn bộ trong đợt này. Script cũ chưa chạy lại.
Bổ sung 14/12/2026: dữ liệu trước từ commit 7d0bc41 tại CNTT1_AIDD_Session05_Ex01/evidence/before/README.md (tính từ gốc repo). Mã trước đã đúng; lần này hoàn thiện hồ sơ. Không có ảnh lỗi gốc để phục hồi.
