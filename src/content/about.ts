import { biography, publicProfiles } from './profile.ts';

export const siteOrigin = 'https://luozhe73.cv';
export const shareImage = '/media/graphics/felix-studio-preview.jpg';

export type AboutTimelineEra = {
  startYear: number;
  endYear: number | null;
  years: string;
  name: string;
  role: string;
  active?: boolean;
};

export type AboutFlagshipLink = {
  num: string;
  title: string;
  description: string;
  mobileDescription: string;
  domain: string;
  href: string;
  accent: 'ice' | 'amber';
};

export type AboutIndexLink = {
  num: string;
  title: string;
  note: string;
  domain: string;
  href: string;
};

export type AboutCopy = {
  path: string;
  title: string;
  description: string;
  heading: string;
  subtitle: string;
  bio: string;
  careerLabel: string;
  timelineStartYear: number;
  timeline: readonly AboutTimelineEra[];
  linksEyebrow: string;
  linksTitleLine1: string;
  linksTitleLine2: string;
  linksNote: string;
  flagshipLinks: readonly AboutFlagshipLink[];
  additionalLinks: readonly AboutIndexLink[];
  studioPrefix: string;
  studioName: string;
  studioDescription: string;
  explore: string;
  motto: string;
  footerLinks: readonly { label: string; href: string }[];
  imageAlt: string;
};

export const aboutPage: AboutCopy = {
  path: '/about',
  title: 'Luo Zhe | Full-Stack Engineer Building with AI',
  description:
    'Luo Zhe is a senior software engineer with years of experience, building apps with AI in personal projects.',
  heading: 'Luo Zhe',
  subtitle: 'Full-stack engineer building with AI',
  bio: 'I’m a senior software engineer with years of experience. In my own projects, I build apps with AI.',
  careerLabel: 'Career timeline',
  timelineStartYear: 2013,
  timeline: [
    {
      startYear: 2013,
      endYear: 2017,
      years: biography.school.years.replace('–', ' — '),
      name: 'Harbin Institute of Technology (Weihai)',
      role: '',
    },
    {
      startYear: 2017,
      endYear: 2020,
      years: biography.first.years.replace('–', ' — '),
      name: 'Developer',
      role: '',
    },
    {
      startYear: 2020,
      endYear: null,
      years: '2020 — Now',
      name: 'Real estate unicorn company',
      role: 'Senior Developer',
      active: true,
    },
  ] satisfies readonly AboutTimelineEra[],
  linksEyebrow: 'Elsewhere',
  linksTitleLine1: 'Selected',
  linksTitleLine2: 'links.',
  linksNote: 'Public profiles, open-source code, and places I share my work.',
  flagshipLinks: [
    {
      num: '01',
      title: 'X',
      description: 'Building in public — sharing apps, videos, and games made with AI.',
      mobileDescription: 'Building in public — apps, videos, and games with AI.',
      domain: 'x.com/rneg2XsMsl23074',
      href: publicProfiles.x,
      accent: 'ice',
    },
    {
      num: '02',
      title: 'GitHub',
      description: 'Public repositories, AI projects, and WebGL experiments.',
      mobileDescription: 'Public repositories, AI projects, and experiments.',
      domain: 'github.com/luozhe73',
      href: publicProfiles.githubProfile,
      accent: 'amber',
    },
  ] satisfies readonly AboutFlagshipLink[],
  additionalLinks: [
    {
      num: '03',
      title: 'Luozhe Studio',
      note: 'Open-source 3D studio in React & Three.js',
      domain: 'github.com/luozhe73/luozhe-studio',
      href: publicProfiles.github,
    },
  ] satisfies readonly AboutIndexLink[],
  studioPrefix: 'Step inside',
  studioName: 'Luozhe Studio',
  studioDescription:
    'An interactive 3D studio built with React and Three.js — look around, change the skyline and weather, listen to music, and play Orbital Patrol.',
  explore: 'Explore studio',
  motto: 'Sleep Is All You Need',
  footerLinks: [
    { label: 'GitHub', href: publicProfiles.githubProfile },
    { label: 'X', href: publicProfiles.x },
  ],
  imageAlt: 'The interactive 3D workspace in Luozhe Studio',
} as const;

export const aboutPageZh: AboutCopy = {
  path: '/about',
  title: 'Luo Zhe | 用 AI 做产品的全栈工程师',
  description: 'Luo Zhe，从业多年的高级软件工程师，在个人项目里用 AI 做应用。',
  heading: 'Luo Zhe',
  subtitle: '用 AI 做产品的全栈工程师',
  bio: '从业多年的高级软件工程师。在个人项目里，我用 AI 做应用。',
  careerLabel: '经历',
  timelineStartYear: 2013,
  timeline: [
    {
      startYear: 2013,
      endYear: 2017,
      years: biography.school.years,
      name: biography.school.name,
      role: '',
    },
    {
      startYear: 2017,
      endYear: 2020,
      years: biography.first.years,
      name: biography.first.name,
      role: '',
    },
    {
      startYear: 2020,
      endYear: null,
      years: biography.second.years,
      name: biography.second.name,
      role: biography.second.role,
      active: true,
    },
  ],
  linksEyebrow: '更多链接',
  linksTitleLine1: '精选',
  linksTitleLine2: '链接',
  linksNote: '公开主页、开源代码，以及我分享作品的地方。',
  flagshipLinks: [
    {
      num: '01',
      title: 'X',
      description: '公开构建——分享用 AI 做的应用、视频和游戏。',
      mobileDescription: '公开构建——用 AI 做的应用。',
      domain: 'x.com/rneg2XsMsl23074',
      href: publicProfiles.x,
      accent: 'ice',
    },
    {
      num: '02',
      title: 'GitHub',
      description: '公开仓库、AI 项目与 WebGL 实验。',
      mobileDescription: '公开仓库与实验项目。',
      domain: 'github.com/luozhe73',
      href: publicProfiles.githubProfile,
      accent: 'amber',
    },
  ],
  additionalLinks: [
    {
      num: '03',
      title: 'Luozhe Studio',
      note: '基于 React 与 Three.js 的开源 3D 工作室',
      domain: 'github.com/luozhe73/luozhe-studio',
      href: publicProfiles.github,
    },
  ],
  studioPrefix: '走进',
  studioName: 'Luozhe Studio',
  studioDescription:
    '一个用 React 与 Three.js 构建的交互式 3D 工作室——四处看看，切换天际线与天气，听音乐，或者玩 Orbital Patrol。',
  explore: '进入工作室',
  motto: 'Sleep Is All You Need',
  footerLinks: [
    { label: 'GitHub', href: publicProfiles.githubProfile },
    { label: 'X', href: publicProfiles.x },
  ],
  imageAlt: 'Luozhe Studio 交互式 3D 工作空间',
};

export function formatWorkYears(years: number) {
  return `${years} ${years === 1 ? 'year' : 'years'}`;
}
