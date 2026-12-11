import { useMemo, useState } from 'react';
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { Leaf, Sun, Zap } from 'lucide-react';
import {
  DAILY_ENERGY_SERIES,
  WEEKLY_ENERGY_SERIES,
  ECO_COMPARISON_DATA,
} from '../../data/energyData';
import { computeRoomConsumption } from '../../utils/energyCalculator';
import { formatCurrencyVND } from '../../utils/formatters';
import { useSmartHome } from '../../context/SmartHomeContext';

function ChartTooltip({ active, payload, label, unit = 'kWh' }) {
  if (!active || !payload || !payload.length) return null;
  return (
    <div className="glass-panel-strong rounded-xl px-3.5 py-2.5 text-xs shadow-xl">
      <p className="font-semibold text-[#F8FAFC] mb-1.5">{label}</p>
      <div className="space-y-1">
        {payload.map((entry) => (
          <div key={entry.dataKey} className="flex items-center justify-between gap-4">
            <span className="text-[#94A3B8] flex items-center gap-1.5">
              <span
                className="w-2 h-2 rounded-full"
                style={{ backgroundColor: entry.color }}
              />
              {entry.name}
            </span>
            <span className="font-medium text-[#F8FAFC]">
              {entry.value} {unit}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function EnergyAnalytics() {
  const [period, setPeriod] = useState('day');
  const { devices, metrics, ecoModeEnabled, applyScene } = useSmartHome();

  const timeSeries = useMemo(() => {
    const base = period === 'day' ? DAILY_ENERGY_SERIES : WEEKLY_ENERGY_SERIES;
    return base.map((item) => ({
      ...item,
      actual: ecoModeEnabled ? item.ecoConsumption : item.consumption,
    }));
  }, [period, ecoModeEnabled]);

  const roomBreakdown = useMemo(() => computeRoomConsumption(devices), [devices]);

  const estimatedMonthlySavedKwh = Math.round((metrics.savedKwh + 5.4) * 30);
  const estimatedMonthlySavedVnd = estimatedMonthlySavedKwh * 2900;

  return (
    <div className="space-y-6">
      {/* Header + Filter Controls */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h3 className="text-xl sm:text-2xl font-semibold text-[#F8FAFC]">
            Phân tích năng lượng &amp; Điện mặt trời
          </h3>
          <p className="text-xs sm:text-sm text-[#94A3B8] mt-1">
            Dữ liệu mô phỏng theo công suất thiết bị thực tế trên hệ thống SMART LIVING.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {!ecoModeEnabled && (
            <button
              type="button"
              onClick={() => applyScene('eco')}
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-medium bg-emerald-500/15 border border-emerald-400/30 text-emerald-300 hover:bg-emerald-500/25 transition-colors cursor-pointer"
            >
              <Leaf className="w-3.5 h-3.5" />
              <span>Thử bật Eco Mode</span>
            </button>
          )}

          <div
            role="group"
            aria-label="Bộ lọc thời gian năng lượng"
            className="inline-flex p-1 rounded-xl bg-[#111827] border border-white/10"
          >
            <button
              type="button"
              onClick={() => setPeriod('day')}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                period === 'day'
                  ? 'bg-[#38BDF8] text-[#080C12]'
                  : 'text-[#94A3B8] hover:text-[#F8FAFC]'
              }`}
            >
              Theo ngày
            </button>
            <button
              type="button"
              onClick={() => setPeriod('week')}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                period === 'week'
                  ? 'bg-[#38BDF8] text-[#080C12]'
                  : 'text-[#94A3B8] hover:text-[#F8FAFC]'
              }`}
            >
              Theo tuần
            </button>
          </div>
        </div>
      </div>

      {/* KPI Summary Strip */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="rounded-2xl bg-[#111827]/75 border border-white/10 p-5 flex items-center justify-between">
          <div>
            <p className="text-xs text-[#94A3B8]">Công suất tức thời</p>
            <p className="text-2xl font-semibold text-[#F8FAFC] mt-1">{metrics.currentKw} kW</p>
            <p className="text-xs text-[#38BDF8] mt-1">
              Ước tính {metrics.estimatedDailyKwh} kWh/ngày
            </p>
          </div>
          <span className="w-11 h-11 rounded-xl bg-[#38BDF8]/12 border border-[#38BDF8]/25 flex items-center justify-center text-[#38BDF8]">
            <Zap className="w-5 h-5" />
          </span>
        </div>

        <div className="rounded-2xl bg-[#111827]/75 border border-white/10 p-5 flex items-center justify-between">
          <div>
            <p className="text-xs text-[#94A3B8]">Sản lượng Solar áp mái</p>
            <p className="text-2xl font-semibold text-[#F8FAFC] mt-1">{metrics.solarOutputKw} kW</p>
            <p className="text-xs text-[#D4B483] mt-1">Đáp ứng ~68% phụ tải ban ngày</p>
          </div>
          <span className="w-11 h-11 rounded-xl bg-[#D4B483]/12 border border-[#D4B483]/25 flex items-center justify-center text-[#D4B483]">
            <Sun className="w-5 h-5" />
          </span>
        </div>

        <div className="rounded-2xl bg-[#111827]/75 border border-white/10 p-5 flex items-center justify-between">
          <div>
            <p className="text-xs text-[#94A3B8]">Tiết kiệm ước tính / tháng</p>
            <p className="text-2xl font-semibold text-emerald-400 mt-1">
              {estimatedMonthlySavedKwh} kWh
            </p>
            <p className="text-xs text-[#94A3B8] mt-1">
              ≈ {formatCurrencyVND(estimatedMonthlySavedVnd)}
            </p>
          </div>
          <span className="w-11 h-11 rounded-xl bg-emerald-500/12 border border-emerald-500/25 flex items-center justify-center text-emerald-400">
            <Leaf className="w-5 h-5" />
          </span>
        </div>
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Consumption vs Solar Chart */}
        <div className="lg:col-span-7 rounded-2xl bg-[#111827]/75 border border-white/10 p-5">
          <div className="mb-4">
            <h4 className="text-sm font-semibold text-[#F8FAFC]">
              Tiêu thụ điện vs. Năng lượng mặt trời ({period === 'day' ? '24 giờ' : '7 ngày'})
            </h4>
            <p className="text-xs text-[#94A3B8] mt-0.5">
              {ecoModeEnabled
                ? 'Đang hiển thị đường tiêu thụ đã tối ưu khi bật Eco Mode'
                : 'Đơn vị: kWh mô phỏng theo tải thiết bị'}
            </p>
          </div>

          <div className="h-[280px] w-full min-w-0">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={timeSeries} margin={{ top: 10, right: 12, left: -16, bottom: 0 }}>
                <defs>
                  <linearGradient id="gradConsumption" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#38BDF8" stopOpacity={0.38} />
                    <stop offset="95%" stopColor="#38BDF8" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="gradSolar" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#D4B483" stopOpacity={0.38} />
                    <stop offset="95%" stopColor="#D4B483" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.12)" />
                <XAxis dataKey="label" stroke="#94A3B8" fontSize={12} tickLine={false} />
                <YAxis stroke="#94A3B8" fontSize={12} tickLine={false} />
                <Tooltip content={<ChartTooltip />} />
                <Legend wrapperStyle={{ fontSize: '12px', color: '#94A3B8' }} />
                <Area
                  type="monotone"
                  dataKey="actual"
                  name="Tiêu thụ (kWh)"
                  stroke="#38BDF8"
                  strokeWidth={2}
                  fillOpacity={1}
                  fill="url(#gradConsumption)"
                />
                <Area
                  type="monotone"
                  dataKey="solar"
                  name="Điện mặt trời (kWh)"
                  stroke="#D4B483"
                  strokeWidth={2}
                  fillOpacity={1}
                  fill="url(#gradSolar)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Before & After Eco Mode Comparison */}
        <div className="lg:col-span-5 rounded-2xl bg-[#111827]/75 border border-white/10 p-5">
          <div className="mb-4">
            <h4 className="text-sm font-semibold text-[#F8FAFC]">
              So sánh trước &amp; sau Eco Mode
            </h4>
            <p className="text-xs text-[#94A3B8] mt-0.5">
              Giảm trung bình 32% điện năng tiêu thụ theo nhóm thiết bị
            </p>
          </div>

          <div className="h-[280px] w-full min-w-0">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={ECO_COMPARISON_DATA}
                margin={{ top: 10, right: 8, left: -16, bottom: 0 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.12)" />
                <XAxis dataKey="category" stroke="#94A3B8" fontSize={11} tickLine={false} />
                <YAxis stroke="#94A3B8" fontSize={12} tickLine={false} />
                <Tooltip content={<ChartTooltip />} />
                <Legend wrapperStyle={{ fontSize: '12px' }} />
                <Bar dataKey="standard" name="Tiêu chuẩn" fill="#64748B" radius={[6, 6, 0, 0]} />
                <Bar dataKey="eco" name="Eco Mode" fill="#22D3EE" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Room-by-Room Live Consumption */}
        <div className="lg:col-span-12 rounded-2xl bg-[#111827]/75 border border-white/10 p-5">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <div>
              <h4 className="text-sm font-semibold text-[#F8FAFC]">
                Mức tiêu thụ ước tính theo từng không gian
              </h4>
              <p className="text-xs text-[#94A3B8] mt-0.5">
                Tự động cập nhật ngay khi bạn bật/tắt thiết bị hoặc thay đổi độ sáng, nhiệt độ
              </p>
            </div>
            <span className="text-xs text-[#94A3B8]">Đơn vị: kWh / ngày (mô phỏng)</span>
          </div>

          <div className="h-[250px] w-full min-w-0">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={roomBreakdown}
                margin={{ top: 10, right: 12, left: -16, bottom: 0 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.12)" />
                <XAxis dataKey="name" stroke="#94A3B8" fontSize={12} tickLine={false} />
                <YAxis stroke="#94A3B8" fontSize={12} tickLine={false} />
                <Tooltip content={<ChartTooltip />} />
                <Bar
                  dataKey="kwh"
                  name="Điện tiêu thụ"
                  fill="#38BDF8"
                  radius={[8, 8, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}
