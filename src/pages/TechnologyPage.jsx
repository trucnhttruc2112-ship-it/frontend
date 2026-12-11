import { useState } from 'react';
import { motion } from 'framer-motion';
import { Sun, ShieldCheck, Thermometer, Tv, Zap, Cpu, Sprout, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { TECHNOLOGIES } from '../data/technologies';
import { EnergyAnalytics } from '../components/dashboard/EnergyAnalytics';
import { SectionHeading } from '../components/ui/SectionHeading';
import { PageTransition } from '../components/ui/PageTransition';

const TECH_ICON = {
  Sun,
  ShieldCheck,
  Thermometer,
  Tv,
  Zap,
  Cpu,
  Sprout,
};

export function TechnologyPage() {
  const [activeTechId, setActiveTechId] = useState(TECHNOLOGIES[0].id);

  return (
    <PageTransition className="pt-28 pb-14 space-y-20">
      {/* Header */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
        <p className="text-xs font-medium tracking-wider text-[#38BDF8]">
          Nền tảng công nghệ
        </p>
        <h1 className="text-3xl sm:text-5xl font-semibold tracking-tight text-[#F8FAFC] leading-[1.12] max-w-3xl">
          Bảy hệ thống công nghệ vận hành ẩn sau kiến trúc tối giản
        </h1>
        <p className="text-sm sm:text-base text-[#94A3B8] max-w-2xl leading-relaxed">
          Công nghệ tại SMART LIVING không phô trương dây dẫn hay màn hình rối mắt — mọi cảm biến và
          bộ điều khiển được giấu gọn trong kết cấu kiến trúc để phục vụ trải nghiệm sống tự nhiên nhất.
        </p>
      </section>

      {/* Bento Grid of 7 Smart Technologies */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {TECHNOLOGIES.map((tech, index) => {
            const Icon = TECH_ICON[tech.icon] || Cpu;
            const isActive = activeTechId === tech.id;

            return (
              <motion.article
                key={tech.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.4, delay: index * 0.04 }}
                onClick={() => setActiveTechId(tech.id)}
                className={`${tech.span} rounded-2xl p-6 border transition-all cursor-pointer flex flex-col justify-between gap-6 ${
                  isActive
                    ? 'bg-[#161F30] border-[#38BDF8]/55 shadow-[0_0_28px_rgba(56,189,248,0.1)]'
                    : 'bg-[#111827]/75 border-white/10 hover:border-white/25'
                }`}
              >
                <div className="space-y-4">
                  <div className="flex items-start justify-between gap-3">
                    <span
                      className="w-11 h-11 rounded-xl flex items-center justify-center border border-white/10"
                      style={{
                        backgroundColor: `${tech.accent}1f`,
                        color: tech.accent,
                      }}
                    >
                      <Icon className="w-5 h-5" />
                    </span>
                    <span className="px-3 py-1 rounded-full text-[11px] font-medium bg-[#080C12]/80 border border-white/10 text-[#94A3B8]">
                      {tech.metric}
                    </span>
                  </div>

                  <div>
                    <p className="text-xs font-medium text-[#D4B483]">{tech.title}</p>
                    <h2 className="text-xl font-semibold text-[#F8FAFC] mt-0.5">{tech.viTitle}</h2>
                  </div>

                  <p className="text-sm text-[#94A3B8] leading-relaxed">{tech.benefit}</p>
                </div>

                <div className="pt-4 border-t border-white/10 space-y-1.5">
                  <p className="text-[11px] font-semibold text-[#38BDF8]">Nguyên lý hoạt động</p>
                  <p className="text-xs text-[#94A3B8] leading-relaxed">{tech.howItWorks}</p>
                </div>
              </motion.article>
            );
          })}
        </div>
      </section>

      {/* Energy Analytics Showcase */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <SectionHeading
          eyebrow="Hiệu quả năng lượng"
          title="Theo dõi sản lượng mặt trời và mức tiết kiệm điện"
          subtitle="So sánh trực quan trước và sau khi kích hoạt chế độ Eco Mode trên toàn biệt thự."
          rightSlot={
            <Link
              to="/dashboard"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-medium bg-[#38BDF8] text-[#080C12] hover:bg-[#22D3EE] transition-colors"
            >
              <span>Điều khiển thiết bị</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          }
        />

        <EnergyAnalytics />
      </section>
    </PageTransition>
  );
}
