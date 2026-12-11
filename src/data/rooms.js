const BASE_URL = import.meta.env.BASE_URL;

export const ROOMS = [
  {
    id: 'living-room',
    name: 'Phòng khách',
    englishName: 'Grand Living Lounge',
    floor: '1',
    floorLabel: 'Tầng 1',
    area: 68,
    image: `${BASE_URL}images/room-living.jpg`,
    shortDescription:
      'Không gian thông tầng tràn ngập ánh sáng tự nhiên với hệ thống chiếu sáng ngữ cảnh và giải trí OLED tích hợp.',
    description:
      'Trái tim của biệt thự SMART LIVING kết hợp trần cao hai tầng, vách kính toàn cảnh và hệ thống điều phối ánh sáng – âm thanh – khí hậu tự động theo thời gian thực.',
    ambientTemp: 23.5,
    humidity: 52,
    highlights: ['Kịch bản rạp chiếu phim tại gia', 'Rèm cơ giới cảm biến nắng', 'Chiếu sáng ấm 2700K–6500K'],
  },
  {
    id: 'kitchen',
    name: 'Phòng bếp',
    englishName: 'Culinary Atelier',
    floor: '1',
    floorLabel: 'Tầng 1',
    area: 42,
    image: `${BASE_URL}images/room-kitchen.jpg`,
    shortDescription:
      'Đảo bếp đá nguyên khối cùng thiết bị nấu nướng thông minh, khử mùi tự động và chiếu sáng tuyến tính tinh tế.',
    description:
      'Thiết kế tối giản với tủ âm tường không tay nắm, bếp từ cảm ứng kết nối hút mùi tự động và tủ lạnh AI theo dõi thực phẩm tươi mỗi ngày.',
    ambientTemp: 24.0,
    humidity: 50,
    highlights: ['Bếp từ kết nối hút mùi tự động', 'Tủ lạnh AI quản lý thực phẩm', 'Đèn LED âm tủ cảm biến chuyển động'],
  },
  {
    id: 'bedroom',
    name: 'Phòng ngủ',
    englishName: 'Master Sanctuary',
    floor: '2',
    floorLabel: 'Tầng 2',
    area: 52,
    image: `${BASE_URL}images/room-bedroom.jpg`,
    shortDescription:
      'Không gian nghỉ dưỡng tĩnh lặng với ánh sáng sinh học Circadian, rèm cản sáng hai lớp và điều hòa không tiếng ồn.',
    description:
      'Phòng ngủ master tối ưu chất lượng giấc ngủ bằng dải sáng gián tiếp dịu mắt, chế độ đánh thức mô phỏng bình minh và cảm biến chất lượng không khí liên tục.',
    ambientTemp: 22.0,
    humidity: 55,
    highlights: ['Đánh thức bình minh tự nhiên', 'Điều hòa siêu êm 19dB', 'Rèm hai lớp tự động theo giờ ngủ'],
  },
  {
    id: 'bathroom',
    name: 'Phòng tắm',
    englishName: 'Thermal Spa Suite',
    floor: '2',
    floorLabel: 'Tầng 2',
    area: 26,
    image: `${BASE_URL}images/room-bathroom.jpg`,
    shortDescription:
      'Trải nghiệm spa tại gia với gương thông minh chống mờ, vòi sen điều nhiệt chính xác và đèn sưởi sàn.',
    description:
      'Ốp đá travertine tối màu kết hợp bồn tắm đá nguyên khối, hệ thống sen tắm ghi nhớ nhiệt độ cá nhân và thông gió tự động theo độ ẩm.',
    ambientTemp: 25.0,
    humidity: 60,
    highlights: ['Gương thông minh chống mờ tích hợp', 'Ghi nhớ nhiệt độ nước 38°C', 'Hút ẩm tự động theo cảm biến'],
  },
  {
    id: 'office',
    name: 'Phòng làm việc',
    englishName: 'Executive Studio',
    floor: '2',
    floorLabel: 'Tầng 2',
    area: 34,
    image: `${BASE_URL}images/room-office.jpg`,
    shortDescription:
      'Góc làm việc tập trung với ánh sáng chống mỏi mắt CRI 97, rèm chống chói và lọc không khí tinh khiết.',
    description:
      'Vách gỗ tiêu âm kết hợp bàn làm việc gỗ óc chó nổi, tự động cân chỉnh cường độ sáng theo ánh nắng ngoài trời để duy trì sự tập trung tối đa.',
    ambientTemp: 23.0,
    humidity: 48,
    highlights: ['Ánh sáng chuẩn CRI 97 chống mỏi mắt', 'Mành che tự động chống chói màn hình', 'Lọc bụi mịn PM2.5 liên tục'],
  },
  {
    id: 'garage',
    name: 'Garage',
    englishName: 'EV Mobility Vault',
    floor: '1',
    floorLabel: 'Tầng 1',
    area: 48,
    image: `${BASE_URL}images/room-garage.jpg`,
    shortDescription:
      'Garage hai xe với cửa kính mờ tự động, bộ sạc nhanh EV thông minh và nhận diện biển số vào nhà.',
    description:
      'Sàn epoxy tối mờ sang trọng cùng trạm sạc xe điện 22kW điều phối công suất trực tiếp từ hệ thống pin mặt trời trên mái.',
    ambientTemp: 26.5,
    humidity: 54,
    highlights: ['Sạc nhanh EV ưu tiên điện mặt trời', 'Cửa cuốn kính mờ mở bằng nhận diện xe', 'Đèn dẫn hướng kích hoạt theo chuyển động'],
  },
  {
    id: 'garden',
    name: 'Sân vườn',
    englishName: 'Botanical Courtyard',
    floor: 'exterior',
    floorLabel: 'Ngoại thất',
    area: 185,
    image: `${BASE_URL}images/room-garden.jpg`,
    shortDescription:
      'Hồ cảnh quan, hiên gỗ thư giãn cùng hệ thống tưới phun sương theo độ ẩm đất và đèn lối đi hoàng hôn.',
    description:
      'Mảng xanh bao quanh biệt thự được chăm sóc tự động dựa trên dự báo thời tiết, cảm biến độ ẩm đất và kịch bản ánh sáng ngoại thất ban đêm.',
    ambientTemp: 27.0,
    humidity: 64,
    highlights: ['Tưới tự động theo độ ẩm đất', 'Đèn trụ sân vườn bật lúc hoàng hôn', 'Cảm biến thời tiết & lượng mưa'],
  },
];

export const ROOM_MAP = Object.fromEntries(ROOMS.map((room) => [room.id, room]));
