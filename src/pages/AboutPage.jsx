import { Link } from 'react-router-dom';
import { ArrowRight, Layers, Palette, ShieldCheck, Sparkles, Zap, Compass } from 'lucide-react';
import { PageTransition } from '../components/ui/PageTransition';

const DESIGN_PALETTE = [
  { name: 'Nền chính (Obsidian)', hex: '#080C12' },
  { name: 'Nền phụ (Deep Slate)', hex: '#111827' },
  { name: 'Công nghệ (Sky Cyan)', hex: '#38BDF8' },
  { name: 'Điểm nhấn (Electric Cyan)', hex: '#22D3EE' },
  { name: 'Ánh sáng nội thất (Warm Gold)', hex: '#D4B483' },
];

const ARCHITECTURE_MODULES = [
  {
    folder: 'src/context/',
    role: 'Quản lý state tập trung (SmartHomeContext, ToastContext) & đồng bộ LocalStorage.',
  },
  {
    folder: 'src/data/',
    role: 'Nguồn dữ liệu chuẩn hóa cho 7 không gian, 32 thiết bị, 8 điểm ngoại thất và 6 kịch bản.',
  },
  {
    folder: 'src/components/',
    role: 'Tách module tái sử dụng: ExteriorShowcase, FloorPlan2D, RoomVisualizer, EnergyAnalytics.',
  },
  {
    folder: 'src/pages/',
    role: '6 trang hoàn chỉnh tương ứng với 6 route rõ ràng qua React Router DOM.',
  },
];

const BENEFITS = [
  {
    icon: Zap,
    title: 'Tiết kiệm năng lượng chủ động',
    description:
      'Kết hợp cảm biến hiện diện, pin mặt trời áp mái và Eco Mode giúp giảm đáng kể chi phí điện hàng tháng.',
  },
  {
    icon: ShieldCheck,
    title: 'An toàn & bảo mật đa lớp',
    description:
      'Kiểm tra trạng thái khóa cửa, camera AI chu vi và kích hoạt kịch bản vắng nhà chỉ trong một thao tác.',
  },
  {
    icon: Sparkles,
    title: 'Trải nghiệm sống cá nhân hóa',
    description:
      'Ánh sáng, nhiệt độ và âm thanh tự động điều chỉnh theo từng khoảnh khắc sinh hoạt trong ngày.',
  },
  {
    icon: Compass,
    title: 'Kiến trúc dẫn dắt công nghệ',
    description:
      'Thiết bị thông minh ẩn mình tinh tế trong vật liệu đá, gỗ và kính để giữ trọn vẻ tĩnh lặng sang trọng.',
  },
];

