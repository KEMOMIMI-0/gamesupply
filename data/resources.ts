export type CategoryId = "tools" | "mods" | "guides" | "art" | "audio" | "games";

export interface Category {
  id: CategoryId;
  label: string;
  blurb: string;
  color: string;
}

export interface Resource {
  id: string;
  name: string;
  category: CategoryId;
  game: string;
  pitch: string;
  description: string[];
  highlights: string[];
  tags: string[];
  version: string;
  size: string;
  platform: string;
  license: string;
  updated: string;
  sourceLabel: string;
  sourceUrl?: string;
  downloadUrl?: string;
  cover?: string;
}

export const CATEGORIES: Category[] = [
  { id: "tools", label: "效率工具", blurb: "让游戏更顺手的软件", color: "#5cc8ff" },
  { id: "mods", label: "模组增强", blurb: "热门游戏的 MOD 与前置", color: "#b79cff" },
  { id: "guides", label: "攻略指南", blurb: "站内精编的实用攻略", color: "#ffb454" },
  { id: "art", label: "美术素材", blurb: "2D / 3D 与 UI 素材", color: "#ff8fb8" },
  { id: "audio", label: "音效配乐", blurb: "音效库与编曲工具", color: "#6fe3a1" },
  { id: "games", label: "免费游戏", blurb: "开源与免费佳作", color: "#ff7a6b" },
];

export const CATEGORY_MAP = Object.fromEntries(
  CATEGORIES.map((category) => [category.id, category]),
) as Record<CategoryId, Category>;

