import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { ROOMS } from '../data/rooms';
import { useSmartHome } from '../context/SmartHomeContext';
import { ExteriorShowcase } from '../components/explore/ExteriorShowcase';
import { FloorPlan2D } from '../components/explore/FloorPlan2D';
import { SectionHeading } from '../components/ui/SectionHeading';
import { PageTransition } from '../components/ui/PageTransition';

const FLOOR_FILTERS = [
  { id: 'all', label: 'Tất cả (7)' },
  { id: '1', label: 'Tầng 1' },
  { id: '2', label: 'Tầng 2' },
  { id: 'exterior', label: 'Ngoại thất' },
];

export function ExplorePage() {
  const [floorFilter, setFloorFilter] = useState('all');
  const { devices } = useSmartHome();

  const filteredRooms =
    floorFilter === 'all' ? ROOMS : ROOMS.filter((r) => r.floor === floorFilter);

  return (
    <PageTransition className="pt-28 pb-12 space-y-20">
      {/* Page Hero */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl space-y-4">
          <p className="text-xs font-medium tracking-wider text-[#38BDF8]">
            Tham quan kiến trúc
          </p>
          <h1 className="text-3xl sm:text-5xl font-semibold tracking-tight text-[#F8FAFC] leading-[1.12]">
            Khám phá trọn vẹn biệt thự SMART LIVING từ ngoài vào trong
          </h1>
          <p className="text-sm sm:text-base text-[#94A3B8] leading-relaxed">
            Quan sát hệ thống bảo vệ chu vi, chuyển đổi ánh sáng ngày/đêm, tra cứu mặt bằng 2D và
            bước vào từng không gian nội thất để điều khiển thiết bị trực tiếp.
          </p>
        </div>
      </section>

      {/* Exterior Showcase */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <SectionHeading
          eyebrow="Phần 01 • Ngoại thất"
          title="Toàn cảnh biệt thự &amp; 8 điểm tương tác ngoài trời"
          subtitle="Bấm trực tiếp vào các điểm sáng hoặc danh sách bên dưới để bật đèn sân vườn, mở cổng thông minh hay kiểm tra pin mặt trời."
        />
        <ExteriorShowcase />
      </section>

      {/* 2D Floor Plan */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <SectionHeading
          eyebrow="Phần 02 • Mặt bằng"
          title="Sơ đồ phân khu kiến trúc 2 tầng"
          subtitle="Phân bố không gian công năng hợp lý giúp tối ưu thông gió tự nhiên và đường truyền thiết bị IoT."
        />
        <FloorPlan2D />
      </section>

      {/* Rooms Directory (#spaces) */}
      <section id="spaces" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 scroll-mt-24">
        <SectionHeading
          eyebrow="Phần 03 • Không gian sống"
          title="Danh mục 7 không gian tương tác"
          subtitle="Mỗi căn phòng đều có giao diện mô phỏng ánh sáng, rèm cửa và điều hòa đồng bộ với Dashboard."
          rightSlot={
            <div
              role="group"
              aria-label="Lọc phòng theo tầng"
              className="inline-flex flex-wrap p-1 rounded-xl bg-[#111827] border border-white/10 gap-1"
            >
              {FLOOR_FILTERS.map((f) => (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setFloorFilter(f.id)}
                  className={`px-3.5 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                    floorFilter === f.id
                      ? 'bg-[#38BDF8] text-[#080C12]'
                      : 'text-[#94A3B8] hover:text-[#F8FAFC]'
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>
          }
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredRooms.map((room) => {
            const roomDevices = devices.filter((d) => d.roomId === room.id);
            const activeCount = roomDevices.filter((d) => d.isOn).length;

            return (
              <Link
                key={room.id}
                to={`/rooms/${room.id}`}
                className="group rounded-2xl overflow-hidden bg-[#111827]/75 border border-white/10 hover:border-[#38BDF8]/45 transition-all flex flex-col"
              >
                <div className="relative aspect-[16/10] overflow-hidden">
                  <img
                    src={room.image}
                    alt={room.name}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#111827] via-transparent to-transparent" />
                  <div className="absolute top-3 left-3 flex items-center gap-2">
                    <span className="px-2.5 py-1 rounded-full text-[11px] font-medium glass-panel text-[#D4B483]">
                      {room.floorLabel}
                    </span>
                    <span className="px-2.5 py-1 rounded-full text-[11px] font-medium glass-panel text-[#F8FAFC]">
                      {room.area} m²
                    </span>
                  </div>
                </div>

                <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="text-lg font-semibold text-[#F8FAFC] group-hover:text-[#38BDF8] transition-colors">
                        {room.name}
                      </h3>
                      <span className="text-xs font-medium text-[#38BDF8]">
                        {activeCount}/{roomDevices.length} bật
                      </span>
                    </div>
                    <p className="text-xs text-[#94A3B8] mt-1.5 leading-relaxed">
                      {room.shortDescription}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-white/8 flex items-center justify-between text-xs font-medium text-[#F8FAFC]">
                    <span>Mở bảng điều khiển phòng</span>
                    <ArrowUpRight className="w-4 h-4 text-[#38BDF8] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </section>
    </PageTransition>
  );
}
