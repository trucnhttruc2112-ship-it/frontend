import { Link } from 'react-router-dom';
import { ArrowUp } from 'lucide-react';

const QUICK_LINKS = [
  { label: 'Trang chủ', to: '/' },
  { label: 'Khám phá biệt thự', to: '/explore' },
  { label: 'Phòng khách thông minh', to: '/rooms/living-room' },
  { label: 'Công nghệ tích hợp', to: '/technology' },
  { label: 'Trung tâm điều khiển', to: '/dashboard' },
  { label: 'Giới thiệu dự án', to: '/about' },
];

const TECH_STACK = [
  'ReactJS 19 & Vite',
  'Tailwind CSS v4',
  'React Router DOM',
  'Framer Motion & GSAP',
  'Recharts Analytics',
  'LocalStorage State Sync',
];

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#080C12] border-t border-white/10 mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Brand Info */}
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <span className="w-9 h-9 rounded-lg bg-[#111827] border border-white/10 flex items-center justify-center">
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden="true"
                >
                  <path
                    d="M3 10.5L12 3.5L21 10.5V20C21 20.5523 20.5523 21 20 21H4C3.44772 21 3 20.5523 3 20V10.5Z"
                    stroke="#F8FAFC"
                    strokeWidth="1.6"
                  />
                  <path d="M9 21V13.5H15V21" stroke="#D4B483" strokeWidth="1.6" />
                  <circle cx="12" cy="9" r="1.4" fill="#38BDF8" />
                </svg>
              </span>
              <div>
                <p className="text-base font-semibold tracking-[0.14em] text-[#F8FAFC]">
                  SMART LIVING
                </p>
                <p className="text-xs text-[#D4B483]">Experience the Future of Living.</p>
              </div>
            </div>

            <p className="text-sm text-[#94A3B8] leading-relaxed max-w-md">
              Đồ án môn học Frontend mô phỏng trải nghiệm tham quan biệt thự thông minh đa không gian
              và điều khiển thiết bị theo thời gian thực ngay trên trình duyệt.
            </p>

            <p className="text-xs text-[#94A3B8]/80">
              Lưu ý: Toàn bộ thông số nhiệt độ, năng lượng và thiết bị đều được mô phỏng phía Client
              và lưu trữ cục bộ bằng LocalStorage.
            </p>
          </div>

          {/* Quick Nav */}
          <div className="lg:col-span-3">
            <h3 className="text-sm font-semibold text-[#F8FAFC] mb-4">Điều hướng nhanh</h3>
            <ul className="space-y-2.5">
              {QUICK_LINKS.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="text-sm text-[#94A3B8] hover:text-[#38BDF8] transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Tech Stack */}
          <div className="lg:col-span-4">
            <h3 className="text-sm font-semibold text-[#F8FAFC] mb-4">Công nghệ sử dụng</h3>
            <div className="flex flex-wrap gap-2">
              {TECH_STACK.map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1.5 rounded-lg text-xs font-medium bg-[#111827] border border-white/10 text-[#94A3B8]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-[#94A3B8]">
            © {new Date().getFullYear()} SMART LIVING. Đồ án môn học Lập trình Frontend.
          </p>

          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-medium bg-[#111827] border border-white/10 text-[#F8FAFC] hover:border-[#38BDF8]/50 hover:text-[#38BDF8] transition-colors cursor-pointer"
          >
            <span>Lên đầu trang</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
