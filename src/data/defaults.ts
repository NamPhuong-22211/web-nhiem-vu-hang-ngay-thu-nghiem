import {
  Character,
  MilestoneReward,
  NavTabItem,
  Quest,
  QuestDifficulty,
  ThemeOption,
} from '../types/game';

export const DIFFICULTY_XP_MAP: Record<QuestDifficulty, number> = {
  Dễ: 20,
  'Trung bình': 40,
  Khó: 60,
};

export const THEMES: ThemeOption[] = [
  {
    id: 'tech-blue',
    name: 'Xanh dương công nghệ',
    modeLabel: 'Sáng',
    isDark: false,
    swatchColor: '#2563eb',
    surfacePreview: '#ffffff',
  },
  {
    id: 'dark-indigo',
    name: 'Chế độ tối',
    modeLabel: 'Tối',
    isDark: true,
    swatchColor: '#818cf8',
    surfacePreview: '#131a2f',
  },
  {
    id: 'energy-green',
    name: 'Xanh lá năng lượng',
    modeLabel: 'Sáng',
    isDark: false,
    swatchColor: '#059669',
    surfacePreview: '#ffffff',
  },
  {
    id: 'sunset-amber',
    name: 'Cam hoàng hôn',
    modeLabel: 'Sáng',
    isDark: false,
    swatchColor: '#ea580c',
    surfacePreview: '#ffffff',
  },
];

export const HERO_BANNER_URL =
  '/src/assets/images/hero_academy_banner_1795956426723.jpg';

export const CHARACTERS: Character[] = [
  {
    id: 'scholar',
    name: 'Học giả Minh Triết',
    title: 'Người giữ tri thức cổ thư',
    archetype: 'Học thuật & Phân tích',
    personality:
      'Điềm tĩnh, ham học hỏi và luôn tìm thấy niềm vui trong từng trang sách. Thích ghi chép hệ thống và đào sâu bản chất vấn đề.',
    passiveName: 'Ánh Đèn Thư Viện',
    passiveDescription:
      'Tăng cảm hứng đọc hiểu và giúp hệ thống hóa ghi chú học tập mạch lạc mỗi ngày.',
    portraitUrl: '/src/assets/images/chibi_scholar_1795956424111.jpg',
    accentHex: '#2563eb',
    stats: [
      { label: 'Trí tuệ', value: 94 },
      { label: 'Tập trung', value: 86 },
      { label: 'Kỷ luật', value: 82 },
    ],
  },
  {
    id: 'warrior',
    name: 'Chiến binh Kỷ Luật',
    title: 'Vệ binh thép bền bỉ',
    archetype: 'Ý chí & Hành động',
    personality:
      'Kiên định, dứt khoát và không bao giờ bỏ dở mục tiêu đã đề ra. Biến từng thói quen nhỏ thành thành trì vững chắc.',
    passiveName: 'Khiên Chống Trì Hoãn',
    passiveDescription:
      'Củng cố tinh thần vượt qua các nhiệm vụ khó và giữ vững chuỗi Streak qua những ngày bận rộn.',
    portraitUrl: '/src/assets/images/chibi_warrior_1795956424761.jpg',
    accentHex: '#0284c7',
    stats: [
      { label: 'Kỷ luật', value: 96 },
      { label: 'Sức bền', value: 90 },
      { label: 'Trí tuệ', value: 76 },
    ],
  },
  {
    id: 'explorer',
    name: 'Nhà thám hiểm Sáng Tạo',
    title: 'Người vẽ bản đồ chân trời',
    archetype: 'Khám phá & Kỹ năng mới',
    personality:
      'Tò mò, linh hoạt và giàu năng lượng tích cực. Luôn sẵn sàng thử nghiệm kỹ năng mới và biến việc học thành chuyến phiêu lưu.',
    passiveName: 'La Bàn Cảm Hứng',
    passiveDescription:
      'Mở rộng góc nhìn sáng tạo khi thực hành kỹ năng thực tế và kết nối kiến thức đa lĩnh vực.',
    portraitUrl: '/src/assets/images/chibi_explorer_1795956425367.jpg',
    accentHex: '#059669',
    stats: [
      { label: 'Sáng tạo', value: 95 },
      { label: 'Linh hoạt', value: 89 },
      { label: 'Kỷ luật', value: 78 },
    ],
  },
  {
    id: 'chronomancer',
    name: 'Pháp sư Thời Gian',
    title: 'Bậc thầy nhịp độ tập trung',
    archetype: 'Quản trị thời gian',
    personality:
      'Sâu sắc, cân bằng và trân trọng từng khoảnh khắc. Biết cách sắp xếp phiên học ngắn hiệu quả để đạt kết quả cao nhất.',
    passiveName: 'Đồng Hồ Cát Tĩnh Lặng',
    passiveDescription:
      'Giữ nhịp độ học tập đều đặn, cân bằng giữa cường độ tập trung sâu và thời gian nghỉ ngơi.',
    portraitUrl: '/src/assets/images/chibi_chronomancer_1795956425666.jpg',
    accentHex: '#7c3aed',
    stats: [
      { label: 'Tập trung', value: 95 },
      { label: 'Quản trị', value: 92 },
      { label: 'Sáng tạo', value: 84 },
    ],
  },
];

