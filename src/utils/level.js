// utils/level.js — level dihitung dari total donasi yang diterima (user.totalDonations)
export const MAX_LEVEL = 50;
// [level, total donasi minimal]. Level di antaranya dibagi rata.
const POINTS = [
  [1, 0],
  [2, 5000],
  [10, 100000],
  [18, 500000],
  [26, 1000000],
  [34, 2500000],
  [42, 5000000],
  [50, 10000000],
];

// Nama berganti tiap 10 level
const TIERS = [
  { name: 'Perintis', color: '#94a3b8' }, // 1-10
  { name: 'Penggiat', color: '#4ade80' }, // 11-20
  { name: 'Bintang',  color: '#38bdf8' }, // 21-30
  { name: 'Juara',    color: '#c084fc' }, // 31-40
  { name: 'Legenda',  color: '#facc15' }, // 41-50
];

// Total donasi minimal untuk mencapai suatu level
export const minTotalForLevel = (level) => {
  const i = POINTS.findIndex(([l]) => l >= level);
  const [toLevel, toTotal] = POINTS[i];
  if (toLevel === level) return toTotal;
  const [fromLevel, fromTotal] = POINTS[i - 1];
  return Math.round(fromTotal + ((toTotal - fromTotal) * (level - fromLevel)) / (toLevel - fromLevel));
};

export function getLevelInfo(totalDonations) {
  const total = Math.max(0, Number(totalDonations) || 0);
  let level = 1;
  while (level < MAX_LEVEL && total >= minTotalForLevel(level + 1)) level++;
  const isMax = level === MAX_LEVEL;
  const current = minTotalForLevel(level);
  const next = isMax ? current : minTotalForLevel(level + 1);

  return {
    level,
    isMax,
    ...TIERS[Math.floor((level - 1) / 10)],
    progress: isMax ? 100 : ((total - current) / (next - current)) * 100,
    remaining: isMax ? 0 : next - total,
  };
}