# Pomodoro Timer App 

Ứng dụng **Pomodoro Timer** được xây dựng bằng **React + Capacitor**.  
Giúp quản lý thời gian làm việc và nghỉ ngơi theo phương pháp Pomodoro (25 phút làm việc / 5 phút nghỉ).  
Hỗ trợ **âm báo**, **rung điện thoại**, **thông báo hệ thống**, và lưu **lịch sử phiên**.

---

##  Tính năng

- Chu kỳ Pomodoro chuẩn: **25 phút làm việc / 5 phút nghỉ**.
- Đếm ngược chạy khi app ở **nền**.
- **Thông báo**  khi kết thúc phiên.
- **Chọn âm báo** khi hết phiên (chuông, báo thức,…).
- **Lưu lịch sử phiên** và hiển thị trong app.
---

## 🛠️ Công nghệ

- [React](https://reactjs.org/)
- [Vite](https://vitejs.dev/)
- [Capacitor](https://capacitorjs.com/)
  - `@capacitor/local-notifications`
  - `@capacitor/haptics`
  - `@capacitor/dialog`
- HTML5 Audio (chơi âm báo mp3)

---

## 🚀 Cài đặt và chạy

1. **Clone repo**
```bash
git clone https://github.com/username/pomodoro-timer.git
cd pomodoro-timer
````

2. **Cài dependencies**

```bash
npm install
```

3. **Chạy trên web**

```bash
npm run dev
```

Mở trình duyệt: `http://localhost:5173`

4. **Thêm nền tảng Capacitor (Android/iOS)**

```bash
npx cap add android
npx cap add ios
```

5. **Sync và mở IDE**

```bash
npx cap sync
npx cap open android   
```

6. **Build trước khi sync**

```bash
npm run build
npx cap sync
```

---

* Node version >= 18
* Chỉ push `src/`, `public/`, `package.json`, `vite.config.js`, `capacitor.config.json` lên GitHub.
* Thêm `.gitignore` để bỏ qua `node_modules/` và `dist/`.

---

