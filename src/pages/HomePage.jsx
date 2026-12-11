import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowRight,
  ArrowUpRight,
  ChevronDown,
  ShieldCheck,
  Thermometer,
  Cpu,
  SlidersHorizontal,
  Sunrise,
  Home,
  Film,
  Moon,
  Leaf,
} from 'lucide-react';
import { ROOMS } from '../data/rooms';
import { AUTOMATION_SCENES } from '../data/scenes';
import { useSmartHome } from '../context/SmartHomeContext';
import { AnimatedCounter } from '../components/ui/AnimatedCounter';
import { SectionHeading } from '../components/ui/SectionHeading';
import { ExteriorShowcase } from '../components/explore/ExteriorShowcase';
import { FloorPlan2D } from '../components/explore/FloorPlan2D';
import { PageTransition } from '../components/ui/PageTransition';

gsap.registerPlugin(ScrollTrigger);

const SCENE_ICONS = {
  Sunrise,
  Home,
  Film,
  Moon,
  ShieldCheck,
  Leaf,
};

export function HomePage() {
  const heroRef = useRef(null);
  const heroBgRef = useRef(null);
  const { devices, metrics, activeScene, applyScene, exteriorTimeMode } = useSmartHome();

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !heroRef.current || !heroBgRef.current) return;

    const ctx = gsap.context(() => {
      gsap.to(heroBgRef.current, {
        yPercent: 16,
        scale: 1.06,
        ease: 'none',
        scrollTrigger: {
          trigger: heroRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  const isNight = exteriorTimeMode === 'night';

  return (
    <PageTransition>
      {/* 1. HERO SECTION */}
      <section
        ref={heroRef}
        className="relative min-h-screen flex items-end pb-14 sm:pb-20 pt-28 overflow-hidden bg-[#080C12]"
      >
        {/* Parallax Villa Backdrop */}
        <div ref={heroBgRef} className="absolute inset-0 -top-10 -bottom-10">
          <img
            src={`${import.meta.env.BASE_URL}images/villa-day.jpg`}
            alt="Biệt thự thông minh SMART LIVING"
            className="w-full h-full object-cover transition-all duration-700"
            style={{
              filter: isNight
                ? 'brightness(0.5) contrast(1.12) saturate(0.84)'
                : 'brightness(0.75) contrast(1.05)',
            }}
          />
          {/* Night warm interior window accent */}
          <div
            className="absolute inset-0 pointer-events-none transition-opacity duration-700"
            style={{
              opacity: isNight ? 1 : 0.25,
              background:
                'radial-gradient(ellipse 30% 22% at 52% 48%, rgba(212,180,131,0.34), transparent 72%)',
            }}
          />
        </div>

        {/* Architectural Dark Vignettes */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#080C12] via-[#080C12]/55 to-[#080C12]/45 pointer-events-none" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#080C12]/85 via-[#080C12]/35 to-transparent pointer-events-none" />

        {/* Hero Foreground Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
            {/* Main Editorial Copy */}
            <motion.div
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-8 space-y-6"
            >
              <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full glass-panel text-xs font-medium text-[#D4B483]">
                <span className="w-1.5 h-1.5 rounded-full bg-[#D4B483]" />
                <span>SMART LIVING • Experience the Future of Living</span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-7xl font-semibold tracking-tight text-[#F8FAFC] leading-[1.06]">
                Chạm vào tương lai.
                <br />
                Sống theo cách thông minh hơn.
              </h1>

              <p className="text-base sm:text-lg text-[#94A3B8] max-w-xl leading-relaxed">
                Khám phá không gian sống nơi kiến trúc, công nghệ và tiện nghi hòa làm một.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <Link
                  to="/explore"
                  className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl text-sm font-semibold bg-[#F8FAFC] text-[#080C12] hover:bg-[#38BDF8] transition-colors shadow-xl"
                >
                  <span>Khám phá ngôi nhà</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>

                <Link
                  to="/dashboard"
                  className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl text-sm font-semibold glass-panel text-[#F8FAFC] hover:border-[#38BDF8]/50 hover:text-[#38BDF8] transition-colors"
                >
                  <SlidersHorizontal className="w-4 h-4" />
                  <span>Trải nghiệm điều khiển</span>
                </Link>
              </div>
            </motion.div>

            {/* Floating Live Telemetry HUD */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-4 flex flex-col gap-3"
            >
              <div className="glass-panel rounded-2xl p-4 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className="w-9 h-9 rounded-xl bg-[#D4B483]/15 text-[#D4B483] flex items-center justify-center">
                    <Thermometer className="w-4 h-4" />
                  </span>
                  <div>
                    <p className="text-xs text-[#94A3B8]">Nhiệt độ trung bình</p>
                    <p className="text-sm font-semibold text-[#F8FAFC]">{metrics.avgTemp}°C • {metrics.humidity}% ẩm</p>
                  </div>
                </div>
                <span className="text-[11px] text-[#D4B483] font-medium">Ổn định</span>
              </div>

              <div className="glass-panel rounded-2xl p-4 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className="w-9 h-9 rounded-xl bg-[#38BDF8]/15 text-[#38BDF8] flex items-center justify-center">
                    <ShieldCheck className="w-4 h-4" />
                  </span>
                  <div>
                    <p className="text-xs text-[#94A3B8]">Trạng thái an ninh</p>
                    <p className="text-sm font-semibold text-[#F8FAFC]">{metrics.securityStatus}</p>
                  </div>
                </div>
                <span className="text-[11px] text-[#38BDF8] font-medium">24/7 AI</span>
              </div>

              <div className="glass-panel rounded-2xl p-4 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className="w-9 h-9 rounded-xl bg-[#22D3EE]/15 text-[#22D3EE] flex items-center justify-center">
                    <Cpu className="w-4 h-4" />
                  </span>
                  <div>
                    <p className="text-xs text-[#94A3B8]">Thiết bị hoạt động</p>
                    <p className="text-sm font-semibold text-[#F8FAFC]">
                      {metrics.activeDevices} / {metrics.totalDevices} thiết bị
                    </p>
                  </div>
                </div>
                <span className="text-[11px] text-[#22D3EE] font-medium">{metrics.currentKw} kW</span>
              </div>
            </motion.div>
          </div>

          {/* Scroll Indicator */}
          <div className="mt-12 flex items-center justify-center sm:justify-start">
            <a
              href="#overview-metrics"
              onClick={(e) => {
                e.preventDefault();
                document
                  .getElementById('overview-metrics')
                  ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
              }}
              className="inline-flex items-center gap-2 text-xs text-[#94A3B8] hover:text-[#F8FAFC] transition-colors"
            >
              <span>Cuộn để tham quan kiến trúc</span>
              <ChevronDown className="w-4 h-4 animate-bounce text-[#38BDF8]" />
            </a>
          </div>
        </div>
      </section>

      {/* 2. ARCHITECTURAL METRICS STRIP */}
      <section id="overview-metrics" className="py-16 border-y border-white/8 bg-[#080C12]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <p className="text-3xl sm:text-4xl font-semibold text-[#F8FAFC]">
              <AnimatedCounter value={metrics.totalDevices} suffix="+" />
            </p>
            <p className="text-xs sm:text-sm text-[#94A3B8] mt-1.5">
              Thiết bị kết nối đồng bộ toàn biệt thự
            </p>
          </div>
          <div>
            <p className="text-3xl sm:text-4xl font-semibold text-[#F8FAFC]">
              <AnimatedCounter value={7} />
            </p>
            <p className="text-xs sm:text-sm text-[#94A3B8] mt-1.5">
              Không gian sống &amp; ngoại thất tương tác
            </p>
          </div>
          <div>
            <p className="text-3xl sm:text-4xl font-semibold text-[#D4B483]">
              <AnimatedCounter value={34} suffix="%" />
            </p>
            <p className="text-xs sm:text-sm text-[#94A3B8] mt-1.5">
              Điện năng tiết kiệm nhờ Eco &amp; Solar
            </p>
          </div>
          <div>
            <p className="text-3xl sm:text-4xl font-semibold text-[#38BDF8]">
              <AnimatedCounter value={455} suffix=" m²" />
            </p>
            <p className="text-xs sm:text-sm text-[#94A3B8] mt-1.5">
              Tổng diện tích kiến trúc &amp; sân vườn
            </p>
          </div>
        </div>
      </section>

      {/* 3. EXTERIOR INTERACTIVE EXPLORER */}
      <section className="py-20 sm:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <SectionHeading
          eyebrow="Ngoại thất biệt thự"
          title="Chạm vào từng hệ thống bảo vệ và năng lượng bên ngoài"
          subtitle="Chuyển đổi linh hoạt giữa ánh sáng ban ngày và ban đêm để quan sát phản hồi chiếu sáng kiến trúc."
          rightSlot={
            <Link
              to="/explore"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#38BDF8] hover:text-[#22D3EE] transition-colors"
            >
              <span>Xem trang Khám phá</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          }
        />

        <ExteriorShowcase compact />
      </section>

      {/* 4. INTERIOR SPACES EDITORIAL BENTO */}
      <section className="py-20 sm:py-24 bg-[#111827]/35 border-y border-white/8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <SectionHeading
            eyebrow="Không gian bên trong"
            title="Bảy không gian sống mang một ngôn ngữ kiến trúc duy nhất"
            subtitle="Chọn một căn phòng để trải nghiệm điều khiển ánh sáng, rèm cửa và vi khí hậu theo thời gian thực."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-5">
            {ROOMS.map((room, idx) => {
              const roomDevices = devices.filter((d) => d.roomId === room.id);
              const activeCount = roomDevices.filter((d) => d.isOn).length;
              // Editorial asymmetric spans
              const spanClass =
                idx === 0
                  ? 'lg:col-span-7 min-h-[340px]'
                  : idx === 1
                  ? 'lg:col-span-5 min-h-[340px]'
                  : idx === 6
                  ? 'md:col-span-2 lg:col-span-12 min-h-[300px]'
                  : 'lg:col-span-3 min-h-[300px]';

              return (
                <Link
                  key={room.id}
                  to={`/rooms/${room.id}`}
                  className={`group relative rounded-2xl overflow-hidden border border-white/10 bg-[#080C12] flex flex-col justify-end ${spanClass}`}
                >
                  <img
                    src={room.image}
                    alt={room.name}
                    loading="lazy"
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#080C12] via-[#080C12]/45 to-transparent" />

                  <div className="relative z-10 p-5 sm:p-6 flex flex-col gap-2">
                    <div className="flex items-center justify-between gap-2">
                      <span className="px-2.5 py-1 rounded-full text-[11px] font-medium glass-panel text-[#D4B483]">
                        {room.floorLabel} • {room.area} m²
                      </span>
                      <span className="px-2.5 py-1 rounded-full text-[11px] font-medium bg-[#080C12]/80 border border-white/10 text-[#38BDF8]">
                        {activeCount}/{roomDevices.length} thiết bị bật
                      </span>
                    </div>

                    <div className="flex items-end justify-between gap-4 mt-1">
                      <div>
                        <h3 className="text-xl sm:text-2xl font-semibold text-[#F8FAFC] group-hover:text-[#38BDF8] transition-colors">
                          {room.name}
                        </h3>
                        <p className="text-xs sm:text-sm text-[#94A3B8] line-clamp-2 mt-1">
                          {room.shortDescription}
                        </p>
                      </div>
                      <span className="w-9 h-9 rounded-full bg-white/10 group-hover:bg-[#38BDF8] group-hover:text-[#080C12] text-[#F8FAFC] flex items-center justify-center shrink-0 transition-colors">
                        <ArrowUpRight className="w-4 h-4" />
                      </span>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. INTERACTIVE 2D FLOOR PLAN */}
      <section className="py-20 sm:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <SectionHeading
          eyebrow="Sơ đồ mặt bằng"
          title="Định vị từng phòng theo mặt bằng hai tầng"
          subtitle="Chuyển đổi giữa Tầng 1 và Tầng 2 để quan sát mật độ thiết bị và truy cập nhanh từng khu vực."
        />
        <FloorPlan2D />
      </section>

      {/* 6. AUTOMATION SCENES QUICK PREVIEW */}
      <section className="py-20 sm:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-[#111827]/75 border border-white/10 p-6 sm:p-10 space-y-8">
          <SectionHeading
            eyebrow="Kịch bản tự động hóa"
            title="Một chạm để đồng bộ toàn bộ ngôi nhà"
            subtitle="Thử kích hoạt bất kỳ kịch bản nào bên dưới — toàn bộ đèn, rèm, điều hòa và khóa cửa sẽ thay đổi đồng thời."
            rightSlot={
              <Link
                to="/dashboard"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold bg-[#38BDF8] text-[#080C12] hover:bg-[#22D3EE] transition-colors"
              >
                <span>Mở Trung tâm điều khiển</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            }
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {AUTOMATION_SCENES.map((scene) => {
              const Icon = SCENE_ICONS[scene.icon] || Home;
              const isCurrent = activeScene === scene.id;

              return (
                <button
                  key={scene.id}
                  type="button"
                  onClick={() => applyScene(scene.id)}
                  className={`text-left rounded-2xl p-5 border transition-all cursor-pointer ${
                    isCurrent
                      ? 'bg-[#161F30] border-[#38BDF8]/60 shadow-[0_0_24px_rgba(56,189,248,0.12)]'
                      : 'bg-[#080C12]/65 border-white/8 hover:border-white/20'
                  }`}
                >
                  <div className="flex items-center justify-between gap-3">
                    <span
                      className="w-10 h-10 rounded-xl flex items-center justify-center"
                      style={{
                        backgroundColor: `${scene.accent}1f`,
                        color: scene.accent,
                      }}
                    >
                      <Icon className="w-5 h-5" />
                    </span>
                    {isCurrent && (
                      <span className="px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-[#38BDF8]/20 text-[#38BDF8]">
                        Đang kích hoạt
                      </span>
                    )}
                  </div>

                  <h3 className="text-base font-semibold text-[#F8FAFC] mt-4">
                    {scene.name}
                  </h3>
                  <p className="text-xs text-[#D4B483] mt-0.5">{scene.viName}</p>
                  <p className="text-xs text-[#94A3B8] mt-2 leading-relaxed">
                    {scene.description}
                  </p>
                </button>
              );
            })}
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
