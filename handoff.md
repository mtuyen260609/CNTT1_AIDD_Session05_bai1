# Giải thích bài làm
Thẻ giúp mỗi cuộc họp có thông tin và thao tác riêng. Ngày được tạo bằng năm/tháng/ngày địa phương để tránh lệch múi giờ. Màu và bo góc nút theo docs/design-decisions.md.
confirmId lưu lịch đang cần xác nhận. Hủy lịch chỉ mở xác nhận; Giữ lịch đóng lại; Chắc chắn hủy mới gửi PATCH. Chỉ bỏ thẻ sau khi API thành công để lỗi mạng không làm mất lịch trên giao diện. Khi rỗng, lời nhắn và nút Đặt phòng dẫn sang form.
Đối chiếu ở comparison.md. Hai ảnh cũ đã được xem lại, không phải ảnh mới chụp. Không có bằng chứng lỗi trước lần sửa đầu tiên; bản revision-before trong thư mục làm việc đã là mã đúng trước lần bổ sung tài liệu, không phải mã lỗi gốc.
Đây là giải thích kỹ thuật có AI hỗ trợ, không giả là trải nghiệm cá nhân người nộp.
Bổ sung 14/12/2026: dữ liệu trước từ commit 7d0bc41 tại CNTT1_AIDD_Session05_Ex01/evidence/before/README.md (tính từ gốc repo). Mã trước đã đúng; lần này hoàn thiện hồ sơ. Không có ảnh lỗi gốc để phục hồi.