export const DEFAULT_QUESTS: Quest[] = [
  {
    id: 'quest-default-1',
    title: 'Đọc 20 trang sách chuyên ngành hoặc tài liệu môn học',
    category: 'Học tập',
    difficulty: 'Trung bình',
    createdAt: '2026-11-29T00:00:00.000Z',
  },
  {
    id: 'quest-default-2',
    title: 'Hoàn thành 2 phiên tập trung sâu không xao nhãng (25 phút/phiên)',
    category: 'Học tập',
    difficulty: 'Khó',
    createdAt: '2026-11-29T00:00:00.000Z',
  },
  {
    id: 'quest-default-3',
    title: 'Uống đủ 2 lít nước và vận động giãn cơ 10 phút',
    category: 'Sức khỏe',
    difficulty: 'Dễ',
    createdAt: '2026-11-29T00:00:00.000Z',
  },
  {
    id: 'quest-default-4',
    title: 'Ôn tập và ghi nhớ 15 từ vựng hoặc thuật ngữ mới',
    category: 'Kỹ năng',
    difficulty: 'Dễ',
    createdAt: '2026-11-29T00:00:00.000Z',
  },
  {
    id: 'quest-default-5',
    title: 'Viết tổng kết 3 ý chính đã học được trong ngày',
    category: 'Kỹ năng',
    difficulty: 'Trung bình',
    createdAt: '2026-11-29T00:00:00.000Z',
  },
];

