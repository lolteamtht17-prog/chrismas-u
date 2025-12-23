# Landing Page Homestay Ninh Bình

Landing page giới thiệu homestay tại Ninh Bình với thiết kế hiện đại, đẹp mắt và responsive.

## Tính năng

- ✅ Thiết kế responsive, tương thích mọi thiết bị
- ✅ Navigation menu với smooth scrolling
- ✅ Hero section ấn tượng
- ✅ Section giới thiệu về homestay
- ✅ Hiển thị các tiện ích và dịch vụ
- ✅ Gallery hình ảnh
- ✅ Form đặt phòng với validation
- ✅ Footer với thông tin liên hệ
- ✅ Animation mượt mà khi scroll

## Cấu trúc file

```
home-stay-moem/
├── index.html      # File HTML chính
├── styles.css      # File CSS styling
├── script.js       # File JavaScript cho tương tác
└── README.md       # File hướng dẫn
```

## Cách sử dụng

1. Mở file `index.html` trong trình duyệt web
2. Hoặc sử dụng local server:
   ```bash
   # Với Python
   python -m http.server 8000
   
   # Với Node.js (nếu có http-server)
   npx http-server
   ```
3. Truy cập `http://localhost:8000` trong trình duyệt

## Tùy chỉnh

### Thay đổi màu sắc
Chỉnh sửa các biến CSS trong file `styles.css`:
```css
:root {
    --primary-color: #2d5016;
    --secondary-color: #6b8e23;
    --accent-color: #9acd32;
    /* ... */
}
```

### Thêm hình ảnh thật
Thay thế các placeholder bằng hình ảnh thật:
- Thêm hình ảnh vào thư mục `images/`
- Cập nhật đường dẫn trong HTML

### Cập nhật thông tin liên hệ
Chỉnh sửa thông tin trong section `#contact` của file `index.html`

## Trình duyệt hỗ trợ

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

MIT License


