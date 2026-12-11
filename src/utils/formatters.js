export function formatCurrencyVND(amount) {
  return new Intl.NumberFormat('vi-VN', {
    style: 'currency',
    currency: 'VND',
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatWatts(watts) {
  if (watts >= 1000) {
    return `${(watts / 1000).toFixed(2)} kW`;
  }
  return `${watts} W`;
}

export function getDeviceStatusLabel(device) {
  if (!device.isOn) return 'Đang tắt';

  switch (device.type) {
    case 'light':
      return `Bật • ${device.brightness ?? 80}%`;
    case 'ac':
      return `${device.temperature ?? 23}°C • ${device.mode ?? 'Tự động'}`;
    case 'curtain':
      return `Mở ${device.openPercent ?? 50}%`;
    case 'lock':
      return device.locked ? 'Đã khóa an toàn' : 'Đang mở khóa';
    case 'sensor':
      return device.reading ?? 'Đang đo';
    case 'solar':
      return `Phát ${device.solarOutputKw ?? 4.8} kW`;
    default:
      return device.statusText ?? 'Đang hoạt động';
  }
}
