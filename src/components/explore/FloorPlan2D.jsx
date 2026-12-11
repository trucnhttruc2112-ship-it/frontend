import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowUpRight, Layers, Thermometer, Cpu } from 'lucide-react';
import { ROOMS } from '../../data/rooms';
import { useSmartHome } from '../../context/SmartHomeContext';

const FLOOR_1_SHAPES = [
  {
    roomId: 'garage',
    x: 40,
    y: 45,
    width: 210,
    height: 170,
    labelX: 145,
    labelY: 120,
  },
  {
    roomId: 'kitchen',
    x: 262,
    y: 45,
    width: 220,
    height: 170,
    labelX: 372,
    labelY: 120,
  },
  {
    roomId: 'living-room',
    x: 40,
    y: 227,
    width: 442,
    height: 185,
    labelX: 260,
    labelY: 315,
  },
  {
    roomId: 'garden',
    x: 496,
    y: 45,
    width: 264,
    height: 367,
    labelX: 628,
    labelY: 225,
  },
];

const FLOOR_2_SHAPES = [
  {
    roomId: 'bedroom',
    x: 40,
    y: 45,
    width: 390,
    height: 220,
    labelX: 235,
    labelY: 150,
  },
  {
    roomId: 'bathroom',
    x: 442,
    y: 45,
    width: 318,
    height: 175,
    labelX: 601,
    labelY: 128,
  },
  {
    roomId: 'office',
    x: 442,
    y: 232,
    width: 318,
    height: 180,
    labelX: 601,
    labelY: 320,
  },
];

