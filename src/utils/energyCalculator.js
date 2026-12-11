import { ROOM_MAP } from '../data/rooms';

export function getDeviceActualWatts(device) {
  if (!device.isOn) return 0;

  if (device.type === 'light') {
    const ratio = (device.brightness ?? 100) / 100;
    return Math.round(device.powerWatts * Math.max(0.15, ratio));
  }

  if (device.type === 'ac') {
    const temp = device.temperature ?? 24;
    const loadFactor = temp <= 20 ? 1.15 : temp >= 26 ? 0.72 : 0.92;
    return Math.round(device.powerWatts * loadFactor);
  }

  return device.powerWatts || 0;
}

export function computeHomeMetrics(devices, ecoModeEnabled = false) {
  const totalDevices = devices.length;
  const activeDevices = devices.filter((d) => d.isOn).length;
  const rawWatts = devices.reduce((sum, d) => sum + getDeviceActualWatts(d), 0);
  const currentKw = Number(((rawWatts * (ecoModeEnabled ? 0.78 : 1)) / 1000).toFixed(2));

  const acDevices = devices.filter((d) => d.type === 'ac' && d.isOn);
  const avgTemp =
    acDevices.length > 0
      ? Number(
          (acDevices.reduce((sum, d) => sum + (d.temperature ?? 23), 0) / acDevices.length).toFixed(1)
        )
      : 25.5;

  const locks = devices.filter((d) => d.type === 'lock');
  const allLocked = locks.every((l) => l.locked);
  const camerasActive = devices.filter((d) => d.type === 'camera' && d.isOn).length;

  const solarDevice = devices.find((d) => d.type === 'solar');
  const solarOutputKw = solarDevice?.isOn ? solarDevice.solarOutputKw ?? 4.8 : 0;

  const securityStatus =
    allLocked && camerasActive > 0
      ? 'Bảo vệ tối đa'
      : camerasActive > 0
      ? 'Có cửa đang mở'
      : 'Cần kiểm tra';

  const estimatedDailyKwh = Number((currentKw * 6.8).toFixed(1));
  const baselineDailyKwh = Number((estimatedDailyKwh * 1.34).toFixed(1));
  const savedKwh = Number(Math.max(0, baselineDailyKwh - estimatedDailyKwh).toFixed(1));

  return {
    totalDevices,
    activeDevices,
    currentKw,
    avgTemp,
    humidity: 53,
    allLocked,
    camerasActive,
    securityStatus,
    solarOutputKw,
    estimatedDailyKwh,
    savedKwh,
  };
}

export function computeRoomConsumption(devices) {
  const grouped = {};
  devices.forEach((device) => {
    const room = ROOM_MAP[device.roomId];
    if (!room) return;
    if (!grouped[room.id]) {
      grouped[room.id] = {
        roomId: room.id,
        name: room.name,
        watts: 0,
        activeCount: 0,
        totalCount: 0,
      };
    }
    grouped[room.id].totalCount += 1;
    if (device.isOn) {
      grouped[room.id].activeCount += 1;
      grouped[room.id].watts += getDeviceActualWatts(device);
    }
  });

  return Object.values(grouped).map((item) => ({
    ...item,
    kwh: Number(((item.watts * 6.5) / 1000).toFixed(2)),
  }));
}
