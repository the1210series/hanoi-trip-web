# Hà Nội xưa & nay · 9–14/12/2026

Trang lịch trình Hà Nội – Ninh Bình – Hòa Bình: hero phố cổ động theo giờ Hà Nội thật (trời, mặt trời, đèn lồng, pháo hoa), bản đồ lộ trình từng ngày, và popup cho từng điểm với ảnh, đường đi, Google Maps.

## Chạy thử trên máy

```bash
python -m http.server 8000
```
rồi vào http://localhost:8000 (mở thẳng file `index.html` cũng được, nhưng nên chạy server để bản đồ Google nhúng hoạt động ổn định).

## Cấu trúc

- `index.html` — giao diện và toàn bộ CSS.
- `js/data.js` — **sửa lịch trình ở đây**: `P` là danh sách địa điểm (tên, từ khoá Google Maps, toạ độ, ảnh, mô tả ngắn), `D` là các ngày, `BUDGET` là dự toán.
- `js/about.js` — **phần giới thiệu từng địa điểm** (tóm tắt, các đoạn giới thiệu, điểm nhấn, giờ mở cửa / vé / mẹo).
- `js/photos.js` — ảnh từ Wikimedia Commons (kèm tác giả, giấy phép).
- `js/app.js` — hiệu ứng, bản đồ, popup, đồng hồ.

Thư viện qua CDN: GSAP (hiệu ứng), Leaflet + OpenStreetMap (bản đồ lộ trình). Google Maps nhúng không cần API key.

## Đưa lên mạng (GitHub Pages)

1. Tạo repo GitHub, đẩy cả thư mục này lên.
2. Settings → Pages → Deploy from branch → `main` / root.
3. Tạo lại mã QR cho link mới:

```bash
pip install "qrcode[pil]"
python -c "import qrcode; qrcode.make('https://<tên-bạn>.github.io/<repo>/').save('QR-Lich-trinh-Ha-Noi.png')"
```
