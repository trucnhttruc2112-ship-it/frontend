import { useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, SlidersHorizontal } from 'lucide-react';
import { useScrollPosition } from '../../hooks/useScrollPosition';
import { useSmartHome } from '../../context/SmartHomeContext';

const NAV_LINKS = [
  { label: 'Trang chủ', to: '/' },
  { label: 'Khám phá', to: '/explore' },
  { label: 'Không gian sống', to: '/explore#spaces' },
  { label: 'Công nghệ', to: '/technology' },
  { label: 'Điều khiển', to: '/dashboard' },
  { label: 'Giới thiệu', to: '/about' },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const scrollY = useScrollPosition();
  const location = useLocation();
  const { metrics } = useSmartHome();

  const isScrolled = scrollY > 36;

  const checkActive = (to) => {
    if (to === '/explore#spaces') {
      return location.pathname === '/explore' && location.hash === '#spaces';
    }
    if (to === '/explore') {
      return location.pathname === '/explore' && location.hash !== '#spaces';
    }
    if (to === '/') {
      return location.pathname === '/';
    }
    return location.pathname.startsWith(to);
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 ${
        isScrolled
          ? 'glass-nav py-3 shadow-[0_8px_30px_rgba(0,0,0,0.45)]'
          : 'bg-gradient-to-b from-[#080C12]/80 via-[#080C12]/35 to-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
        {/* Brand Logo */}
        <Link
          to="/"
          onClick={() => setMobileOpen(false)}
          className="flex items-center gap-3 group shrink-0"
          aria-label="SMART LIVING Trang chủ"
        >
          <span className="w-9 h-9 rounded-lg bg-[#111827]/90 border border-white/10 flex items-center justify-center group-hover:border-[#38BDF8]/50 transition-colors">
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
                strokeLinejoin="round"
              />
              <path
                d="M9 21V13.5H15V21"
                stroke="#D4B483"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <circle cx="12" cy="9" r="1.4" fill="#38BDF8" />
            </svg>
          </span>
          <div className="flex flex-col leading-none">
            <span className="text-sm sm:text-base font-semibold tracking-[0.14em] text-[#F8FAFC]">
              SMART LIVING
            </span>
            <span className="text-[10px] text-[#94A3B8] tracking-wider hidden sm:block mt-0.5">
              Architecture &amp; Automation
            </span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav aria-label="Điều hướng chính" className="hidden lg:flex items-center gap-1">
          {NAV_LINKS.map((item) => {
            const active = checkActive(item.to);
            return (
              <NavLink
                key={item.to}
                to={item.to}
                className={`relative px-3.5 py-2 text-sm font-medium rounded-lg transition-colors duration-200 ${
                  active ? 'text-[#F8FAFC]' : 'text-[#94A3B8] hover:text-[#F8FAFC]'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="nav-active-pill"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-lg bg-white/[0.07] border border-white/10 -z-10"
                  />
                )}
                {item.label}
              </NavLink>
            );
          })}
        </nav>

        {/* Right live telemetry + CTA */}
        <div className="hidden lg:flex items-center gap-3">
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#111827]/75 border border-white/10 text-xs text-[#94A3B8]">
            <span className="w-2 h-2 rounded-full bg-[#38BDF8] animate-pulse" />
            <span>
              <strong className="text-[#F8FAFC] font-medium">{metrics.activeDevices}</strong>/
              {metrics.totalDevices} đang bật
            </span>
          </div>

          <Link
            to="/dashboard"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium bg-[#38BDF8] text-[#080C12] hover:bg-[#22D3EE] transition-colors shadow-[0_4px_20px_rgba(56,189,248,0.2)]"
          >
            <SlidersHorizontal className="w-4 h-4" />
            <span>Bảng điều khiển</span>
          </Link>
        </div>

        {/* Mobile Hamburger */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? 'Đóng menu điều hướng' : 'Mở menu điều hướng'}
          className="lg:hidden p-2 rounded-lg bg-[#111827]/80 border border-white/10 text-[#F8FAFC] hover:border-[#38BDF8]/50 transition-colors"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.24, ease: 'easeOut' }}
            className="lg:hidden overflow-hidden glass-panel-strong border-t border-white/10 mt-3"
          >
            <nav aria-label="Điều hướng di động" className="px-4 py-4 flex flex-col gap-1">
              {NAV_LINKS.map((item) => {
                const active = checkActive(item.to);
                return (
                  <Link
                    key={item.to}
                    to={item.to}
                    onClick={() => setMobileOpen(false)}
                    className={`px-4 py-3 rounded-xl text-sm font-medium transition-colors ${
                      active
                        ? 'bg-[#38BDF8]/15 text-[#38BDF8] border border-[#38BDF8]/25'
                        : 'text-[#94A3B8] hover:text-[#F8FAFC] hover:bg-white/5'
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}

              <div className="mt-3 pt-3 border-t border-white/10 flex items-center justify-between text-xs text-[#94A3B8] px-2">
                <span>
                  Thiết bị hoạt động:{' '}
                  <strong className="text-[#F8FAFC]">
                    {metrics.activeDevices}/{metrics.totalDevices}
                  </strong>
                </span>
                <span className="text-[#D4B483]">{metrics.avgTemp}°C</span>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
