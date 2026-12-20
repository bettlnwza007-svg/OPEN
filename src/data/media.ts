export const MEDIA = {
  // Official attached assets
  cpLogo: '/assets/aistudio/image_2638c692.png',
  dhaninStudioDark: '/assets/aistudio/image_2f010c1e.png',
  dhaninInterview: '/assets/aistudio/image_164fe0cd.png',
  dhaninCoins: '/assets/aistudio/image_6493892e.png',

  // Distinct locally bundled photographs (no repetitive reuse)
  dhaninWide: '/assets/real/dhanin_real_wide.jpg',
  dhaninPortrait: '/assets/real/dhanin_real_cropped.jpg',
  suphachai: '/assets/real/suphachai_real.jpg',
  yaowarat: '/assets/real/yaowarat_real.jpg',
  shantou1950s: '/assets/real/shantou_1950s_real.jpg',
  hkHarbour: '/assets/real/hk_harbour_real.jpg',
  bangkokCbd: '/assets/real/bangkok_cbd.jpg',
  shenzhen: '/assets/real/shenzhen_real.jpg',
  shanghaiPudong: '/assets/real/shanghai_pudong.jpg',
  chickenFarm: '/assets/real/chicken_farm.jpg',
  containerPort: '/assets/real/container_ship.jpg',
  sevenBangkok: '/assets/real/seven_bangkok_real.jpg',
  lotusStore: '/assets/real/makro_lotus.jpg',
  greenhouse: '/assets/real/greenhouse_real.jpg',
  smartDrone: '/assets/real/smart_farm_drone.jpg',
  telecomSky: '/assets/real/telecom_5g_real.jpg',

  // Bespoke editorial imagery for Slide 18 centerpiece
  mentorTeam: '/src/assets/images/slide18_mentor_team_1797774224658.jpg',
  strategyBoard: '/src/assets/images/slide18_strategy_board_1797774228645.jpg',
} as const;

export type MediaKey = keyof typeof MEDIA;
