import { useState, useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, CheckCircle2, Thermometer, Droplets, Sparkles } from 'lucide-react';
import { ROOMS, ROOM_MAP } from '../data/rooms';
import { useSmartHome } from '../context/SmartHomeContext';
import { RoomVisualizer } from '../components/room/RoomVisualizer';
import { DeviceControlCard } from '../components/room/DeviceControlCard';
import { PageTransition } from '../components/ui/PageTransition';

export function RoomDetailPage() {
  const { id } = useParams();
  const room = ROOM_MAP[id];
  const { devices, toggleDevice, updateDevice } = useSmartHome();
  const [selectedDeviceId, setSelectedDeviceId] = useState(null);

  const roomDevices = devices.filter((d) => d.roomId === id);

  useEffect(() => {
    setSelectedDeviceId(null);
  }, [id]);

  if (!room) {
    return (
      <PageTransition className="pt-32 pb-20 max-w-4xl mx-auto px-4 text-center space-y-5">
        <h1 className="text-3xl font-semibold text-[#F8FAFC]">Không tìm thấy không gian</h1>
        <p className="text-sm text-[#94A3B8]">
          Đường dẫn phòng bạn yêu cầu không tồn tại trong hệ thống biệt thự SMART LIVING.
        </p>
        <Link
          to="/explore"
          className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-medium bg-[#38BDF8] text-[#080C12]"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Quay lại trang Khám phá</span>
        </Link>
      </PageTransition>
    );
  }

  const currentIdx = ROOMS.findIndex((r) => r.id === room.id);
  const prevRoom = ROOMS[(currentIdx - 1 + ROOMS.length) % ROOMS.length];
  const nextRoom = ROOMS[(currentIdx + 1) % ROOMS.length];
  const activeCount = roomDevices.filter((d) => d.isOn).length;
  const ac = roomDevices.find((d) => d.type === 'ac');

  return (
    <PageTransition className="pt-28 pb-14 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
      {/* Breadcrumb & Room Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-2 text-xs sm:text-sm text-[#94A3B8]">
          <Link to="/" className="hover:text-[#F8FAFC] transition-colors">
            Trang chủ
          </Link>
          <span>/</span>
          <Link to="/explore#spaces" className="hover:text-[#F8FAFC] transition-colors">
            Không gian sống
          </Link>
          <span>/</span>
          <span className="text-[#F8FAFC] font-medium">{room.name}</span>
        </div>

        <div className="flex items-center gap-2">
          <Link
            to={`/rooms/${prevRoom.id}`}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-[#111827] border border-white/10 text-[#94A3B8] hover:text-[#F8FAFC] hover:border-white/25 transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>{prevRoom.name}</span>
          </Link>
          <Link
            to={`/rooms/${nextRoom.id}`}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-[#111827] border border-white/10 text-[#94A3B8] hover:text-[#F8FAFC] hover:border-white/25 transition-colors"
          >
            <span>{nextRoom.name}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>

      {/* Room Title & Highlights */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
        <div className="lg:col-span-8 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#111827] border border-white/10 text-xs text-[#D4B483]">
            <span>{room.floorLabel}</span>
            <span>•</span>
            <span>{room.area} m²</span>
            <span>•</span>
            <span>{room.englishName}</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-semibold tracking-tight text-[#F8FAFC]">
            {room.name}
          </h1>
          <p className="text-sm sm:text-base text-[#94A3B8] leading-relaxed max-w-2xl">
            {room.description}
          </p>
        </div>

        <div className="lg:col-span-4 grid grid-cols-3 gap-3">
          <div className="rounded-xl bg-[#111827]/80 border border-white/10 p-3.5">
            <div className="flex items-center gap-1.5 text-[11px] text-[#94A3B8]">
              <Sparkles className="w-3.5 h-3.5 text-[#38BDF8]" />
              <span>Đang bật</span>
            </div>
            <p className="text-lg font-semibold text-[#F8FAFC] mt-1">
              {activeCount}/{roomDevices.length}
            </p>
          </div>
          <div className="rounded-xl bg-[#111827]/80 border border-white/10 p-3.5">
            <div className="flex items-center gap-1.5 text-[11px] text-[#94A3B8]">
              <Thermometer className="w-3.5 h-3.5 text-[#D4B483]" />
              <span>Nhiệt độ</span>
            </div>
            <p className="text-lg font-semibold text-[#F8FAFC] mt-1">
              {ac?.isOn ? ac.temperature : room.ambientTemp}°C
            </p>
          </div>
          <div className="rounded-xl bg-[#111827]/80 border border-white/10 p-3.5">
            <div className="flex items-center gap-1.5 text-[11px] text-[#94A3B8]">
              <Droplets className="w-3.5 h-3.5 text-[#22D3EE]" />
              <span>Độ ẩm</span>
            </div>
            <p className="text-lg font-semibold text-[#F8FAFC] mt-1">{room.humidity}%</p>
          </div>
        </div>
      </div>

      {/* Interactive Room Stage */}
      <RoomVisualizer
        room={room}
        devices={roomDevices}
        selectedDeviceId={selectedDeviceId}
        onSelectDevice={setSelectedDeviceId}
        onToggle={toggleDevice}
        onUpdate={updateDevice}
      />

      {/* Room Highlights */}
      <div className="flex flex-wrap gap-3">
        {room.highlights.map((item) => (
          <span
            key={item}
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#111827]/70 border border-white/8 text-xs text-[#F8FAFC]"
          >
            <CheckCircle2 className="w-3.5 h-3.5 text-[#38BDF8]" />
            <span>{item}</span>
          </span>
        ))}
      </div>

      {/* Interactive Device Controls Grid */}
      <section className="space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="text-xl sm:text-2xl font-semibold text-[#F8FAFC]">
              Điều khiển thiết bị trong {room.name}
            </h2>
            <p className="text-xs sm:text-sm text-[#94A3B8] mt-1">
              Mọi thay đổi độ sáng, màu sắc, nhiệt độ hay đóng mở rèm được phản ánh trực tiếp trên
              hình ảnh căn phòng và đồng bộ với Trung tâm điều khiển.
            </p>
          </div>

          <Link
            to="/dashboard"
            className="text-xs sm:text-sm font-medium text-[#38BDF8] hover:text-[#22D3EE] transition-colors"
          >
            Xem tất cả tại Dashboard →
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {roomDevices.map((device) => (
            <DeviceControlCard
              key={device.id}
              device={device}
              selected={selectedDeviceId === device.id}
              onSelect={setSelectedDeviceId}
              onToggle={toggleDevice}
              onUpdate={updateDevice}
            />
          ))}
        </div>
      </section>
    </PageTransition>
  );
}
