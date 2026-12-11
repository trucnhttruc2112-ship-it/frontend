import { useMemo, useState } from 'react';
import {
  Activity,
  Cpu,
  Droplets,
  Film,
  Home,
  Info,
  Leaf,
  Lightbulb,
  Lock,
  Moon,
  RotateCcw,
  Search,
  ShieldCheck,
  Sunrise,
  Thermometer,
  Unlock,
  Zap,
} from 'lucide-react';
import { ROOMS } from '../data/rooms';
import { AUTOMATION_SCENES } from '../data/scenes';
import { useSmartHome } from '../context/SmartHomeContext';
import { DeviceControlCard } from '../components/room/DeviceControlCard';
import { EnergyAnalytics } from '../components/dashboard/EnergyAnalytics';
import { PageTransition } from '../components/ui/PageTransition';

const SCENE_ICONS = {
  Sunrise,
  Home,
  Film,
  Moon,
  ShieldCheck,
  Leaf,
};

export function DashboardPage() {
  const {
    devices,
    activeScene,
    metrics,
    toggleDevice,
    updateDevice,
    applyScene,
    toggleAllLights,
    toggleAllLocks,
    toggleIrrigation,
    resetDefaults,
  } = useSmartHome();

  const [roomFilter, setRoomFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredDevices = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return devices.filter((device) => {
      const matchRoom = roomFilter === 'all' || device.roomId === roomFilter;
      const matchQuery =
        !q ||
        device.name.toLowerCase().includes(q) ||
        device.description.toLowerCase().includes(q);
      return matchRoom && matchQuery;
    });
  }, [devices, roomFilter, searchQuery]);

  const anyLightOn = devices.some((d) => d.type === 'light' && d.isOn);
  const irrigationOn = Boolean(devices.find((d) => d.id === 'gd-irrigation')?.isOn);

  return (
    <PageTransition className="pt-28 pb-14 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
      {/* Header & Simulation Notice */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <div className="space-y-3">
          <p className="text-xs font-medium tracking-wider text-[#38BDF8]">
            Trung tâm điều khiển
          </p>
          <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#F8FAFC]">
            Smart Home Control Hub
          </h1>
          <p className="text-sm text-[#94A3B8] max-w-2xl">
            Quản lý tập trung toàn bộ thiết bị, kích hoạt nhanh 6 kịch bản ngữ cảnh và theo dõi mức
            tiêu thụ điện năng. Mọi thao tác được lưu tự động vào LocalStorage.
          </p>
        </div>

        <button
          type="button"
          onClick={resetDefaults}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-medium bg-[#111827] border border-white/10 text-[#F8FAFC] hover:border-[#38BDF8]/50 hover:text-[#38BDF8] transition-colors self-start lg:self-auto cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Khôi phục trạng thái mặc định</span>
        </button>
      </div>

      {/* Explicit Client Simulation Disclaimer */}
      <div className="rounded-2xl bg-[#111827]/80 border border-[#38BDF8]/25 px-4 py-3.5 flex items-start gap-3 text-xs sm:text-sm text-[#94A3B8]">
        <Info className="w-4 h-4 text-[#38BDF8] shrink-0 mt-0.5" />
        <p>
          <strong className="text-[#F8FAFC] font-medium">Hệ thống mô phỏng phía Client:</strong>{' '}
          Các trạng thái thiết bị, cảm biến và biểu đồ năng lượng hoạt động bằng dữ liệu mô phỏng
          trên trình duyệt và lưu vào LocalStorage (không kết nối phần cứng IoT thực tế).
        </p>
      </div>

      {/* 6 Top KPI Telemetry Cards */}
      <section aria-label="Thông số tổng quan ngôi nhà" className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        <div className="rounded-2xl bg-[#111827]/75 border border-white/10 p-4">
          <div className="flex items-center gap-2 text-xs text-[#94A3B8]">
            <Cpu className="w-4 h-4 text-[#38BDF8]" />
            <span>Tổng thiết bị</span>
          </div>
          <p className="text-2xl font-semibold text-[#F8FAFC] mt-2">{metrics.totalDevices}</p>
        </div>

        <div className="rounded-2xl bg-[#111827]/75 border border-white/10 p-4">
          <div className="flex items-center gap-2 text-xs text-[#94A3B8]">
            <Activity className="w-4 h-4 text-[#22D3EE]" />
            <span>Đang hoạt động</span>
          </div>
          <p className="text-2xl font-semibold text-[#22D3EE] mt-2">{metrics.activeDevices}</p>
        </div>

        <div className="rounded-2xl bg-[#111827]/75 border border-white/10 p-4">
          <div className="flex items-center gap-2 text-xs text-[#94A3B8]">
            <Thermometer className="w-4 h-4 text-[#D4B483]" />
            <span>Nhiệt độ nhà</span>
          </div>
          <p className="text-2xl font-semibold text-[#F8FAFC] mt-2">{metrics.avgTemp}°C</p>
        </div>

        <div className="rounded-2xl bg-[#111827]/75 border border-white/10 p-4">
          <div className="flex items-center gap-2 text-xs text-[#94A3B8]">
            <Droplets className="w-4 h-4 text-[#38BDF8]" />
            <span>Độ ẩm</span>
          </div>
          <p className="text-2xl font-semibold text-[#F8FAFC] mt-2">{metrics.humidity}%</p>
        </div>

        <div className="rounded-2xl bg-[#111827]/75 border border-white/10 p-4">
          <div className="flex items-center gap-2 text-xs text-[#94A3B8]">
            <Zap className="w-4 h-4 text-[#D4B483]" />
            <span>Công suất</span>
          </div>
          <p className="text-2xl font-semibold text-[#F8FAFC] mt-2">{metrics.currentKw} kW</p>
        </div>

        <div className="rounded-2xl bg-[#111827]/75 border border-white/10 p-4">
          <div className="flex items-center gap-2 text-xs text-[#94A3B8]">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <span>An ninh</span>
          </div>
          <p className="text-sm font-semibold text-emerald-400 mt-2.5 leading-tight">
            {metrics.securityStatus}
          </p>
        </div>
      </section>

      {/* Automation Scene Modes */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-lg sm:text-xl font-semibold text-[#F8FAFC]">
            Chế độ tự động hóa nhanh
          </h2>
          <span className="text-xs text-[#94A3B8]">
            Chọn một kịch bản để đồng bộ toàn bộ thiết bị liên quan
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {AUTOMATION_SCENES.map((scene) => {
            const Icon = SCENE_ICONS[scene.icon] || Home;
            const isSelected = activeScene === scene.id;

            return (
              <button
                key={scene.id}
                type="button"
                onClick={() => applyScene(scene.id)}
                className={`text-left rounded-2xl p-4 sm:p-5 border transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-[#161F30] border-[#38BDF8]/65 shadow-[0_0_24px_rgba(56,189,248,0.14)]'
                    : 'bg-[#111827]/70 border-white/10 hover:border-white/25'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-3">
                    <span
                      className="w-10 h-10 rounded-xl flex items-center justify-center"
                      style={{
                        backgroundColor: `${scene.accent}1f`,
                        color: scene.accent,
                      }}
                    >
                      <Icon className="w-5 h-5" />
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-[#F8FAFC]">{scene.name}</p>
                      <p className="text-xs text-[#D4B483]">{scene.viName}</p>
                    </div>
                  </div>
                  {isSelected && (
                    <span className="px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-[#38BDF8]/20 text-[#38BDF8]">
                      Đang bật
                    </span>
                  )}
                </div>
                <p className="text-xs text-[#94A3B8] mt-3 leading-relaxed">{scene.summary}</p>
              </button>
            );
          })}
        </div>
      </section>

      {/* Master Quick Actions */}
      <section className="rounded-2xl bg-[#111827]/75 border border-white/10 p-5 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-base font-semibold text-[#F8FAFC]">Thao tác nhanh toàn biệt thự</h2>
          <p className="text-xs text-[#94A3B8] mt-0.5">
            Điều khiển nhóm thiết bị chính chỉ với một lần nhấn
          </p>
        </div>

        <div className="flex flex-wrap gap-2.5">
          <button
            type="button"
            onClick={() => toggleAllLights(!anyLightOn)}
            className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-medium border transition-colors cursor-pointer ${
              anyLightOn
                ? 'bg-[#D4B483]/15 border-[#D4B483]/40 text-[#D4B483]'
                : 'bg-[#080C12] border-white/10 text-[#F8FAFC] hover:border-[#38BDF8]/40'
            }`}
          >
            <Lightbulb className="w-4 h-4" />
            <span>{anyLightOn ? 'Tắt toàn bộ đèn' : 'Bật toàn bộ đèn'}</span>
          </button>

          <button
            type="button"
            onClick={() => toggleAllLocks(!metrics.allLocked)}
            className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-medium border transition-colors cursor-pointer ${
              metrics.allLocked
                ? 'bg-[#38BDF8]/15 border-[#38BDF8]/40 text-[#38BDF8]'
                : 'bg-[#080C12] border-white/10 text-[#F8FAFC] hover:border-[#38BDF8]/40'
            }`}
          >
            {metrics.allLocked ? <Unlock className="w-4 h-4" /> : <Lock className="w-4 h-4" />}
            <span>{metrics.allLocked ? 'Mở khóa toàn nhà' : 'Khóa toàn bộ cửa'}</span>
          </button>

          <button
            type="button"
            onClick={toggleIrrigation}
            className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-medium border transition-colors cursor-pointer ${
              irrigationOn
                ? 'bg-emerald-500/15 border-emerald-400/40 text-emerald-300'
                : 'bg-[#080C12] border-white/10 text-[#F8FAFC] hover:border-[#38BDF8]/40'
            }`}
          >
            <Droplets className="w-4 h-4" />
            <span>{irrigationOn ? 'Tắt tưới sân vườn' : 'Bật tưới sân vườn'}</span>
          </button>
        </div>
      </section>

      {/* Device Filter + Search + Grid */}
      <section className="space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          {/* Room Tabs */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
            <button
              type="button"
              onClick={() => setRoomFilter('all')}
              className={`px-3.5 py-2 rounded-xl text-xs font-medium whitespace-nowrap transition-colors cursor-pointer ${
                roomFilter === 'all'
                  ? 'bg-[#38BDF8] text-[#080C12]'
                  : 'bg-[#111827] text-[#94A3B8] hover:text-[#F8FAFC] border border-white/8'
              }`}
            >
              Tất cả ({devices.length})
            </button>
            {ROOMS.map((room) => (
              <button
                key={room.id}
                type="button"
                onClick={() => setRoomFilter(room.id)}
                className={`px-3.5 py-2 rounded-xl text-xs font-medium whitespace-nowrap transition-colors cursor-pointer ${
                  roomFilter === room.id
                    ? 'bg-[#38BDF8] text-[#080C12]'
                    : 'bg-[#111827] text-[#94A3B8] hover:text-[#F8FAFC] border border-white/8'
                }`}
              >
                {room.name}
              </button>
            ))}
          </div>

          {/* Search Box */}
          <div className="relative w-full md:w-72 shrink-0">
            <Search className="w-4 h-4 text-[#94A3B8] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Tìm thiết bị (đèn, rèm, TV...)"
              aria-label="Tìm kiếm thiết bị"
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#111827] border border-white/10 text-xs sm:text-sm text-[#F8FAFC] placeholder:text-[#94A3B8] focus:border-[#38BDF8] focus:outline-none"
            />
          </div>
        </div>

        {filteredDevices.length === 0 ? (
          <div className="rounded-2xl bg-[#111827]/60 border border-white/10 p-10 text-center space-y-3">
            <p className="text-sm text-[#94A3B8]">
              Không tìm thấy thiết bị phù hợp với từ khóa "{searchQuery}".
            </p>
            <button
              type="button"
              onClick={() => {
                setRoomFilter('all');
                setSearchQuery('');
              }}
              className="px-4 py-2 rounded-xl text-xs font-medium bg-[#38BDF8] text-[#080C12] cursor-pointer"
            >
              Xóa bộ lọc
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredDevices.map((device) => (
              <DeviceControlCard
                key={device.id}
                device={device}
                showRoomBadge
                onToggle={toggleDevice}
                onUpdate={updateDevice}
              />
            ))}
          </div>
        )}
      </section>

      {/* Energy Analytics Section */}
      <section className="pt-6 border-t border-white/10">
        <EnergyAnalytics />
      </section>
    </PageTransition>
  );
}
