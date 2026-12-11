import {
  Lightbulb,
  Thermometer,
  Blinds,
  Tv,
  Volume2,
  Bot,
  Activity,
  Lock,
  Unlock,
  Camera,
  Sun,
  Droplets,
  Zap,
  Minus,
  Plus,
} from 'lucide-react';
import { LIGHT_COLORS } from '../../data/devices';
import { ROOM_MAP } from '../../data/rooms';
import { getDeviceStatusLabel, formatWatts } from '../../utils/formatters';
import { getDeviceActualWatts } from '../../utils/energyCalculator';
import { ToggleSwitch } from '../ui/ToggleSwitch';

const TYPE_ICON = {
  light: Lightbulb,
  ac: Thermometer,
  curtain: Blinds,
  tv: Tv,
  speaker: Volume2,
  vacuum: Bot,
  sensor: Activity,
  lock: Lock,
  camera: Camera,
  solar: Sun,
  irrigation: Droplets,
  charger: Zap,
  appliance: Activity,
};

export function DeviceControlCard({
  device,
  selected = false,
  showRoomBadge = false,
  onSelect,
  onToggle,
  onUpdate,
}) {
  const Icon = TYPE_ICON[device.type] || Activity;
  const room = ROOM_MAP[device.roomId];
  const actualWatts = getDeviceActualWatts(device);
  const isReadOnlySensor = device.type === 'sensor' || device.type === 'solar';

  return (
    <div
      onClick={() => onSelect?.(device.id)}
      className={`rounded-2xl p-4 sm:p-5 border transition-all duration-200 flex flex-col justify-between gap-4 ${
        selected
          ? 'bg-[#161F30] border-[#38BDF8]/55 shadow-[0_0_24px_rgba(56,189,248,0.12)]'
          : 'bg-[#111827]/75 border-white/10 hover:border-white/20'
      }`}
    >
      {/* Card Header */}
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-start gap-3 min-w-0">
          <span
            className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 border transition-colors ${
              device.isOn
                ? 'bg-[#38BDF8]/15 border-[#38BDF8]/30 text-[#38BDF8]'
                : 'bg-white/5 border-white/10 text-[#94A3B8]'
            }`}
          >
            <Icon className="w-5 h-5" />
          </span>

          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="text-sm sm:text-base font-semibold text-[#F8FAFC] truncate">
                {device.name}
              </h3>
              {showRoomBadge && room && (
                <span className="px-2 py-0.5 rounded-md text-[10px] font-medium bg-white/8 text-[#94A3B8]">
                  {room.name}
                </span>
              )}
            </div>
            <p className="text-xs text-[#94A3B8] mt-0.5">{getDeviceStatusLabel(device)}</p>
          </div>
        </div>

        {/* Action Toggle */}
        {device.type === 'lock' ? (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onUpdate(
                device.id,
                { locked: !device.locked, isOn: !device.locked },
                `${device.name}: ${!device.locked ? 'Đã khóa an toàn' : 'Đã mở khóa'}`
              );
            }}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer shrink-0 ${
              device.locked
                ? 'bg-[#38BDF8]/15 text-[#38BDF8] border border-[#38BDF8]/30'
                : 'bg-[#D4B483]/20 text-[#D4B483] border border-[#D4B483]/40'
            }`}
          >
            {device.locked ? <Lock className="w-3.5 h-3.5" /> : <Unlock className="w-3.5 h-3.5" />}
            <span>{device.locked ? 'Đã khóa' : 'Đang mở'}</span>
          </button>
        ) : isReadOnlySensor ? (
          <span className="px-2.5 py-1 rounded-full text-[11px] font-medium bg-emerald-500/15 text-emerald-300 border border-emerald-500/25 shrink-0">
            Trực tuyến
          </span>
        ) : (
          <ToggleSwitch
            checked={device.isOn}
            onChange={() => onToggle(device.id)}
            label={`Bật hoặc tắt ${device.name}`}
          />
        )}
      </div>

      {/* Description */}
      <p className="text-xs text-[#94A3B8] leading-relaxed">{device.description}</p>

      {/* Type-Specific Interactive Controls */}
      {device.type === 'light' && (
        <div
          className="pt-3 border-t border-white/8 space-y-3"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="flex items-center justify-between text-xs">
            <span className="text-[#94A3B8]">Độ sáng</span>
            <span className="font-medium text-[#F8FAFC]">
              {device.isOn ? device.brightness ?? 75 : 0}%
            </span>
          </div>
          <input
            type="range"
            min={0}
            max={100}
            value={device.isOn ? device.brightness ?? 75 : 0}
            aria-label={`Độ sáng ${device.name}`}
            style={{
              background: `linear-gradient(to right, #D4B483 ${
                device.isOn ? device.brightness ?? 75 : 0
              }%, rgba(148,163,184,0.22) ${device.isOn ? device.brightness ?? 75 : 0}%)`,
            }}
            onChange={(e) =>
              onUpdate(device.id, {
                brightness: Number(e.target.value),
                isOn: Number(e.target.value) > 0,
              })
            }
            className="w-full smart-slider"
          />

          <div className="flex items-center justify-between gap-2 pt-1">
            <span className="text-xs text-[#94A3B8]">Màu ánh sáng</span>
            <div className="flex items-center gap-2">
              {LIGHT_COLORS.map((swatch) => {
                const activeColor = (device.color || '#D4B483') === swatch.hex;
                return (
                  <button
                    key={swatch.hex}
                    type="button"
                    title={swatch.name}
                    aria-label={`Chọn màu ${swatch.name}`}
                    onClick={() =>
                      onUpdate(
                        device.id,
                        { color: swatch.hex, isOn: true, brightness: device.brightness || 70 },
                        `${device.name}: đổi sang ${swatch.name}`
                      )
                    }
                    className={`w-5 h-5 rounded-full border transition-transform cursor-pointer ${
                      activeColor ? 'scale-120 border-white ring-2 ring-[#38BDF8]/50' : 'border-white/25'
                    }`}
                    style={{ backgroundColor: swatch.hex }}
                  />
                );
              })}
            </div>
          </div>
        </div>
      )}

      {device.type === 'ac' && (
        <div
          className="pt-3 border-t border-white/8 flex items-center justify-between gap-3"
          onClick={(e) => e.stopPropagation()}
        >
          <span className="text-xs text-[#94A3B8]">Nhiệt độ mục tiêu</span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              aria-label="Giảm nhiệt độ"
              onClick={() => {
                const next = Math.max(16, (device.temperature ?? 23) - 1);
                onUpdate(device.id, { temperature: next, isOn: true });
              }}
              className="w-7 h-7 rounded-lg bg-[#080C12] border border-white/10 hover:border-[#38BDF8]/50 flex items-center justify-center text-[#F8FAFC] cursor-pointer"
            >
              <Minus className="w-3.5 h-3.5" />
            </button>
            <span className="w-12 text-center text-sm font-semibold text-[#38BDF8]">
              {device.temperature ?? 23}°C
            </span>
            <button
              type="button"
              aria-label="Tăng nhiệt độ"
              onClick={() => {
                const next = Math.min(30, (device.temperature ?? 23) + 1);
                onUpdate(device.id, { temperature: next, isOn: true });
              }}
              className="w-7 h-7 rounded-lg bg-[#080C12] border border-white/10 hover:border-[#38BDF8]/50 flex items-center justify-center text-[#F8FAFC] cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}

      {device.type === 'curtain' && (
        <div
          className="pt-3 border-t border-white/8 space-y-2.5"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="flex items-center justify-between text-xs">
            <span className="text-[#94A3B8]">Độ mở rèm</span>
            <span className="font-medium text-[#F8FAFC]">
              {device.isOn ? device.openPercent ?? 50 : 0}%
            </span>
          </div>
          <input
            type="range"
            min={0}
            max={100}
            value={device.isOn ? device.openPercent ?? 50 : 0}
            aria-label={`Độ mở ${device.name}`}
            style={{
              background: `linear-gradient(to right, #38BDF8 ${
                device.isOn ? device.openPercent ?? 50 : 0
              }%, rgba(148,163,184,0.22) ${device.isOn ? device.openPercent ?? 50 : 0}%)`,
            }}
            onChange={(e) =>
              onUpdate(device.id, {
                openPercent: Number(e.target.value),
                isOn: Number(e.target.value) > 0,
              })
            }
            className="w-full smart-slider"
          />
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => onUpdate(device.id, { openPercent: 0, isOn: true }, `${device.name}: Đã đóng kín`)}
              className="flex-1 py-1.5 rounded-lg text-[11px] font-medium bg-white/5 hover:bg-white/10 text-[#94A3B8] hover:text-[#F8FAFC] cursor-pointer"
            >
              Đóng kín
            </button>
            <button
              type="button"
              onClick={() => onUpdate(device.id, { openPercent: 100, isOn: true }, `${device.name}: Đã mở hoàn toàn`)}
              className="flex-1 py-1.5 rounded-lg text-[11px] font-medium bg-white/5 hover:bg-white/10 text-[#94A3B8] hover:text-[#F8FAFC] cursor-pointer"
            >
              Mở 100%
            </button>
          </div>
        </div>
      )}

      {(device.type === 'tv' || device.type === 'speaker') && device.isOn && (
        <div
          className="pt-3 border-t border-white/8 space-y-2"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="flex items-center justify-between text-xs">
            <span className="text-[#94A3B8]">Âm lượng</span>
            <span className="font-medium text-[#F8FAFC]">{device.volume ?? 35}%</span>
          </div>
          <input
            type="range"
            min={0}
            max={100}
            value={device.volume ?? 35}
            aria-label={`Âm lượng ${device.name}`}
            onChange={(e) => onUpdate(device.id, { volume: Number(e.target.value) })}
            className="w-full smart-slider"
          />
        </div>
      )}

      {/* Footer Power Telemetry */}
      <div className="pt-2 border-t border-white/8 flex items-center justify-between text-[11px] text-[#94A3B8]">
        <span>Công suất tiêu thụ</span>
        <span className="font-medium text-[#F8FAFC]">
          {device.type === 'solar'
            ? `+${device.solarOutputKw ?? 4.8} kW phát điện`
            : formatWatts(actualWatts)}
        </span>
      </div>
    </div>
  );
}
