# AdBlock · Bản cục bộ

Bản AdBlock đã chỉnh sửa cho Chrome, kèm bộ lọc quảng cáo, tùy chọn giao diện và tính năng thay hình ảnh.

**Phiên bản** [`v6.56.0`](https://github.com/coolnguyen/adblock-local/tree/v6.56.0) · [Manifest V3](manifest.json)

## Cài vào Chrome 127 trở lên

1. Chọn **Code → Download ZIP** trên GitHub rồi giải nén. Nếu đã clone repo, dùng luôn thư mục vừa clone.
2. Mở `chrome://extensions`, bật **Chế độ dành cho nhà phát triển** (*Developer mode*).
3. Nhấn **Tải tiện ích đã giải nén** (*Load unpacked*) và chọn thư mục gốc chứa [`manifest.json`](manifest.json) cùng README này.

## Sử dụng

1. Tải lại một trang đang mở rồi bấm biểu tượng **AdBlock**. Kiểm tra trạng thái lọc của trang trong cửa sổ tiện ích.
2. Vào **Tùy chọn** để xem danh sách bộ lọc hoặc thêm quy tắc riêng. Có thể thay đổi chủ đề và cấu hình thay hình ảnh trong cùng giao diện.
3. Khi thử một bộ lọc mới, chỉ thay đổi một mục mỗi lần rồi tải lại trang. Nếu đang dùng cả Adblock Plus, hãy thử từng tiện ích riêng để xác định tác động của từng bộ lọc.

## Thành phần chính

- [`abp-background.js`](abp-background.js) là service worker được Chrome khởi chạy.
- [`adblock-button-popup.html`](adblock-button-popup.html) hiển thị các thao tác cho trang hiện tại.
- [`adblock-options-filters.html`](adblock-options-filters.html) và [`adblock-options-customize.html`](adblock-options-customize.html) quản lý danh sách lọc và tùy chỉnh.
- [`data/rules/index.json`](data/rules/index.json) lập chỉ mục dữ liệu. Thư mục [`abp/`](data/rules/abp/) chứa danh sách lọc và [`dnr/`](data/rules/dnr/) chứa quy tắc dành cho Chrome.

Manifest khai báo 63 bộ quy tắc tĩnh, trong đó 3 bộ được đánh dấu bật mặc định. Tiện ích yêu cầu quyền trên mọi URL (`<all_urls>`) để xử lý yêu cầu mạng và nội dung trang.

## Nguồn gốc và giấy phép

Repo lưu bản **Community Free Edition** đã đóng gói. [Ghi chú sửa đổi ngày 07/12/2026](RELEASE_NOTES.md) mô tả các thay đổi của phiên bản này. Xem [GNU GPL v3](COPYING) và [thông báo giấy phép bên thứ ba](LICENSE-THIRD-PARTY) đi kèm gói.
