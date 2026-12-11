# SMART LIVING — Experience the Future of Living

Website đồ án môn học Frontend với chủ đề giới thiệu, tham quan và mô phỏng điều khiển ngôi nhà thông minh (**SMART LIVING**). Ứng dụng cho phép người dùng khám phá biệt thự từ ngoại thất đến từng không gian bên trong, tương tác với các điểm thiết bị trực quan và trải nghiệm bảng điều khiển trung tâm hoạt động hoàn toàn ở phía Client.

---

## Tính năng nổi bật

- **Trang chủ (`/`)**:
  - Hero Section toàn màn hình kết hợp hiệu ứng Parallax (GSAP ScrollTrigger), text reveal (Framer Motion) và thanh thông số thời gian thực.
  - Khám phá ngoại thất với **8 điểm tương tác (Hotspot)** cùng chế độ chuyển đổi **Ban ngày / Ban đêm**.
  - Editorial Grid giới thiệu **7 không gian sống** nhất quán.
  - **Sơ đồ mặt bằng 2D (SVG)** hỗ trợ chuyển đổi Tầng 1 / Tầng 2, hover xem thông số và click vào chi tiết từng phòng.
  - Kích hoạt nhanh **6 kịch bản tự động hóa**.
- **Khám phá ngôi nhà (`/explore`)**:
  - Trải nghiệm toàn cảnh ngoại thất, mặt bằng 2D và bộ lọc danh sách 7 căn phòng theo tầng.
- **Chi tiết từng căn phòng (`/rooms/:id`)**:
  - Hỗ trợ đầy đủ 7 không gian: Phòng khách, Phòng bếp, Phòng ngủ, Phòng tắm, Phòng làm việc, Garage và Sân vườn.
  - Hiển thị hình ảnh nội thất kết hợp Hotspot thiết bị.
  - Khi bật/tắt đèn, chỉnh độ sáng (`0–100%`), đổi màu đèn hay đóng/mở rèm cửa, ánh sáng căn phòng trên màn hình sẽ phản hồi trực quan tức thì.
- **Công nghệ thông minh (`/technology`)**:
  - Bento Grid trình bày 7 trụ cột công nghệ (Smart Lighting, Smart Security, Climate Control, Smart Entertainment, Energy Management, Home Automation, Smart Garden).
  - Khu vực biểu đồ **Recharts** trực quan hóa tiêu thụ điện, sản lượng điện mặt trời và so sánh trước/sau Eco Mode.
- **Trung tâm điều khiển (`/dashboard`)**:
  - 6 KPI tổng quan (Tổng thiết bị, Đang hoạt động, Nhiệt độ, Độ ẩm, Công suất, Trạng thái an ninh).
  - 6 chế độ tự động hóa: `Morning Mode`, `Welcome Home`, `Movie Mode`, `Sleep Mode`, `Away Mode`, `Eco Mode`.
  - Thao tác nhanh toàn nhà, lọc theo phòng, tìm kiếm thiết bị, thông báo Toast và nút khôi phục mặc định.
  - Lưu trữ trạng thái bền vững bằng **LocalStorage**.
- **Giới thiệu dự án (`/about`)**:
  - Trình bày triết lý thiết kế, bảng màu Design System, lợi ích nhà thông minh và cấu trúc source code.

> **Lưu ý:** Toàn bộ dữ liệu thiết bị, cảm biến và thống kê điện năng đều là dữ liệu mô phỏng phía Client để phục vụ trình diễn đồ án, không kết nối phần cứng IoT thực tế.

---

## Công nghệ sử dụng

- **React 19** + **Vite**
- **Tailwind CSS v4** (`@tailwindcss/vite`)
- **React Router DOM**
- **Framer Motion** (Micro-interactions, layout animations, `prefers-reduced-motion`)
- **GSAP + ScrollTrigger** (Hero parallax)
- **Lucide React** (Hệ thống icon vector nhất quán)
- **Recharts** (Biểu đồ thống kê năng lượng)
- **LocalStorage API** + **React Context API**

---

## Cấu trúc thư mục Source Code

```text
src/
├── assets/               # Tài nguyên bổ sung
├── components/
│   ├── dashboard/        # EnergyAnalytics (Biểu đồ Recharts)
│   ├── explore/          # ExteriorShowcase (Hotspot + Day/Night), FloorPlan2D (SVG)
│   ├── layout/           # Navbar (Glassmorphism khi cuộn), Footer
│   ├── room/             # RoomVisualizer (phản hồi ánh sáng/rèm), DeviceControlCard
│   └── ui/               # ToggleSwitch, AnimatedCounter, ToastContainer, SectionHeading
├── context/              # SmartHomeContext (đồng bộ state + LocalStorage), ToastContext
├── data/                 # Dữ liệu tập trung: rooms, devices, exteriorHotspots, scenes, technologies, energyData
├── hooks/                # useScrollPosition
├── layouts/              # MainLayout
├── pages/                # HomePage, ExplorePage, RoomDetailPage, TechnologyPage, DashboardPage, AboutPage
├── styles/               # index.css (Tailwind v4 theme tokens & custom utilities)
├── utils/                # energyCalculator, formatters
├── App.jsx               # Cấu hình Router & Providers
└── main.jsx              # Entry point
```

---

## Hướng dẫn cài đặt và chạy dự án

### 1. Cài đặt thư viện
```bash
npm install
```

### 2. Chạy môi trường phát triển (Development)
```bash
npm run dev
```
Sau đó mở trình duyệt tại địa chỉ hiển thị trên terminal (mặc định `http://localhost:5173`).

### 3. Build phiên bản Production
```bash
npm run build
```

### 4. Xem trước bản Build
```bash
npm run preview
```
