# Kiểm thử và phát hành Local-first

Kiểm `git diff` với mốc đã nghiệm thu để chọn những thành phần bị ảnh hưởng. Mã dùng chung cần kiểm thử contract và một luồng tích hợp qua các consumer bị ảnh hưởng. Ghi commit, lệnh và kết quả local trước khi phát hành.

| Phạm vi thay đổi | Kiểm thử local |
| --- | --- |
| Backend hoặc Worker | Pytest theo module và một luồng runtime hoặc kết nối Worker tương ứng |
| React UI, API hoặc SDK dùng chung | Vitest theo component, TypeScript, kiểm OpenAPI/SDK, rồi smoke UI và backend cùng nhau |
| Native Android, iOS hoặc Windows | Build và smoke trên nền tảng bị ảnh hưởng |
| Quy trình phát hành Preview | Parse PowerShell/YAML, regression cập nhật và chạy đúng NSIS đã ký trên Windows cô lập |
| Tài liệu | Kiểm link, lệnh mẫu và đối chiếu các bước với script |

`CI`, `Windows CI` và `Release bundles` chỉ chạy khi được yêu cầu thủ công. Có thể dùng **Actions → Run workflow** cho các bộ kiểm hosted cần thiết. Preview dùng [quy trình build, ký và nghiệm thu local](../operations/PREVIEW_SIGNING.md). Stable vẫn dùng workflow phát hành thủ công trên `main`, với hai workflow CI thủ công đã đạt trên chính commit Stable.

## Điều tra các lượt tháng 11/2026

- Hai bước `Verify required platform evidence` và `Select jobs from verified push evidence`
  từng dừng vì job iOS của push `a81b500` có kết quả `cancelled`. Tiêu chuẩn Stable hiện tại
  kiểm riêng CI thủ công theo đúng SHA và yêu cầu thành công của từng job, bao gồm iOS.
  [Release bundles #18](https://github.com/phamhuubinh/infrastructure-agent/actions/runs/45628522835)
  · [CI #350](https://github.com/phamhuubinh/infrastructure-agent/actions/runs/45628535853)
- Release bundles #17 xác minh được chữ ký NSIS nhưng dừng khi database sau cập nhật
  khác fixture ban đầu. Commit `a81b500` bổ sung khởi tạo kho endpoint giống đường chạy
  ứng dụng và giữ so sánh database, credential, blob và cấu hình Host trên runner cô lập.
  [Release bundles #17](https://github.com/phamhuubinh/infrastructure-agent/actions/runs/45618589243)

Đợt bảo trì có thể chạy CI và Windows CI trên SHA ứng viên. Workflow Release bundles
trên `main` có bước phát hành và cần thông tin ký Stable.
