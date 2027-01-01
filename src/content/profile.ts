export const profile = { name: 'Luo Zhe', role: '软件工程师' } as const;
export const publicProfiles = {
  githubProfile: 'https://github.com/luozhe73',
  x: 'https://x.com/rneg2XsMsl23074',
  github: 'https://github.com/luozhe73/luozhe-studio',
} as const;

export function getWorkYears(today = new Date()) {
  const { year, month } = biography.first.started;
  const months = (today.getFullYear() - year) * 12 + today.getMonth() + 1 - month;
  return Math.max(0, Math.floor(months / 12));
}

export const biography = {
  hometown: '贵州铜仁',
  school: { years: '2013–2017', name: '哈尔滨工业大学（威海）', role: '求学并毕业' },
  first: {
    started: { year: 2017, month: 7 },
    years: '2017–2020',
    name: '开发工程师',
    role: '开发工程师',
  },
  second: { years: '2020–至今', name: '房地产独角兽公司', role: '高级开发工程师' },
} as const;

export const careerEditions = [
  {
    id: 'first',
    volume: '01',
    title: 'ENGINEERING',
    ink: '#153645',
    accent: '#8cb7c2',
    jacket: '#234d69',
    years: [biography.first.years, biography.first.years],
    name: ['Software engineer', biography.first.name],
    role: ['Developer', biography.first.role],
  },
  {
    id: 'second',
    volume: '02',
    title: 'REAL ESTATE',
    ink: '#382b45',
    accent: '#b6a1c5',
    jacket: '#2d4167',
    years: ['2020–Present', biography.second.years],
    name: ['Real estate unicorn company', biography.second.name],
    role: ['Senior Developer', biography.second.role],
  },
] as const;
