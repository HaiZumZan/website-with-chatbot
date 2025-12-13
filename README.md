# 🚀 Hướng dẫn sử dụng sản phẩm

Tài liệu này hướng dẫn chi tiết cách cài đặt và chạy dự án Chatbot trên máy local sau khi tải từ GitHub.

---

## 📥 Bước 1: Clone dự án về máy

Sử dụng Git để clone source code từ GitHub:

```bash
git clone https://github.com/HaiZumZan/website-with-chatbot
```

---

## 🧑‍💻 Bước 2: Mở dự án bằng IDE

Mở thư mục dự án vừa clone bằng một trong các IDE hỗ trợ lập trình web, ví dụ:

* Visual Studio Code (VSCode)
* IntelliJ IDEA
* Hoặc bất kỳ IDE nào quen thuộc

---

## 📂 Bước 3: Di chuyển vào thư mục Chatbot

Mở **Terminal** trong IDE và di chuyển vào thư mục chứa phần Chatbot:

```bash
cd ChatBot/chatbot-deplyment
```

---

## ▶️ Bước 4: Khởi động server Chatbot

Trong Terminal, lần lượt chạy các lệnh sau:

```bash
python train.py
```

> ⚠️ Lệnh trên dùng để huấn luyện mô hình Chatbot (chỉ cần chạy khi cần train lại).

Sau đó chạy:

```bash
python app.py
```

> ✅ Lệnh này dùng để khởi động server Chatbot trên máy local.

---

## 🌐 Bước 5: Chạy giao diện web

* Quay lại thư mục gốc của dự án
* Mở file **`index.html`** bằng trình duyệt
* Trang web sẽ được chạy trên **localhost** và sẵn sàng sử dụng

---

## 🤖 Lưu ý quan trọng: Cấu hình Chatbot để chạy trên localhost
Để Chatbot hoạt động đúng trên máy local, người dùng cần chỉnh sửa lại đường dẫn API.

### 🔧 Các bước thực hiện:

1. Mở file:

   ```
   assets/js/chatWidget.js
   ```

2. Tìm dòng code sau (khoảng **dòng 85**):

   ```javascript
   fetch('https://website-with-chatbot.onrender.com/predict',
   ```

3. Thay thế bằng đường dẫn localhost:

   ```javascript
   fetch('http://127.0.0.1:5000/predict',
   ```

4. Lưu file lại

> 🎯 Mục đích: Cho phép trang web kết nối trực tiếp với server Chatbot đang chạy trên máy để **review và test đầy đủ tính năng Chatbot**.

---

## ✅ Hoàn tất