export const RESOURCES: Resource[] = [
  {
    id: "warcraft-iii",
    name: "魔兽争霸Ⅲ：冰封王座",
    category: "games",
    game: "Warcraft III: The Frozen Throne",
    pitch: "经典即时战略《魔兽争霸 III》冰封王座 Windows 安装包，单文件约 1.11 GB。",
    description: [
      "《魔兽争霸 III：冰封王座》是暴雪娱乐出品的即时战略游戏，包含《混乱之治》与《冰封王座》两部战役，以及自定义地图等玩法，是许多玩家心中的 RTS 经典。",
      "本站收录的安装包为 Windows 安装程序（Setup），单文件约 1.11 GB，版本标注 1.20 – 1.27，安装包时间 2026-12-12。安装包通过夸克网盘分享提供，点击「下载安装包」即可前往下载，下载后运行安装程序即可安装。",
    ],
    highlights: [
      "经典即时战略《魔兽争霸 III》冰封王座 Windows 安装程序",
      "安装包版本标注 1.20 至 1.27",
      "单文件安装程序，约 1.11 GB",
    ],
    tags: ["魔兽世界", "即时战略", "局域网", "RTS", "冰封王座", "单机", "经典"],
    version: "1.20 – 1.27",
    size: "1.11 GB",
    platform: "Windows",
    license: "商业软件（安装包）",
    updated: "2026-12-17",
    sourceLabel: "夸克网盘",
    downloadUrl: "https://pan.quark.cn/s/f67fbb172b55",
    cover: "/covers/warcraft-iii.png",
  },
  {
    id: "cod-black-ops",
    name: "使命召唤7：黑色行动",
    category: "games",
    game: "Call of Duty: Black Ops",
    pitch: "经典第一人称射击《使命召唤：黑色行动》（COD7）Windows 安装包，分卷共约 10.75 GB。",
    description: [
      "《使命召唤：黑色行动》（Call of Duty: Black Ops，常称 COD7）是 Treyarch 开发、Activision 发行的第一人称射击游戏，包含单人战役、僵尸模式与多人对战等玩法，是《使命召唤》系列的经典作品之一。",
      "本站收录的安装包为 Windows 安装程序（Setup），由 COD7.exe 与 COD7-1.bin、COD7-2.bin、COD7-3.bin 共 4 个分卷文件组成，合计约 10.75 GB，版本标注 1.5，安装包时间 2026-12-17。安装包通过夸克网盘分享提供，点击「下载安装包」即可前往下载，下载后请将 4 个文件放在同一文件夹内，运行 COD7.exe 即可安装。",
    ],
    highlights: [
      "经典第一人称射击《使命召唤：黑色行动》（COD7）Windows 安装程序",
      "安装包版本标注 1.5",
      "COD7.exe 与 3 个 .bin 分卷，共约 10.75 GB",
    ],
    tags: ["使命召唤", "COD7", "黑色行动", "第一人称射击", "僵尸模式", "多人联机", "局域网", "单机"],
    version: "1.5",
    size: "10.75 GB",
    platform: "Windows",
    license: "商业软件（安装包）",
    updated: "2026-12-17",
    sourceLabel: "夸克网盘",
    downloadUrl: "https://pan.quark.cn/s/9dac467c8056",
    cover: "/covers/cod-black-ops.png",
  },
  {
    id: "resident-evil-7",
    name: "生化危机7",
    category: "games",
    game: "Resident Evil 7: Biohazard",
    pitch: "经典生存恐怖《生化危机7》（Resident Evil 7: Biohazard）Windows 安装包，分卷共约 60.10 GB。",
    description: [
      "《生化危机7》（Resident Evil 7: Biohazard）是 CAPCOM 出品的生存恐怖游戏，以第一人称视角、贝克农场与伊森寻找妻子的剧情为特色，包含主线流程与多部 DLC 章节等玩法，是《生化危机》系列回归生存恐怖本源的代表作品之一。",
      "本站收录的安装包为 Windows 安装程序（Setup），由 Resident Evil 7.exe 与 Resident Evil 7-1.bin、Resident Evil 7-2.bin、Resident Evil 7-3.bin 共 4 个分卷文件组成，合计约 60.10 GB，版本标注 1.5，安装包时间 2026-12-24。安装包通过夸克网盘分享提供，点击「下载安装包」即可前往下载，下载后请将 4 个文件放在同一文件夹内，运行 Resident Evil 7.exe 即可安装。",
      "同时附带「高速解压程序」（高速解压程序.exe），可用于大文件并发解包：原生安装只能单线程顺序解压，大文件要很久；这个程序绕过安装引擎，直接并发解包，速度快很多，代价是不执行安装脚本（不写注册表、不建卸载项、不跑 [Code]），只是把文件摊出来。使用时运行高速解压程序.exe，将下载的主程序的.exe和bin文件+高速解压程序.exe放在同一文件夹内，运行高速解压程序.exe即可。",
    ],
    highlights: [
      "经典生存恐怖《生化危机7》（Resident Evil 7: Biohazard）Windows 安装程序",
      "安装包版本标注 1.5",
      "Resident Evil 7.exe 与 3 个 .bin 分卷，共约 60.10 GB",
    ],
    tags: ["生化危机", "RE7", "Resident Evil 7", "生存恐怖", "第一人称", "恐怖", "解谜", "单机"],
    version: "1.5",
    size: "60.10 GB",
    platform: "Windows",
    license: "商业软件（安装包）",
    updated: "2026-12-24",
    sourceLabel: "夸克网盘",
    downloadUrl: "https://pan.quark.cn/s/cdd0067d23e7",
    cover: "/covers/resident-evil-7.png",
  },
  {
    id: "resident-evil-6",
    name: "生化危机6",
    category: "games",
    game: "Resident Evil 6",
    pitch: "经典动作射击《生化危机6》（Resident Evil 6）Windows 安装包，分卷共约 16.28 GB。",
    description: [
      "《生化危机6》（Resident Evil 6）是 CAPCOM 出品的动作射击游戏，以里昂、克里斯、杰克与艾达等多位主角交叉叙事为特色，包含单人战役、双人合作与多人联机等玩法，是《生化危机》系列的经典作品之一。",
      "本站收录的安装包为 Windows 安装程序（Setup），由 Resident Evil 6.exe 与 Resident Evil 6-1.bin、Resident Evil 6-2.bin、Resident Evil 6-3.bin 共 4 个分卷文件组成，合计约 16.28 GB，版本标注 1.5，安装包时间 2026-12-24。安装包通过夸克网盘分享提供，点击「下载安装包」即可前往下载，下载后请将 4 个文件放在同一文件夹内，运行 Resident Evil 6.exe 即可安装。",
    ],
    highlights: [
      "经典动作射击《生化危机6》（Resident Evil 6）Windows 安装程序",
      "安装包版本标注 1.5",
      "Resident Evil 6.exe 与 3 个 .bin 分卷，共约 16.28 GB",
    ],
    tags: ["生化危机", "RE6", "Resident Evil 6", "动作射击", "第三人称射击", "双人合作", "多人联机", "局域网", "单机"],
    version: "1.5",
    size: "16.28 GB",
    platform: "Windows",
    license: "商业软件（安装包）",
    updated: "2026-12-24",
    sourceLabel: "夸克网盘",
    downloadUrl: "https://pan.quark.cn/s/a49141fd92e2",
    cover: "/covers/resident-evil-6.png",
  },
  {
    id: "cod-world-at-war",
    name: "使命召唤5：战争世界",
    category: "games",
    game: "Call of Duty: World at War",
    pitch: "经典第一人称射击《使命召唤：战争世界》（COD5）Windows 安装包，分卷共约 6.89 GB。",
    description: [
      "《使命召唤：战争世界》（Call of Duty: World at War，常称 COD5）是 Treyarch 开发、Activision 发行的第一人称射击游戏，以二战太平洋战场与欧洲东线战场为背景，包含单人战役、双人合作、僵尸模式与多人对战等玩法，是《使命召唤》系列的经典作品之一。",
      "本站收录的安装包为 Windows 安装程序（Setup），由 COD5.exe 与 COD5-1.bin 共 2 个分卷文件组成，合计约 6.89 GB，版本标注 1.5，安装包时间 2026-12-30。安装包通过夸克网盘分享提供，点击「下载安装包」即可前往下载，下载后请将 2 个文件放在同一文件夹内，运行 COD5.exe 即可安装。",
    ],
    highlights: [
      "经典第一人称射击《使命召唤：战争世界》（COD5）Windows 安装程序",
      "安装包版本标注 1.5",
      "COD5.exe 与 1 个 .bin 分卷，共约 6.89 GB",
    ],
    tags: ["使命召唤", "COD5", "战争世界", "World at War", "第一人称射击", "僵尸模式", "多人联机", "局域网", "单机"],
    version: "1.5",
    size: "6.89 GB",
    platform: "Windows",
    license: "商业软件（安装包）",
    updated: "2026-12-30",
    sourceLabel: "夸克网盘",
    downloadUrl: "https://pan.quark.cn/s/829b99f79ac7",
    cover: "/covers/cod-world-at-war.png",
  },
  {
    id: "miside",
    name: "米塔",
    category: "games",
    game: "MiSide",
    pitch: "心理恐怖冒险《米塔》（MiSide）Windows 安装包，单文件约 1.94 GB。",
    description: [
      "《米塔》（MiSide）是 AIHASTO 开发的独立心理恐怖冒险游戏，以主角被拉入手机游戏世界、与少女米塔及不同版本的米塔相遇的剧情为特色，包含探索解谜、剧情对话与各类小游戏等玩法，是 2024 年备受关注的恐怖游戏作品之一。",
      "本站收录的安装包为 Windows 安装程序（Setup），由单个文件 MiSide.exe 组成，约 1.94 GB，版本标注 1.5，安装包时间 2026-12-21。安装包通过夸克网盘分享提供，点击「下载安装包」即可前往下载，下载后运行 MiSide.exe 即可安装。",
    ],
    highlights: [
      "心理恐怖冒险《米塔》（MiSide）Windows 安装程序",
      "安装包版本标注 1.5",
      "单文件 MiSide.exe，约 1.94 GB",
    ],
    tags: ["米塔", "MiSide", "心理恐怖", "恐怖", "冒险", "解谜", "独立游戏", "单机"],
    version: "1.5",
    size: "1.94 GB",
    platform: "Windows",
    license: "商业软件（安装包）",
    updated: "2026-12-21",
    sourceLabel: "夸克网盘",
    downloadUrl: "https://pan.quark.cn/s/0887d5e7f403",
    cover: "/covers/miside.png",
  },
  {
    id: "cod-black-ops-2",
    name: "使命召唤9：黑色行动2",
    category: "games",
    game: "Call of Duty: Black Ops II",
    pitch: "经典第一人称射击《使命召唤：黑色行动2》（COD9）Windows 安装包，分卷共约 22.10 GB。",
    description: [
      "《使命召唤：黑色行动2》（Call of Duty: Black Ops II，常称 COD9）是 Treyarch 开发、Activision 发行的第一人称射击游戏，以近未来与冷战时期为背景，包含单人战役、僵尸模式与多人对战等玩法，是《使命召唤》系列的经典作品之一。",
      "本站收录的安装包为 Windows 安装程序（Setup），由 COD9.exe 与 COD9-1.bin、COD9-2.bin、COD9-3.bin、COD9-4.bin 共 5 个分卷文件组成，合计约 22.10 GB，版本标注 1.5，安装包时间 2026-12-22。安装包通过夸克网盘分享提供，点击「下载安装包」即可前往下载，下载后请将 5 个文件放在同一文件夹内，运行 COD9.exe 即可安装。",
    ],
    highlights: [
      "经典第一人称射击《使命召唤：黑色行动2》（COD9）Windows 安装程序",
      "安装包版本标注 1.5",
      "COD9.exe 与 4 个 .bin 分卷，共约 22.10 GB",
    ],
    tags: ["使命召唤", "COD9", "黑色行动2", "Black Ops II", "第一人称射击", "僵尸模式", "多人联机", "局域网", "单机"],
    version: "1.5",
    size: "22.10 GB",
    platform: "Windows",
    license: "商业软件（安装包）",
    updated: "2026-12-22",
    sourceLabel: "夸克网盘",
    downloadUrl: "https://pan.quark.cn/s/2e587f8f2636",
    cover: "/covers/cod-black-ops-2.png",
  },
  {
    id: "cod-black-ops-2-zombies",
    name: "使命召唤9：黑色行动2 僵尸模式",
    category: "games",
    game: "Call of Duty: Black Ops II Zombies",
    pitch: "经典第一人称射击《使命召唤：黑色行动2》僵尸模式（COD9）Windows 安装包，分卷共约 8.47 GB。",
    description: [
      "《使命召唤：黑色行动2》（Call of Duty: Black Ops II，常称 COD9）的僵尸模式（Zombies）是 Treyarch 打造的回合制生存玩法，玩家需要在源源不断的僵尸潮中生存并解开地图中的隐藏彩蛋，以独特的剧情与多张风格各异的地图闻名，是《使命召唤》系列最受玩家欢迎的玩法之一。",
      "本站收录的安装包为 Windows 安装程序（Setup），由 COD 9 Zombies.exe 与 COD 9 Zombies-1.bin、COD 9 Zombies-2.bin 共 3 个分卷文件组成，合计约 8.47 GB，版本标注 1.5，安装包时间 2026-12-22。安装包通过夸克网盘分享提供，点击「下载安装包」即可前往下载，下载后请将 3 个文件放在同一文件夹内，运行 COD 9 Zombies.exe 即可安装。",
    ],
    highlights: [
      "经典第一人称射击《使命召唤：黑色行动2》僵尸模式（COD9 Zombies）Windows 安装程序",
      "安装包版本标注 1.5",
      "COD 9 Zombies.exe 与 2 个 .bin 分卷，共约 8.47 GB",
    ],
    tags: ["使命召唤", "COD9", "僵尸模式", "黑色行动2", "Zombies", "第一人称射击", "局域网", "单机"],
    version: "1.5",
    size: "8.47 GB",
    platform: "Windows",
    license: "商业软件（安装包）",
    updated: "2026-12-22",
    sourceLabel: "夸克网盘",
    downloadUrl: "https://pan.quark.cn/s/09fd1762d6b6",
    cover: "/covers/cod-black-ops-2-zombies.png",
  },
  {
    id: "ghostrunner",
    name: "幽灵行者",
    category: "games",
    game: "Ghostrunner",
    pitch: "赛博朋克第一人称动作《幽灵行者》（Ghostrunner）Windows 安装包，分卷共约 18.74 GB。",
    description: [
      "《幽灵行者》（Ghostrunner）是 One More Level 开发、505 Games 发行的第一人称赛博朋克动作游戏，以在达摩天塔中飞檐走壁的跑酷与一击必杀的刀战为特色，包含快节奏战斗、平台跳跃与 Boss 战等玩法，是赛博朋克动作游戏的代表作品之一。",
      "本站收录的安装包为 Windows 安装程序（Setup），由 Ghostrunner.exe 与 Ghostrunner-1.bin、Ghostrunner-2.bin 共 3 个分卷文件组成，合计约 18.74 GB，版本标注 1.5，安装包时间 2026-12-30。安装包通过夸克网盘分享提供，点击「下载安装包」即可前往下载，下载后请将 3 个文件放在同一文件夹内，运行 Ghostrunner.exe 即可安装。",
    ],
    highlights: [
      "赛博朋克第一人称动作《幽灵行者》（Ghostrunner）Windows 安装程序",
      "安装包版本标注 1.5",
      "Ghostrunner.exe 与 2 个 .bin 分卷，共约 18.74 GB",
    ],
    tags: ["幽灵行者", "Ghostrunner", "赛博朋克", "第一人称", "动作", "跑酷", "动作游戏", "单机"],
    version: "1.5",
    size: "18.74 GB",
    platform: "Windows",
    license: "商业软件（安装包）",
    updated: "2026-12-30",
    sourceLabel: "夸克网盘",
    downloadUrl: "https://pan.quark.cn/s/5087ea218537",
    cover: "/covers/ghostrunner.png",
  },
  {
    id: "cod-wwii",
    name: "使命召唤14：二战",
    category: "games",
    game: "Call of Duty: WWII",
    pitch: "经典第一人称射击《使命召唤14：二战》（COD14）Windows 安装包，分卷共约 147.58 GB。",
    description: [
      "《使命召唤14：二战》（Call of Duty: WWII，常称 COD14）是 Sledgehammer Games 开发、Activision 发行的第一人称射击游戏，以第二次世界大战欧洲战场为背景，包含单人战役、多人对战与僵尸模式等玩法，是《使命召唤》系列回归二战题材的代表作品之一。",
      "本站收录的安装包为 Windows 安装程序（Setup），由 COD14.exe 与 COD14-1.bin、COD14-2.bin、COD14-3.bin、COD14-4.bin、COD14-5.bin 共 6 个分卷文件组成，合计约 147.58 GB，版本标注 1.5，安装包时间 2027-01-01。安装包通过夸克网盘分享提供，点击「下载安装包」即可前往下载，下载后请将 6 个文件放在同一文件夹内，运行 COD14.exe 即可安装。",
      "同时附带「高速解压程序」（高速解压程序.exe），可用于大文件并发解包：原生安装只能单线程顺序解压，大文件要很久；这个程序绕过安装引擎，直接并发解包，速度快很多，代价是不执行安装脚本（不写注册表、不建卸载项、不跑 [Code]），只是把文件摊出来。使用时运行高速解压程序.exe，将下载的主程序的.exe和bin文件+高速解压程序.exe放在同一文件夹内，运行高速解压程序.exe即可。",
    ],
    highlights: [
      "经典第一人称射击《使命召唤14：二战》（COD14）Windows 安装程序",
      "安装包版本标注 1.5",
      "COD14.exe 与 5 个 .bin 分卷，共约 147.58 GB",
    ],
    tags: ["使命召唤", "COD14", "二战", "World War II", "第一人称射击", "僵尸模式", "多人联机", "局域网", "单机"],
    version: "1.5",
    size: "147.58 GB",
    platform: "Windows",
    license: "商业软件（安装包）",
    updated: "2027-01-01",
    sourceLabel: "夸克网盘",
    downloadUrl: "https://pan.quark.cn/s/bfc220786ff4",
    cover: "/covers/cod-wwii.png",
  },
];