export function FloorPlan2D() {
  const [floor, setFloor] = useState('1');
  const [hoveredRoomId, setHoveredRoomId] = useState('living-room');
  const navigate = useNavigate();
  const { devices } = useSmartHome();

  const shapes = floor === '1' ? FLOOR_1_SHAPES : FLOOR_2_SHAPES;
  const activeRoomId = shapes.some((s) => s.roomId === hoveredRoomId)
    ? hoveredRoomId
    : shapes[0].roomId;

  const getRoomStats = (roomId) => {
    const room = ROOMS.find((r) => r.id === roomId);
    const roomDevices = devices.filter((d) => d.roomId === roomId);
    const activeCount = roomDevices.filter((d) => d.isOn).length;
    const ac = roomDevices.find((d) => d.type === 'ac' && d.isOn);
    return {
      room,
      total: roomDevices.length,
      activeCount,
      temp: ac?.temperature ?? room?.ambientTemp ?? 24,
    };
  };

  const inspected = getRoomStats(activeRoomId);

  const handleFloorChange = (nextFloor) => {
    setFloor(nextFloor);
    setHoveredRoomId(nextFloor === '1' ? 'living-room' : 'bedroom');
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
      {/* Left Interactive Blueprint */}
      <div className="lg:col-span-8 rounded-2xl bg-[#111827]/70 border border-white/10 p-4 sm:p-6 flex flex-col justify-between">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-5">
          <div className="flex items-center gap-2.5 text-sm font-medium text-[#F8FAFC]">
            <Layers className="w-4 h-4 text-[#38BDF8]" />
            <span>Mặt bằng kiến trúc tương tác 2D</span>
          </div>

          <div role="group" aria-label="Chọn tầng" className="inline-flex p-1 rounded-xl bg-[#080C12] border border-white/10">
            <button
              type="button"
              onClick={() => handleFloorChange('1')}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                floor === '1'
                  ? 'bg-[#38BDF8] text-[#080C12]'
                  : 'text-[#94A3B8] hover:text-[#F8FAFC]'
              }`}
            >
              Tầng 1 &amp; Sân vườn
            </button>
            <button
              type="button"
              onClick={() => handleFloorChange('2')}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                floor === '2'
                  ? 'bg-[#38BDF8] text-[#080C12]'
                  : 'text-[#94A3B8] hover:text-[#F8FAFC]'
              }`}
            >
              Tầng 2
            </button>
          </div>
        </div>

        {/* SVG Architectural Plan */}
        <div className="relative w-full overflow-hidden rounded-xl bg-[#080C12] border border-white/8 p-2 sm:p-4">
          <svg
            viewBox="0 0 800 460"
            className="w-full h-auto select-none"
            role="img"
            aria-label={`Sơ đồ mặt bằng ${floor === '1' ? 'Tầng 1' : 'Tầng 2'} biệt thự SMART LIVING`}
          >
            <defs>
              <pattern id="blueprintGrid" width="24" height="24" patternUnits="userSpaceOnUse">
                <path
                  d="M 24 0 L 0 0 0 24"
                  fill="none"
                  stroke="rgba(148, 163, 184, 0.06)"
                  strokeWidth="1"
                />
              </pattern>
            </defs>

            <rect width="800" height="460" fill="url(#blueprintGrid)" />

            {/* Outer architectural perimeter */}
            <rect
              x="32"
              y="37"
              width="736"
              height="383"
              rx="6"
              fill="none"
              stroke="rgba(248, 250, 252, 0.14)"
              strokeWidth="2"
            />

            {/* Floor 2 balcony void representation */}
            {floor === '2' && (
              <g>
                <rect
                  x="40"
                  y="277"
                  width="390"
                  height="135"
                  rx="4"
                  fill="rgba(148, 163, 184, 0.03)"
                  stroke="rgba(148, 163, 184, 0.14)"
                  strokeDasharray="6 4"
                />
                <text
                  x="235"
                  y="348"
                  textAnchor="middle"
                  fill="#94A3B8"
                  fontSize="13"
                  opacity="0.65"
                >
                  Khoảng thông tầng phòng khách &amp; Ban công kính
                </text>
              </g>
            )}

            {/* Interactive Rooms */}
            {shapes.map((shape) => {
              const stats = getRoomStats(shape.roomId);
              const isActive = activeRoomId === shape.roomId;

              return (
                <g
                  key={shape.roomId}
                  onMouseEnter={() => setHoveredRoomId(shape.roomId)}
                  onFocus={() => setHoveredRoomId(shape.roomId)}
                  onClick={() => navigate(`/rooms/${shape.roomId}`)}
                  tabIndex={0}
                  role="button"
                  aria-label={`Mở chi tiết ${stats.room?.name} (${stats.activeCount}/${stats.total} thiết bị đang bật)`}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      navigate(`/rooms/${shape.roomId}`);
                    }
                  }}
                  className="cursor-pointer outline-none"
                >
                  <rect
                    x={shape.x}
                    y={shape.y}
                    width={shape.width}
                    height={shape.height}
                    rx="4"
                    fill={
                      isActive
                        ? 'rgba(56, 189, 248, 0.14)'
                        : 'rgba(17, 24, 39, 0.65)'
                    }
                    stroke={isActive ? '#38BDF8' : 'rgba(248, 250, 252, 0.18)'}
                    strokeWidth={isActive ? 2 : 1.2}
                    className="transition-all duration-200"
                  />

                  {/* Subtle door / architectural indicator */}
                  <line
                    x1={shape.x + 18}
                    y1={shape.y}
                    x2={shape.x + 48}
                    y2={shape.y}
                    stroke={isActive ? '#D4B483' : 'rgba(212, 180, 131, 0.4)'}
                    strokeWidth="3"
                  />

                  <text
                    x={shape.labelX}
                    y={shape.labelY - 6}
                    textAnchor="middle"
                    fill="#F8FAFC"
                    fontSize="16"
                    fontWeight="600"
                  >
                    {stats.room?.name}
                  </text>
                  <text
                    x={shape.labelX}
                    y={shape.labelY + 16}
                    textAnchor="middle"
                    fill={isActive ? '#38BDF8' : '#94A3B8'}
                    fontSize="12"
                  >
                    {stats.activeCount}/{stats.total} thiết bị bật • {stats.room?.area} m²
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        <p className="mt-3 text-xs text-[#94A3B8]">
          Di chuột để xem thông số phòng hoặc nhấn trực tiếp vào từng khu vực để vào trang điều khiển chi tiết.
        </p>
      </div>

      {/* Right Live Room Inspector */}
      {inspected.room && (
        <div className="lg:col-span-4 rounded-2xl bg-[#111827]/80 border border-white/10 overflow-hidden flex flex-col">
          <div className="relative h-48 sm:h-52 overflow-hidden">
            <img
              src={inspected.room.image}
              alt={inspected.room.name}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#111827] via-transparent to-transparent" />
            <div className="absolute bottom-3 left-4 right-4 flex items-end justify-between">
              <div>
                <p className="text-xs text-[#D4B483]">{inspected.room.floorLabel}</p>
                <h3 className="text-xl font-semibold text-[#F8FAFC]">{inspected.room.name}</h3>
              </div>
              <span className="px-2.5 py-1 rounded-full text-xs font-medium bg-[#080C12]/80 border border-white/10 text-[#F8FAFC]">
                {inspected.room.area} m²
              </span>
            </div>
          </div>

          <div className="p-5 flex-1 flex flex-col justify-between gap-5">
            <div className="space-y-4">
              <p className="text-sm text-[#94A3B8] leading-relaxed">
                {inspected.room.shortDescription}
              </p>

              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-xl bg-[#080C12]/70 border border-white/8 p-3">
                  <div className="flex items-center gap-1.5 text-xs text-[#94A3B8]">
                    <Cpu className="w-3.5 h-3.5 text-[#38BDF8]" />
                    <span>Thiết bị</span>
                  </div>
                  <p className="text-base font-semibold text-[#F8FAFC] mt-1">
                    {inspected.activeCount} / {inspected.total} bật
                  </p>
                </div>

                <div className="rounded-xl bg-[#080C12]/70 border border-white/8 p-3">
                  <div className="flex items-center gap-1.5 text-xs text-[#94A3B8]">
                    <Thermometer className="w-3.5 h-3.5 text-[#D4B483]" />
                    <span>Nhiệt độ</span>
                  </div>
                  <p className="text-base font-semibold text-[#F8FAFC] mt-1">{inspected.temp}°C</p>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={() => navigate(`/rooms/${inspected.room.id}`)}
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-sm font-medium bg-[#38BDF8] text-[#080C12] hover:bg-[#22D3EE] transition-colors cursor-pointer"
            >
              <span>Tham quan {inspected.room.name}</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
