# Orion

Orion là trợ lý AI local-first cho hội thoại và công việc kỹ thuật. Host giữ phiên, tệp và cấu hình tại chỗ. Model có thể chạy qua nhà cung cấp đã cấu hình. Web, ứng dụng desktop, CLI và ứng dụng di động dùng chung backend.

| Chức năng | Dùng để |
| --- | --- |
| Chat | Hỏi đáp, làm việc với tệp đính kèm và gọi công cụ theo quyền phiên |
| Projects | Gom hướng dẫn, tài liệu RAG và hội thoại theo dự án |
| Remote Control | Ghép nối worker để kiểm tra thiết bị, tệp, tiến trình, trình duyệt và desktop theo quyền được cấp |

Orion hỗ trợ DeepSeek, Claude Messages và OpenAI Responses, cùng đường Chat Completions tương thích. Các khả năng gồm Skills, MCP qua stdio/HTTP, Knowledge/RAG theo phạm vi, E5 tùy chọn, Internet và scheduler chỉ đọc. Model có thể dùng `tools.enable` để nạp schema từ canonical registry theo từng yêu cầu. Worker thực thi trên thiết bị đích mà không cần model riêng. [Sản phẩm](docs/PRODUCT.md) · [Kiến trúc](docs/architecture/OVERVIEW.md) · [Cấu hình model](docs/operations/MODELS.md)

## Cài đặt và bắt đầu

- **Windows desktop** dùng bộ cài x64 Preview có ký và cần WebView2. Backend đi kèm ứng dụng. Xác minh checksum trước khi cài.
- **Windows/Linux server và CLI** dùng archive phù hợp, Python 3.12 trở lên và lệnh `orion`. UI đi kèm archive. Bản cài từ source cần thêm Node.js và npm.
- **Web** mở `http://127.0.0.1:61888/` trên Host sau khi chạy server. **Android và iOS** kết nối đến Host qua cấu hình server và mã đăng ký thiết bị.

Chọn model trong **Settings** rồi bắt đầu ở **Chat**, tạo **Project** để thêm tài liệu, hoặc dùng **Remote Control** để tạo mã ghép nối worker. [Tải bản phát hành](https://github.com/phamhuubinh/infrastructure-agent/releases) · [Cài đặt](docs/operations/INSTALLATION.md) · [Quickstart](docs/QUICKSTART.md) · [Worker](docs/operations/ENDPOINTS.md)

## Truy cập từ xa và bảo mật

Host mặc định chỉ nghe loopback. Bật truy cập từ xa theo hướng dẫn HTTPS và xác thực Owner. Giới hạn quyền worker và chọn chế độ xác nhận trước khi sửa. Lưu API key và thông tin đăng nhập trong kho cục bộ phù hợp. [Truy cập từ xa](docs/operations/REMOTE_ACCESS.md) · [Bảo mật](SECURITY.md)

## Trạng thái bảo trì

Orion đang ở chế độ bảo trì. Windows desktop Preview **0.1.8** là bộ cài Preview mới nhất đã phát hành. Stable **0.1.2** cung cấp archive server Windows/Linux cũ hơn. Source hiện tại ghi phiên bản **0.1.5** và đã có các sửa lỗi sau những release đó.

Windows/Linux đã được kiểm tra cài đặt và vòng đời qua môi trường cô lập. Web có kiểm thử Chromium và WebKit. Android có smoke trên emulator, iOS đã build, cài và khởi chạy trên simulator. Chất lượng provider live, thiết bị di động vật lý và truy cập từ một thiết bị ngoài mạng có phạm vi nghiệm thu riêng. [Bằng chứng và giới hạn](docs/development/IMPLEMENTATION_STATUS.md) · [Tài liệu](docs/README.md) · [Đóng góp](CONTRIBUTING.md)