export const RESOURCE_MAP = new Map(RESOURCES.map((resource) => [resource.id, resource]));

const WEEK_MS = 7 * 24 * 60 * 60 * 1000;
// 2024-01-01 是周一；周序号按访问者本地日历周计算，每周一 00:00 轮换。
const FEATURED_EPOCH_DAY = Date.UTC(2024, 0, 1);

function weeklyRoll(week: number): number {
  let t = (Math.imul(week ^ 0x9e3779b9, 0x85ebca6b) + 0x6d2b79f5) | 0;
  t = Math.imul(t ^ (t >>> 15), t | 1);
  t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
}

export function weeklyFeaturedResource(
  date: Date = new Date(),
): Resource | undefined {
  const count = RESOURCES.length;
  if (count <= 1) return RESOURCES[0];
  const localDay = Date.UTC(date.getFullYear(), date.getMonth(), date.getDate());
  const week = Math.floor((localDay - FEATURED_EPOCH_DAY) / WEEK_MS);
  const start = Math.min(0, week);
  let pick = Math.floor(weeklyRoll(start) * count);
  for (let w = start + 1; w <= week; w += 1) {
    let next = Math.floor(weeklyRoll(w) * (count - 1));
    if (next >= pick) next += 1;
    pick = next;
  }
  return RESOURCES[pick];
}

export const FEATURED_RESOURCE: Resource | undefined = weeklyFeaturedResource();

export const CATEGORY_COUNTS = RESOURCES.reduce(
  (counts, resource) => {
    counts[resource.category] += 1;
    return counts;
  },
  { tools: 0, mods: 0, guides: 0, art: 0, audio: 0, games: 0 } as Record<CategoryId, number>,
);

export function formatUpdated(isoDate: string): string {
  return isoDate.replaceAll("-", ".");
}
