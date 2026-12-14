# Nhật ký giao việc
## 1. Lời giao đã dùng
| Lần | Lời giao (chép nguyên văn) | Agent trả về gì | Bạn kiểm thế nào |
|---|---|---|---|
| Đợt hoàn thiện | lamf haonf thienej bai 1 di | Bổ sung bảng năm quyết định, nhật ký, giải thích, lời giao và thư mục nộp | Đọc design-decisions.md, mã và CSS; xem trực tiếp hai ảnh cũ; build |

Không có bản ghi lời giao ban đầu nên không tạo lại hội thoại cũ. Lời giao sửa rõ tài liệu phải theo ở app/docs/request.md.
## 2. Một chỗ agent làm lệch hoặc làm thiếu
- Thiếu: code có nhưng tài liệu bàn giao chưa được theo dõi trên GitHub, bảng chưa đủ cột.
- Phát hiện: git status và đối chiếu nhận xét chấm bài.
- Xử lý: thêm comparison.md, handoff.md, ai-log.md theo mẫu và chỉ mục bằng chứng.
- Kiểm lại: ảnh có sẵn chứng minh thẻ/ngày giờ/xác nhận/rỗng; CSS xác nhận màu và bo góc. Chưa bấm lại toàn bộ trong đợt này. Build ghi ở evidence/build.txt.

## Bổ sung theo nhận xét ngày 14/12/2026
- Lời giao nguyên văn: “Đây là nhận xét của bài ex01 hãy đọc và sửa lại phần còn thiếu sau đó up lên git”.
- Agent làm thiếu: hồ sơ quy trình ở bản đầu; phát hiện qua nhận xét 45/100 và lịch sử Git.
- Kiểm tra: commit a5a6fa2 đã bổ sung một phần tài liệu trong bản nộp; commit đầu 7d0bc41 đã có mã đúng. Không có hội thoại triển khai ban đầu để phục dựng.
- Xử lý: bổ sung nhật ký, đối chiếu, giải thích tại gốc; trích dữ liệu trước từ Git trong evidence/before của bản nộp, ghi rõ giới hạn nguồn.
- Kiểm lại: đối chiếu mã và Git; kết quả build tại evidence/validation-20261214.txt trong bản nộp. Chưa chạy lại script UI trong đợt này.
