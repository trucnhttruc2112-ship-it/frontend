export const AUTOMATION_SCENES = [
  {
    id: 'morning',
    name: 'Morning Mode',
    viName: 'Chào buổi sáng',
    description: 'Mở rèm đón nắng tự nhiên, bật ánh sáng nhẹ dịu mắt và tắt chế độ ngủ.',
    icon: 'Sunrise',
    accent: '#D4B483',
    summary: 'Mở rèm 85% • Đèn 45% ấm • Nhiệt độ 24°C',
  },
  {
    id: 'welcome',
    name: 'Welcome Home',
    viName: 'Chào đón về nhà',
    description: 'Mở khóa cổng, bật đèn phòng khách – sảnh đón và cân chỉnh điều hòa mát mẻ.',
    icon: 'Home',
    accent: '#38BDF8',
    summary: 'Bật đèn chính • Điều hòa 23°C • Mở cổng',
  },
  {
    id: 'movie',
    name: 'Movie Mode',
    viName: 'Rạp chiếu phim',
    description: 'Giảm ánh sáng phòng khách xuống 15%, đóng kín rèm và bật Smart TV OLED cùng loa vòm.',
    icon: 'Film',
    accent: '#22D3EE',
    summary: 'Đèn 15% • Đóng rèm 0% • Bật TV & Loa',
  },
  {
    id: 'sleep',
    name: 'Sleep Mode',
    viName: 'Chế độ ngủ sâu',
    description: 'Tắt TV và đèn sinh hoạt, khóa toàn bộ cửa, giữ điều hòa phòng ngủ êm ái 22°C.',
    icon: 'Moon',
    accent: '#818CF8',
    summary: 'Tắt TV & đèn • Khóa cửa • Phòng ngủ 22°C',
  },
  {
    id: 'away',
    name: 'Away Mode',
    viName: 'Vắng nhà an toàn',
    description: 'Tắt toàn bộ thiết bị giải trí & chiếu sáng không cần thiết, khóa cửa và bật camera bảo vệ.',
    icon: 'ShieldCheck',
    accent: '#F59E0B',
    summary: 'Tắt đèn & điều hòa • Khóa toàn nhà • Bật Camera',
  },
  {
    id: 'eco',
    name: 'Eco Mode',
    viName: 'Tiết kiệm năng lượng',
    description: 'Tối ưu công suất điều hòa lên 26°C, giảm độ sáng đèn xuống 50% và ưu tiên điện mặt trời.',
    icon: 'Leaf',
    accent: '#34D399',
    summary: 'Giảm 32% công suất • Đèn 50% • Điều hòa 26°C',
  },
];

export function applySceneToDevices(devices, sceneId) {
  return devices.map((device) => {
    switch (sceneId) {
      case 'morning': {
        if (device.type === 'curtain') return { ...device, isOn: true, openPercent: 85 };
        if (device.type === 'light') return { ...device, isOn: true, brightness: 45, color: '#D4B483' };
        if (device.type === 'ac') return { ...device, isOn: true, temperature: 24 };
        if (device.id === 'gd-irrigation') return { ...device, isOn: true };
        return device;
      }
      case 'welcome': {
        if (device.id === 'ext-gate') return { ...device, isOn: true, locked: false };
        if (device.id === 'lr-light' || device.id === 'kt-light' || device.id === 'gd-lights') {
          return { ...device, isOn: true, brightness: 80, color: '#D4B483' };
        }
        if (device.id === 'lr-ac') return { ...device, isOn: true, temperature: 23 };
        if (device.id === 'lr-speaker') return { ...device, isOn: true };
        if (device.id === 'lr-vacuum') return { ...device, isOn: false };
        return device;
      }
      case 'movie': {
        if (device.id === 'lr-light') return { ...device, isOn: true, brightness: 15, color: '#38BDF8' };
        if (device.id === 'lr-curtain') return { ...device, isOn: true, openPercent: 0 };
        if (device.id === 'lr-tv' || device.id === 'lr-speaker') return { ...device, isOn: true };
        if (device.id === 'kt-light') return { ...device, isOn: false, brightness: 0 };
        return device;
      }
      case 'sleep': {
        if (device.type === 'tv' || device.id === 'lr-speaker') return { ...device, isOn: false };
        if (device.id === 'bd-light') return { ...device, isOn: true, brightness: 12, color: '#D4B483' };
        if (device.type === 'light') return { ...device, isOn: false, brightness: 0 };
        if (device.id === 'bd-curtain' || device.id === 'lr-curtain') return { ...device, openPercent: 0 };
        if (device.id === 'bd-ac') return { ...device, isOn: true, temperature: 22 };
        if (device.type === 'ac') return { ...device, isOn: false };
        if (device.type === 'lock') return { ...device, isOn: true, locked: true };
        if (device.type === 'camera') return { ...device, isOn: true };
        return device;
      }
      case 'away': {
        if (device.type === 'light' || device.type === 'tv' || device.type === 'speaker' || device.type === 'ac') {
          return { ...device, isOn: false };
        }
        if (device.id === 'lr-vacuum') return { ...device, isOn: true };
        if (device.type === 'lock') return { ...device, isOn: true, locked: true };
        if (device.type === 'camera' || device.type === 'sensor') return { ...device, isOn: true };
        if (device.type === 'curtain') return { ...device, openPercent: 20 };
        return device;
      }
      case 'eco': {
        if (device.type === 'light' && device.isOn) return { ...device, brightness: Math.min(device.brightness ?? 60, 50) };
        if (device.type === 'ac' && device.isOn) return { ...device, temperature: Math.max(device.temperature ?? 24, 26) };
        if (device.type === 'curtain') return { ...device, openPercent: 70 };
        if (device.id === 'lr-tv' && device.isOn) return { ...device, isOn: false };
        return device;
      }
      default:
        return device;
    }
  });
}
