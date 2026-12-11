import { useRef, useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Sun,
  Moon,
  ShieldCheck,
  Camera,
  Lock,
  Unlock,
  Droplets,
  Sparkles,
  Radar,
  Car,
  PanelTop,
  X,
} from 'lucide-react';
import { EXTERIOR_HOTSPOTS } from '../../data/exteriorHotspots';
import { useSmartHome } from '../../context/SmartHomeContext';
import { getDeviceStatusLabel } from '../../utils/formatters';
import { ToggleSwitch } from '../ui/ToggleSwitch';

const HOTSPOT_ICON = {
  'ext-solar': Sun,
  'ext-camera': Camera,
  'ext-smart-glass': PanelTop,
  'gr-door': Car,
  'ext-gate': Lock,
  'ext-motion-sensor': Radar,
  'gd-lights': Sparkles,
  'gd-irrigation': Droplets,
};

export function ExteriorShowcase({ compact = false }) {
  const {
    devices,
    exteriorTimeMode,
    setExteriorTimeMode,
    toggleDevice,
    updateDevice,
  } = useSmartHome();
  const [hoveredHotspotId, setHoveredHotspotId] = useState(null);
  const leaveTimerRef = useRef(null);

  const activeHotspotId = hoveredHotspotId;

  useEffect(() => {
    return () => {
      if (leaveTimerRef.current) clearTimeout(leaveTimerRef.current);
    };
  }, []);

  const clearLeaveTimer = () => {
    if (leaveTimerRef.current) {
      clearTimeout(leaveTimerRef.current);
      leaveTimerRef.current = null;
    }
  };

  const handleHotspotEnter = (id) => {
    clearLeaveTimer();
    setHoveredHotspotId(id);
  };

  const handleHotspotLeave = () => {
    clearLeaveTimer();
    leaveTimerRef.current = setTimeout(() => {
      setHoveredHotspotId(null);
    }, 180);
  };

  const isNight = exteriorTimeMode === 'night';
  const gardenLights = devices.find((d) => d.id === 'gd-lights');
  const gardenLightsOn = Boolean(gardenLights?.isOn);
  const smartGlass = devices.find((d) => d.id === 'ext-smart-glass');
  const glassTintOpacity = smartGlass ? Math.max(0.08, (100 - (smartGlass.openPercent ?? 80)) / 180) : 0.12;

  const selectedHotspot = activeHotspotId
    ? EXTERIOR_HOTSPOTS.find((h) => h.id === activeHotspotId) || null
    : null;
  const selectedDevice = selectedHotspot
    ? devices.find((d) => d.id === selectedHotspot.deviceId) || null
    : null;

  const handleControlClick = (device) => {
    if (!device) return;
    if (device.type === 'lock') {
      updateDevice(
        device.id,
        { locked: !device.locked, isOn: !device.locked },
        `${device.name}: ${!device.locked ? 'Đã khóa an toàn' : 'Đã mở khóa'}`
      );
      return;
    }
    toggleDevice(device.id);
  };

  return (
    <div className="space-y-6">
      {/* Mode bar */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3 text-xs sm:text-sm text-[#94A3B8]">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#111827] border border-white/10 text-[#F8FAFC]">
            <span className="w-2 h-2 rounded-full bg-[#38BDF8]" />
            8 điểm tương tác ngoại thất
          </span>
          <span className="hidden sm:inline">Chọn vào các điểm sáng trên biệt thự để điều khiển trực tiếp</span>
        </div>

        {/* Day / Night switcher */}
        <div
          role="group"
          aria-label="Chế độ ánh sáng ngoại thất"
          className="inline-flex p-1 rounded-xl bg-[#111827] border border-white/10"
        >
          <button
            type="button"
            onClick={() => setExteriorTimeMode('day')}
            className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-medium transition-all cursor-pointer ${
              !isNight
                ? 'bg-[#F8FAFC] text-[#080C12] shadow-sm'
                : 'text-[#94A3B8] hover:text-[#F8FAFC]'
            }`}
          >
            <Sun className="w-3.5 h-3.5" />
            <span>Ban ngày</span>
          </button>
          <button
            type="button"
            onClick={() => setExteriorTimeMode('night')}
            className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-medium transition-all cursor-pointer ${
              isNight
                ? 'bg-[#38BDF8] text-[#080C12] shadow-sm'
                : 'text-[#94A3B8] hover:text-[#F8FAFC]'
            }`}
          >
            <Moon className="w-3.5 h-3.5" />
            <span>Ban đêm</span>
          </button>
        </div>
      </div>

      {/* Main Panoramic Interactive Stage */}
      <div
        onClick={() => setHoveredHotspotId(null)}
        onMouseLeave={handleHotspotLeave}
        className="relative rounded-2xl overflow-hidden border border-white/10 bg-[#080C12] shadow-2xl"
      >
        <div className={`relative w-full ${compact ? 'aspect-[16/9]' : 'aspect-[16/10] sm:aspect-[16/9]'}`}>
          <img
            src={`${import.meta.env.BASE_URL}images/villa-day.jpg`}
            alt="Toàn cảnh ngoại thất biệt thự thông minh SMART LIVING"
            className="w-full h-full object-cover transition-all duration-700 ease-out"
            style={{
              filter: isNight
                ? 'brightness(0.46) contrast(1.14) saturate(0.82) hue-rotate(8deg)'
                : 'brightness(0.98) contrast(1.03)',
            }}
          />

          {/* Night atmospheric blue-hour veil */}
          <div
            className="absolute inset-0 pointer-events-none transition-opacity duration-700"
            style={{
              opacity: isNight ? 1 : 0,
              background:
                'linear-gradient(180deg, rgba(8,12,18,0.58) 0%, rgba(8,12,18,0.18) 48%, rgba(8,12,18,0.72) 100%)',
            }}
          />

          {/* Warm interior window & garden bollard glow at night */}
          <div
            className="absolute inset-0 pointer-events-none transition-opacity duration-700"
            style={{
              opacity: isNight && gardenLightsOn ? 1 : isNight ? 0.45 : 0,
              background:
                'radial-gradient(ellipse 26% 18% at 50% 45%, rgba(212,180,131,0.34), transparent 72%), radial-gradient(ellipse 18% 12% at 64% 48%, rgba(212,180,131,0.28), transparent 72%), radial-gradient(ellipse 35% 10% at 45% 78%, rgba(212,180,131,0.22), transparent 75%)',
            }}
          />

          {/* Smart glass electrochromic tint feedback */}
          <div
            className="absolute pointer-events-none rounded-lg transition-all duration-500"
            style={{
              left: '40%',
              top: '36%',
              width: '28%',
              height: '22%',
              backgroundColor: `rgba(8, 12, 18, ${glassTintOpacity})`,
              backdropFilter: smartGlass?.openPercent < 40 ? 'blur(4px)' : 'none',
            }}
          />

          {/* Interactive Hotspots */}
          {EXTERIOR_HOTSPOTS.map((spot) => {
            const device = devices.find((d) => d.id === spot.deviceId);
            const isSelected = activeHotspotId === spot.id;
            const isActive = device?.isOn;
            const Icon = HOTSPOT_ICON[spot.deviceId] || ShieldCheck;

            return (
              <div
                key={spot.id}
                style={{ left: `${spot.x}%`, top: `${spot.y}%` }}
                className="absolute -translate-x-1/2 -translate-y-1/2 z-20"
              >
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleHotspotEnter(spot.id);
                  }}
                  onMouseEnter={() => handleHotspotEnter(spot.id)}
                  onMouseLeave={handleHotspotLeave}
                  onFocus={() => handleHotspotEnter(spot.id)}
                  onBlur={handleHotspotLeave}
                  aria-label={`${spot.label} — ${getDeviceStatusLabel(device)}`}
                  aria-pressed={isSelected}
                  className="group relative flex items-center justify-center w-8 h-8 sm:w-9 sm:h-9 rounded-full cursor-pointer focus-visible:outline-2 focus-visible:outline-[#38BDF8]"
                >
                  {isActive && (
                    <span className="hotspot-ring absolute inset-0 rounded-full bg-[#38BDF8]/40" />
                  )}
                  <span
                    className={`relative z-10 w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center border transition-all duration-200 ${
                      isSelected
                        ? 'bg-[#38BDF8] text-[#080C12] border-white scale-110 shadow-[0_0_20px_rgba(56,189,248,0.5)]'
                        : isActive
                        ? 'bg-[#080C12]/85 text-[#F8FAFC] border-[#38BDF8]/60 hover:scale-110'
                        : 'bg-[#080C12]/80 text-[#94A3B8] border-white/25 hover:scale-110'
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                  </span>
                </button>
              </div>
            );
          })}

          {/* Desktop floating glassmorphic inspector card (only visible on hover or pin) */}
          <AnimatePresence mode="wait">
            {selectedDevice && selectedHotspot && (
              <motion.div
                key={selectedDevice.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 6 }}
                transition={{ duration: 0.18 }}
                onClick={(e) => e.stopPropagation()}
                onMouseEnter={() => clearLeaveTimer()}
                onMouseLeave={handleHotspotLeave}
                className="hidden md:block absolute bottom-5 left-5 z-30 w-80 lg:w-96 glass-panel-strong rounded-2xl p-4 shadow-2xl"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-[11px] font-medium text-[#38BDF8]">{selectedHotspot.shortNote}</p>
                    <h3 className="text-base font-semibold text-[#F8FAFC] mt-0.5">
                      {selectedDevice.name}
                    </h3>
                  </div>
                  <button
                    type="button"
                    onClick={() => setHoveredHotspotId(null)}
                    aria-label="Ẩn chi tiết điểm tương tác"
                    className="text-[#94A3B8] hover:text-[#F8FAFC] p-1 cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <p className="text-xs text-[#94A3B8] mt-2 leading-relaxed">
                  {selectedDevice.description}
                </p>

                <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between gap-3">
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

                  {selectedDevice.type === 'lock' ? (
                    <button
                      type="button"
                      onClick={() => handleControlClick(selectedDevice)}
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
                  ) : selectedDevice.type !== 'solar' && selectedDevice.type !== 'sensor' ? (
                    <ToggleSwitch
                      size="sm"
                      checked={selectedDevice.isOn}
                      onChange={() => handleControlClick(selectedDevice)}
                      label={`Bật/tắt ${selectedDevice.name}`}
                    />
                  ) : (
                    <span className="text-[11px] text-[#D4B483] font-medium">Giám sát liên tục</span>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Responsive Quick Hotspot Selector Strip (always visible on mobile & tablet, helpful overview on desktop) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {EXTERIOR_HOTSPOTS.map((spot) => {
          const device = devices.find((d) => d.id === spot.deviceId);
          if (!device) return null;
          const isSelected = activeHotspotId === spot.id;
          const Icon = HOTSPOT_ICON[spot.deviceId] || ShieldCheck;

          return (
            <div
              key={spot.id}
              onMouseEnter={() => handleHotspotEnter(spot.id)}
              onMouseLeave={handleHotspotLeave}
              onClick={() => handleHotspotEnter(spot.id)}
              className={`rounded-xl p-3.5 border transition-all cursor-pointer ${
                isSelected
                  ? 'bg-[#161F30] border-[#38BDF8]/50'
                  : 'bg-[#111827]/70 border-white/8 hover:border-white/20'
              }`}
            >
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-2.5 min-w-0">
                  <span
                    className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${
                      device.isOn ? 'bg-[#38BDF8]/15 text-[#38BDF8]' : 'bg-white/5 text-[#94A3B8]'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-[#F8FAFC] truncate">{device.name}</p>
                    <p className="text-[11px] text-[#94A3B8] truncate">
                      {getDeviceStatusLabel(device)}
                    </p>
                  </div>
                </div>

                {device.type === 'lock' ? (
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleControlClick(device);
                    }}
                    className="px-2 py-1 rounded-md text-[11px] font-medium bg-white/8 hover:bg-white/15 text-[#F8FAFC] shrink-0 cursor-pointer"
                  >
                    {device.locked ? 'Mở' : 'Khóa'}
                  </button>
                ) : device.type !== 'solar' && device.type !== 'sensor' ? (
                  <ToggleSwitch
                    size="sm"
                    checked={device.isOn}
                    onChange={() => handleControlClick(device)}
                    label={`Điều khiển ${device.name}`}
                  />
                ) : null}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
