import { AnimatePresence, motion } from 'framer-motion';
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
  X,
} from 'lucide-react';
import { getDeviceStatusLabel } from '../../utils/formatters';
import { ToggleSwitch } from '../ui/ToggleSwitch';

const DEVICE_ICON = {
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

export function RoomVisualizer({
  room,
  devices,
  selectedDeviceId,
  onSelectDevice,
  onToggle,
  onUpdate,
}) {
  const lightDevices = devices.filter((d) => d.type === 'light');
  const curtainDevices = devices.filter((d) => d.type === 'curtain');
  const acDevice = devices.find((d) => d.type === 'ac');
  const tvDevice = devices.find((d) => d.type === 'tv');
  const selectedDevice = devices.find((d) => d.id === selectedDeviceId) || null;

  // Compute aggregated room lighting & daylight from devices
  const activeLights = lightDevices.filter((d) => d.isOn);
  const avgBrightness =
    lightDevices.length === 0
      ? 75
      : activeLights.length === 0
      ? 0
      : activeLights.reduce((acc, d) => acc + (d.brightness ?? 75), 0) / lightDevices.length;

  const primaryLightColor = activeLights[0]?.color || '#D4B483';
  const curtainOpen =
    curtainDevices.length > 0
      ? curtainDevices.reduce((acc, c) => acc + (c.isOn ? c.openPercent ?? 60 : 0), 0) /
        curtainDevices.length
      : 65;

  // Darkness increases if lights are off/dimmed AND curtains are closed
  const illuminationFactor = Math.min(1, (avgBrightness / 100) * 0.72 + (curtainOpen / 100) * 0.35);
  const darkOverlayOpacity = Math.max(0.05, Math.min(0.78, 0.82 - illuminationFactor * 0.76));

  return (
    <div
      onClick={() => onSelectDevice?.(null)}
      className="relative rounded-2xl overflow-hidden border border-white/10 bg-[#080C12] shadow-2xl"
    >
      <div className="relative aspect-[16/10] sm:aspect-[16/9]">
        {/* Base Room Architectural Image */}
        <img
          src={room.image}
          alt={room.name}
          className="w-full h-full object-cover transition-all duration-500"
          style={{
            filter: `brightness(${0.65 + illuminationFactor * 0.42}) contrast(1.04)`,
          }}
        />

        {/* Dynamic Darkness Veil */}
        <div
          className="absolute inset-0 pointer-events-none transition-opacity duration-500"
          style={{
            backgroundColor: '#080C12',
            opacity: darkOverlayOpacity,
          }}
        />

        {/* Ambient Light Color Glow */}
        {activeLights.length > 0 && (
          <div
            className="absolute inset-0 pointer-events-none transition-all duration-500 mix-blend-screen"
            style={{
              opacity: Math.max(0.12, (avgBrightness / 100) * 0.42),
              background: `radial-gradient(ellipse 65% 55% at 50% 35%, ${primaryLightColor}, transparent 75%)`,
            }}
          />
        )}

        {/* Smart TV Glow Indicator when ON */}
        {tvDevice?.isOn && (
          <div
            className="absolute pointer-events-none transition-opacity duration-500"
            style={{
              left: '16%',
              top: '32%',
              width: '24%',
              height: '28%',
              background: 'radial-gradient(circle, rgba(56,189,248,0.24), transparent 70%)',
            }}
          />
        )}

        {/* Motorized Curtain Visual Drapes */}
        {curtainDevices.length > 0 && (
          <>
            <div
              className="absolute top-0 bottom-0 left-0 pointer-events-none bg-gradient-to-r from-[#080C12]/80 to-[#080C12]/40 border-r border-white/10 transition-all duration-500"
              style={{ width: `${Math.max(0, (100 - curtainOpen) * 0.24)}%` }}
            />
            <div
              className="absolute top-0 bottom-0 right-0 pointer-events-none bg-gradient-to-l from-[#080C12]/80 to-[#080C12]/40 border-l border-white/10 transition-all duration-500"
              style={{ width: `${Math.max(0, (100 - curtainOpen) * 0.24)}%` }}
            />
          </>
        )}

        {/* Room Hotspots */}
        {devices.map((device) => {
          if (!device.hotspot) return null;
          const Icon = DEVICE_ICON[device.type] || Activity;
          const isSelected = selectedDeviceId === device.id;

          return (
            <div
              key={device.id}
              style={{ left: `${device.hotspot.x}%`, top: `${device.hotspot.y}%` }}
              className="absolute -translate-x-1/2 -translate-y-1/2 z-20"
            >
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onSelectDevice?.(isSelected ? null : device.id);
                }}
                aria-label={`${device.name}: ${getDeviceStatusLabel(device)}`}
                aria-pressed={isSelected}
                className="group relative flex items-center justify-center w-9 h-9 rounded-full cursor-pointer"
              >
                {device.isOn && (
                  <span className="hotspot-ring absolute inset-0 rounded-full bg-[#38BDF8]/35" />
                )}
                <span
                  className={`relative z-10 w-8 h-8 rounded-full flex items-center justify-center border transition-all duration-200 ${
                    isSelected
                      ? 'bg-[#38BDF8] text-[#080C12] border-white scale-115 shadow-[0_0_18px_rgba(56,189,248,0.55)]'
                      : device.isOn
                      ? 'bg-[#080C12]/85 text-[#F8FAFC] border-[#38BDF8]/65 hover:scale-110'
                      : 'bg-[#080C12]/75 text-[#94A3B8] border-white/25 hover:scale-110'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                </span>

                {/* Compact hover tooltip */}
                <span className="pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-150 absolute bottom-full mb-2 left-1/2 -translate-x-1/2 whitespace-nowrap px-2.5 py-1 rounded-lg bg-[#080C12]/90 border border-white/15 text-[11px] font-medium text-[#F8FAFC] shadow-lg">
                  {device.name}
                </span>
              </button>
            </div>
          );
        })}

        {/* Interactive Device Description Card on Click */}
        <AnimatePresence mode="wait">
          {selectedDevice && (
            <motion.div
              key={selectedDevice.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 6 }}
              transition={{ duration: 0.18 }}
              onClick={(e) => e.stopPropagation()}
              className="absolute bottom-14 sm:bottom-4 right-3 left-3 sm:left-auto sm:right-4 z-30 sm:w-80 lg:w-96 glass-panel-strong rounded-2xl p-4 shadow-2xl"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-[11px] font-medium text-[#38BDF8]">{room.name}</p>
                  <h3 className="text-base font-semibold text-[#F8FAFC] mt-0.5">
                    {selectedDevice.name}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => onSelectDevice?.(null)}
                  aria-label="Đóng mô tả thiết bị"
                  className="text-[#94A3B8] hover:text-[#F8FAFC] p-1 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <p className="text-xs text-[#94A3B8] mt-2 leading-relaxed">
                {selectedDevice.description}
              </p>

              {/* Quick inline controls for light / ac / curtain */}
              {selectedDevice.type === 'light' && onUpdate && (
                <div className="mt-3 pt-3 border-t border-white/10 space-y-1.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-[#94A3B8]">Độ sáng</span>
                    <span className="text-[#F8FAFC] font-medium">
                      {selectedDevice.isOn ? selectedDevice.brightness ?? 75 : 0}%
                    </span>
                  </div>
                  <input
                    type="range"
                    min={0}
                    max={100}
                    value={selectedDevice.isOn ? selectedDevice.brightness ?? 75 : 0}
                    aria-label={`Độ sáng ${selectedDevice.name}`}
                    style={{
                      background: `linear-gradient(to right, #D4B483 ${
                        selectedDevice.isOn ? selectedDevice.brightness ?? 75 : 0
                      }%, rgba(148,163,184,0.22) ${
                        selectedDevice.isOn ? selectedDevice.brightness ?? 75 : 0
                      }%)`,
                    }}
                    onChange={(e) =>
                      onUpdate(selectedDevice.id, {
                        brightness: Number(e.target.value),
                        isOn: Number(e.target.value) > 0,
                      })
                    }
                    className="w-full smart-slider"
                  />
                </div>
              )}

              {selectedDevice.type === 'curtain' && onUpdate && (
                <div className="mt-3 pt-3 border-t border-white/10 space-y-1.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-[#94A3B8]">Độ mở rèm</span>
                    <span className="text-[#F8FAFC] font-medium">
                      {selectedDevice.isOn ? selectedDevice.openPercent ?? 50 : 0}%
                    </span>
                  </div>
                  <input
                    type="range"
                    min={0}
                    max={100}
                    value={selectedDevice.isOn ? selectedDevice.openPercent ?? 50 : 0}
                    aria-label={`Độ mở ${selectedDevice.name}`}
                    style={{
                      background: `linear-gradient(to right, #38BDF8 ${
                        selectedDevice.isOn ? selectedDevice.openPercent ?? 50 : 0
                      }%, rgba(148,163,184,0.22) ${
                        selectedDevice.isOn ? selectedDevice.openPercent ?? 50 : 0
                      }%)`,
                    }}
                    onChange={(e) =>
                      onUpdate(selectedDevice.id, {
                        openPercent: Number(e.target.value),
                        isOn: Number(e.target.value) > 0,
                      })
                    }
                    className="w-full smart-slider"
                  />
                </div>
              )}

              {selectedDevice.type === 'ac' && onUpdate && (
                <div className="mt-3 pt-3 border-t border-white/10 flex items-center justify-between">
                  <span className="text-xs text-[#94A3B8]">Nhiệt độ</span>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      aria-label="Giảm nhiệt độ"
                      onClick={() =>
                        onUpdate(selectedDevice.id, {
                          temperature: Math.max(16, (selectedDevice.temperature ?? 23) - 1),
                          isOn: true,
                        })
                      }
                      className="w-7 h-7 rounded-lg bg-[#080C12] border border-white/10 hover:border-[#38BDF8]/50 flex items-center justify-center text-[#F8FAFC] cursor-pointer"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <span className="w-10 text-center text-xs font-semibold text-[#38BDF8]">
                      {selectedDevice.temperature ?? 23}°C
                    </span>
                    <button
                      type="button"
                      aria-label="Tăng nhiệt độ"
                      onClick={() =>
                        onUpdate(selectedDevice.id, {
                          temperature: Math.min(30, (selectedDevice.temperature ?? 23) + 1),
                          isOn: true,
                        })
                      }
                      className="w-7 h-7 rounded-lg bg-[#080C12] border border-white/10 hover:border-[#38BDF8]/50 flex items-center justify-center text-[#F8FAFC] cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              )}

              <div className="mt-3 pt-3 border-t border-white/10 flex items-center justify-between gap-3">
                <div className="flex items-center gap-2 text-xs">
                  <span
                    className={`w-2 h-2 rounded-full ${
                      selectedDevice.isOn ? 'bg-[#38BDF8]' : 'bg-[#94A3B8]/50'
                    }`}
                  />
                  <span className="text-[#F8FAFC] font-medium">
                    {getDeviceStatusLabel(selectedDevice)}
                  </span>
                </div>

                {selectedDevice.type === 'lock' && onUpdate ? (
                  <button
                    type="button"
                    onClick={() =>
                      onUpdate(
                        selectedDevice.id,
                        { locked: !selectedDevice.locked, isOn: !selectedDevice.locked },
                        `${selectedDevice.name}: ${
                          !selectedDevice.locked ? 'Đã khóa an toàn' : 'Đã mở khóa'
                        }`
                      )
                    }
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-white/10 hover:bg-white/15 text-[#F8FAFC] transition-colors cursor-pointer"
                  >
                    {selectedDevice.locked ? (
                      <>
                        <Unlock className="w-3.5 h-3.5 text-[#D4B483]" />
                        <span>Mở khóa</span>
                      </>
                    ) : (
                      <>
                        <Lock className="w-3.5 h-3.5 text-[#38BDF8]" />
                        <span>Khóa lại</span>
                      </>
                    )}
                  </button>
                ) : selectedDevice.type !== 'sensor' && selectedDevice.type !== 'solar' && onToggle ? (
                  <ToggleSwitch
                    size="sm"
                    checked={selectedDevice.isOn}
                    onChange={() => onToggle(selectedDevice.id)}
                    label={`Bật/tắt ${selectedDevice.name}`}
                  />
                ) : (
                  <span className="text-[11px] text-[#D4B483] font-medium">Cảm biến trực tuyến</span>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Bottom HUD status bar */}
        <div className="absolute bottom-3 left-3 right-3 sm:bottom-4 sm:left-4 sm:right-4 z-10 flex flex-wrap items-center justify-between gap-2 pointer-events-none">
          <div className="glass-panel rounded-xl px-3 py-2 flex flex-wrap items-center gap-3 sm:gap-4 text-xs">
            <span className="text-[#F8FAFC] font-medium">
              Ánh sáng: <strong className="text-[#D4B483]">{Math.round(avgBrightness)}%</strong>
            </span>
            {curtainDevices.length > 0 && (
              <span className="text-[#F8FAFC] font-medium">
                Rèm mở: <strong className="text-[#38BDF8]">{Math.round(curtainOpen)}%</strong>
              </span>
            )}
            <span className="text-[#F8FAFC] font-medium">
              Nhiệt độ:{' '}
              <strong className="text-[#22D3EE]">
                {acDevice?.isOn ? `${acDevice.temperature}°C` : `${room.ambientTemp}°C`}
              </strong>
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