export const NAV_TABS: NavTabItem[] = [
  {
    id: 'dashboard',
    label: 'Trang chủ',
    isReady: true,
  },
  {
    id: 'quests',
    label: 'Nhiệm vụ hằng ngày',
    isReady: true,
  },
  {
    id: 'schedule',
    label: 'Thời khóa biểu',
    isReady: false,
    comingSoonTitle: 'Thời khóa biểu thông minh đang phát triển',
    comingSoonDescription:
      'Không gian sắp xếp lịch học theo khung giờ, đồng bộ phiên Pomodoro và nhắc nhở nhiệm vụ theo tuần sẽ sớm được bổ sung ở bản cập nhật kế tiếp.',
    plannedFeatures: [
      'Lập lịch khối thời gian học tập theo tuần trực quan',
      'Gắn trực tiếp nhiệm vụ hằng ngày vào từng khung giờ',
      'Bộ đếm tập trung Pomodoro tích hợp cộng XP tự động',
    ],
  },
  {
    id: 'arena',
    label: 'Đấu trường',
    isReady: false,
    comingSoonTitle: 'Đấu trường thử thách đang phát triển',
    comingSoonDescription:
      'Chế độ thử thách bản thân và thi đấu kỷ luật theo tuần cùng bảng xếp hạng điểm kinh nghiệm sẽ được mở khóa ở giai đoạn tiếp theo.',
    plannedFeatures: [
      'Thử thách 7 ngày không gián đoạn cùng nhân vật đồng hành',
      'Đấu Boss cuối tuần bằng tổng XP nhiệm vụ hoàn thành',
      'Thống kê lịch sử phong độ và tỷ lệ thắng thử thách',
    ],
  },
  {
    id: 'events',
    label: 'Sự kiện & Thành tựu',
    isReady: false,
    comingSoonTitle: 'Sự kiện & Thành tựu đang phát triển',
    comingSoonDescription:
      'Hệ thống bộ sưu tập huy hiệu cột mốc, chuỗi sự kiện mùa thi và bảng nhật ký thành tích cá nhân đang được hoàn thiện.',
    plannedFeatures: [
      'Bộ sưu tập huy hiệu theo cấp độ, Streak và số nhiệm vụ',
      'Sự kiện tăng tốc XP cuối tuần theo chủ đề học tập',
      'Nhật ký hành trình phát triển bản thân theo tháng',
    ],
  },
  {
    id: 'shop',
    label: 'Cửa hàng lộ trình',
    isReady: false,
    comingSoonTitle: 'Cửa hàng lộ trình đang phát triển',
    comingSoonDescription:
      'Nơi quy đổi điểm thưởng để mở khóa các gói lộ trình tự học mẫu (Ngoại ngữ, Lập trình, Kỹ năng mềm) và trang phục nhân vật.',
    plannedFeatures: [
      'Thư viện mẫu nhiệm vụ theo lộ trình 30 ngày',
      'Mở khóa khung chân dung và danh hiệu đặc biệt',
      'Gói bài tập rèn luyện thói quen buổi sáng & buổi tối',
    ],
  },
  {
    id: 'about',
    label: 'Giới thiệu & Liên hệ',
    isReady: false,
    comingSoonTitle: 'Giới thiệu & Liên hệ đang phát triển',
    comingSoonDescription:
      'Trang thông tin về triết lý học tập game hóa của QuestNote, hướng dẫn chi tiết công thức XP/Streak và kênh đóng góp ý kiến.',
    plannedFeatures: [
      'Tài liệu hướng dẫn phương pháp duy trì thói quen bền vững',
      'Bảng minh họa công thức thăng cấp và quy tắc Streak',
      'Biểu mẫu gửi phản hồi và đề xuất tính năng mới',
    ],
  },
];

export const PRESET_MILESTONES: Record<number, MilestoneReward> = {
  2: {
    level: 2,
    badgeTitle: 'Tân Binh Bền Bỉ',
    rewardDescription: 'Mở khóa huy hiệu khởi đầu hành trình tự học có hệ thống.',
  },
  3: {
    level: 3,
    badgeTitle: 'Người Giữ Nhịp',
    rewardDescription: 'Mở khóa danh hiệu duy trì kỷ luật và thói quen tích cực.',
  },
  4: {
    level: 4,
    badgeTitle: 'Học Giả Tinh Anh',
    rewardDescription: 'Mở khóa huy hiệu tập trung cao độ qua nhiều chu kỳ học.',
  },
  5: {
    level: 5,
    badgeTitle: 'Bậc Thầy Thói Quen',
    rewardDescription: 'Cột mốc danh giá ghi nhận sự kiên trì vượt trội mỗi ngày.',
  },
  6: {
    level: 6,
    badgeTitle: 'Chiến Lược Gia Tri Thức',
    rewardDescription: 'Mở khóa huy hiệu làm chủ thời gian và mục tiêu dài hạn.',
  },
  8: {
    level: 8,
    badgeTitle: 'Hiền Triết Kỷ Luật',
    rewardDescription: 'Danh hiệu cao cấp cho tinh thần tự học không ngừng nghỉ.',
  },
  10: {
    level: 10,
    badgeTitle: 'Huyền Thoại Học Viện',
    rewardDescription: 'Huy hiệu tối thượng tôn vinh hành trình phát triển toàn diện.',
  },
};
