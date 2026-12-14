# AnimeVietsub TV (`SiroMilk/avstv`)

Module TizenBrew (`packageType: "mods"`) biến giao diện `https://animevietsub.xyz` (tự theo redirect sang `animevietsub.zone` hoặc domain mới) thành giao diện Smart TV 10-foot, điều khiển hoàn toàn bằng remote và chặn quảng cáo/script gây lag.

Tối ưu đặc biệt cho **Samsung Tizen 3.0 (Chromium 47)** và **Tizen 4.0 (Chromium 56)** với JavaScript ES5 thuần và CSS không dùng Grid / `var()` / Flexbox `gap`.

## Tính năng chính
- **Chặn quảng cáo & giảm lag từ `document_start`:**
  - Khóa `window.open` (chặn popunder), chặn `/ads/adx.js`, chặn `PopupManager` (`#_preload-ads-*`), xóa catfish (`#pc-catfixx`), banner header/dưới player, pause-ad (`#invideo_wrapper`).
  - Ngắt WebSocket bình luận realtime (`rt.animevietsub.*`) và ẩn sidebar/bình luận/carousel nặng CPU TV.
  - Tự chặn hộp thoại `alert()` cảnh báo trình duyệt cũ từ `pl.watchbk2.js` để không làm treo remote.
- **Giao diện TV 10-foot nền tối + nhấn màu cyan:**
  - Thanh điều hướng cố định phía trên (`Trang chủ`, `Tìm kiếm`, `Phim bộ`, `Phim lẻ`, `Top` + ô tìm kiếm).
  - Lưới poster 5 cột, badge tập màu cyan rõ nét, vòng sáng focus điều khiển từ xa.
  - Trang xem phim tập trung khung player 16:9 lớn, thanh nút `Tập trước` / `Tập tiếp` / `Phóng to` và lưới nút tập lớn.
- **Điều khiển bằng Remote Samsung TV:**
  - **D-Pad (Lên/Xuống/Trái/Phải):** di chuyển focus theo tọa độ không gian.
  - **OK / Enter:** mở phim, chọn tập, mở bàn phím tìm kiếm hoặc kích hoạt nút.
  - **Back (`10009`):** thoát ô tìm kiếm → thoát chế độ Cinema toàn màn hình → lùi trang.
  - **Phím Đỏ (`ColorF0Red`):** nhảy nhanh tới ô tìm kiếm.
  - **Phím Xanh lá (`ColorF1Green`) / `CH+`:** sang tập tiếp theo (`CH-`: tập trước).
  - **Phím Vàng (`ColorF2Yellow`):** bật/tắt chế độ Cinema toàn màn hình (hoạt động với cả iframe player lẫn JWPlayer).
  - **Phím Xanh dương (`ColorF3Blue`):** về Trang chủ.
  - **Phím Media (`Play/Pause`, `Rewind`, `FastForward`):** điều khiển trực tiếp JWPlayer / `<video>`.

## Build & Kiểm thử cục bộ
```bash
npm run build
npm test
```
Đầu ra:
- `dist/userScript.js` — bundle ES5 cho TizenBrew.
- `dist/animevietsub-tv.user.js` — bản Userscript để test nhanh trên trình duyệt PC/Android (Tampermonkey/Violentmonkey).

## Cài lên TV qua TizenBrew
1. Trên TV Samsung đã cài **TizenBrew**, mở TizenBrew → vào **Module Manager** → chọn thêm module từ GitHub theo cú pháp:
   ```text
   SiroMilk/avstv
   ```
2. Mở module **AnimeVietsub TV** từ màn hình chính của TizenBrew.