export function AboutPage() {
  return (
    <PageTransition className="pt-28 pb-14 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
      {/* Intro Hero */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-7 space-y-5">
          <p className="text-xs font-medium tracking-wider text-[#38BDF8]">
            Giới thiệu đồ án Frontend
          </p>
          <h1 className="text-3xl sm:text-5xl font-semibold tracking-tight text-[#F8FAFC] leading-[1.12]">
            SMART LIVING — Khi giao diện web trở thành không gian kiến trúc sống động
          </h1>
          <p className="text-sm sm:text-base text-[#94A3B8] leading-relaxed">
            Dự án được xây dựng với mục tiêu vượt qua khuôn khổ một trang giới thiệu sản phẩm tĩnh.
            Người dùng có thể trực tiếp dạo quanh biệt thự từ ban ngày đến ban đêm, định vị mặt bằng
            2D, điều chỉnh ánh sáng từng căn phòng và quan sát dữ liệu năng lượng biến đổi theo
            thời gian thực ngay trên trình duyệt.
          </p>

          <div className="flex flex-wrap gap-3 pt-2">
            <Link
              to="/explore"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold bg-[#38BDF8] text-[#080C12] hover:bg-[#22D3EE] transition-colors"
            >
              <span>Tham quan biệt thự</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/dashboard"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold bg-[#111827] border border-white/10 text-[#F8FAFC] hover:border-[#38BDF8]/50 transition-colors"
            >
              <span>Mở bảng điều khiển</span>
            </Link>
          </div>
        </div>

        <div className="lg:col-span-5 rounded-2xl overflow-hidden border border-white/10 bg-[#111827]">
          <img
            src={`${import.meta.env.BASE_URL}images/villa-day.jpg`}
            alt="Kiến trúc biệt thự SMART LIVING"
            className="w-full h-72 sm:h-80 object-cover"
          />
          <div className="p-5 border-t border-white/10">
            <p className="text-xs text-[#D4B483] font-medium">Triết lý thiết kế</p>
            <p className="text-sm text-[#F8FAFC] mt-1 font-medium">
              Luxury Futuristic Architecture • Minimalism • Client-side Simulation
            </p>
          </div>
        </div>
      </section>

      {/* Benefits Grid */}
      <section className="space-y-6">
        <h2 className="text-2xl font-semibold text-[#F8FAFC]">Giá trị cốt lõi của ngôi nhà thông minh</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {BENEFITS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="rounded-2xl bg-[#111827]/75 border border-white/10 p-5 space-y-3"
              >
                <span className="w-10 h-10 rounded-xl bg-[#38BDF8]/12 border border-[#38BDF8]/25 text-[#38BDF8] flex items-center justify-center">
                  <Icon className="w-5 h-5" />
                </span>
                <h3 className="text-base font-semibold text-[#F8FAFC]">{item.title}</h3>
                <p className="text-xs sm:text-sm text-[#94A3B8] leading-relaxed">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Design System & Code Architecture */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Color Tokens */}
        <div className="lg:col-span-5 rounded-2xl bg-[#111827]/75 border border-white/10 p-6 space-y-5">
          <div className="flex items-center gap-2.5">
            <Palette className="w-5 h-5 text-[#D4B483]" />
            <h2 className="text-lg font-semibold text-[#F8FAFC]">Hệ thống màu sắc &amp; Typography</h2>
          </div>
          <p className="text-xs sm:text-sm text-[#94A3B8]">
            Kết hợp nền tối kiến trúc, ánh sáng vàng nội thất ấm áp và sắc xanh công nghệ rõ nét cùng
            bộ chữ <strong className="text-[#F8FAFC]">Be Vietnam Pro</strong> hỗ trợ trọn vẹn tiếng Việt.
          </p>
          <div className="space-y-3">
            {DESIGN_PALETTE.map((swatch) => (
              <div
                key={swatch.hex}
                className="flex items-center justify-between gap-3 rounded-xl bg-[#080C12]/70 border border-white/8 p-3"
              >
                <div className="flex items-center gap-3">
                  <span
                    className="w-8 h-8 rounded-lg border border-white/15 shrink-0"
                    style={{ backgroundColor: swatch.hex }}
                  />
                  <span className="text-xs sm:text-sm text-[#F8FAFC]">{swatch.name}</span>
                </div>
                <code className="text-xs text-[#94A3B8]">{swatch.hex}</code>
              </div>
            ))}
          </div>
        </div>

        {/* Source Code Structure */}
        <div className="lg:col-span-7 rounded-2xl bg-[#111827]/75 border border-white/10 p-6 space-y-5">
          <div className="flex items-center gap-2.5">
            <Layers className="w-5 h-5 text-[#38BDF8]" />
            <h2 className="text-lg font-semibold text-[#F8FAFC]">Kiến trúc Source Code</h2>
          </div>
          <p className="text-xs sm:text-sm text-[#94A3B8]">
            Mã nguồn được tổ chức theo mô hình phân lớp rõ ràng, đảm bảo dễ mở rộng và dễ trình bày
            khi bảo vệ đồ án Frontend:
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {ARCHITECTURE_MODULES.map((mod) => (
              <div
                key={mod.folder}
                className="rounded-xl bg-[#080C12]/70 border border-white/8 p-4 space-y-1.5"
              >
                <code className="text-xs font-semibold text-[#38BDF8]">{mod.folder}</code>
                <p className="text-xs text-[#94A3B8] leading-relaxed">{mod.role}</p>
              </div>
            ))}
          </div>

          <div className="pt-3 border-t border-white/10 text-xs text-[#94A3B8] leading-relaxed">
            Hỗ trợ đầy đủ <code className="text-[#F8FAFC]">prefers-reduced-motion</code>, điều hướng
            bằng bàn phím (<code className="text-[#F8FAFC]">focus-visible</code>), thuộc tính ARIA
            cho các nút công tắc và tự động đồng bộ trạng thái giữa các trang qua React Context API.
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
