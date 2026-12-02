# Orion — hướng dẫn bảo trì

Orion đang ở chế độ bảo trì. Giao tiếp bằng tiếng Việt. Kiểm tra yêu cầu hiện tại, Git status và thay đổi đang có trước khi sửa. Dùng [tài liệu hiện hành](docs/README.md), mã nguồn và bài kiểm thử liên quan để xác minh hành vi.

## Phạm vi

- Ưu tiên lỗi tái hiện được, bảo mật, tương thích và ổn định. Chỉ phát triển tính năng khi người dùng yêu cầu. Giữ nguyên kiến trúc và tránh refactor quy mô lớn.
- Xác định nguyên nhân gốc, giới hạn diff theo lỗi và dùng kiểm thử hồi quy phù hợp. Bảo toàn API, dữ liệu, cấu hình và tương thích ngược khi hợp lý.
- Kiểm tra ảnh hưởng trên Windows và Linux, kể cả đường chạy CLI, installer, worker, updater và hợp đồng phát hành liên quan.
- Giữ ranh giới xác thực, quyền và cách ly dữ liệu. Thay đổi các ranh giới này cần yêu cầu rõ và kiểm thử tương ứng.
- Giữ `tools.enable` và canonical registry làm đường nạp schema theo request. Quyền thực thi được kiểm tra riêng.

## Tệp và dữ liệu

- Trước khi xóa, kiểm tra entry point, runtime references, dynamic loading, consumer, test, CI và tài liệu. Tên tệp, tuổi tệp và kết quả grep chỉ là tín hiệu.
- Giữ dữ liệu người dùng, secrets, thay đổi chưa commit và worktree độc lập. Loại secrets, cache, log máy và artifact sinh ra khỏi commit. Giữ lockfile, SDK sinh có kiểm soát và fixture còn consumer.
- Cập nhật [hồ sơ audit](docs/refactor/audit/SUMMARY.md) nếu thay đổi cây đã kiểm kê. Các kế hoạch refactor cũ là hồ sơ lịch sử.

## Kiểm chứng và phát hành

- Chạy [kiểm thử phù hợp](docs/development/TESTING.md) trước khi báo kết quả. Giữ nguyên các cổng bảo mật và phạm vi test bắt buộc.
- Phân biệt kết quả fixture, kiểm thử nền tảng, nghiệm thu thiết bị thật và provider live. Ghi rõ giới hạn khi thiếu môi trường hoặc bằng chứng.
- Commit, push, merge và phát hành theo quyền trong yêu cầu hiện tại. Preview và Stable chỉ phát hành khi được yêu cầu và qua [quy trình phát hành](docs/development/CI_EVIDENCE.md).
