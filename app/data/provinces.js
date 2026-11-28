// The 38 provinces, one line each. BPS figures through Wikipedia's list articles (CC BY-SA), retrieved
// 2026-11-29; every measure is the newest the source publishes, so the years differ by column:
//   pop    residents, mid 2025 (thousands)        dens  residents per km2, mid 2025
//   area   land area, km2                          grdp  GRDP per person, 2025 (thousand rupiah, current prices)
//   hdi    Human Development Index, 2026 (BPS)     life  life expectancy, 2026 (years)
//   school mean years of schooling, 2026           spend spending per person a year, 2026 (thousand rupiah)
//   pov    share below $2.15 a day, 2017 PPP (World Bank, 2022); null where no estimate exists
//   gini   Gini coefficient of consumption, 2022; null as above
// The World Bank estimate is published jointly for North and East Kalimantan and predates the four
// provinces created in 2022, so those four have no figure.

export const provinces = [
  { name: "Aceh", group: "Sumatra", pop: 5626, area: 56835, dens: 99, grdp: 45770, hdi: 0.7687, life: 73.63, school: 10.26, spend: 11414, pov: 0.8, gini: 0.307 },
  { name: "Bali", group: "Bali and Nusa Tenggara", pop: 4461, area: 5582.83, dens: 798, grdp: 72658, hdi: 0.8003, life: 75.68, school: 9.95, spend: 15853, pov: 0.6, gini: 0.359 },
  { name: "Bangka Belitung Islands", group: "Sumatra", pop: 1550, area: 16690.2, dens: 93, grdp: 75323, hdi: 0.76, life: 74.71, school: 8.82, spend: 14272, pov: 0.0, gini: 0.232 },
  { name: "Banten", group: "Java", pop: 12537, area: 9355.88, dens: 1341, grdp: 74673, hdi: 0.7795, life: 75.58, school: 9.67, spend: 14107, pov: 0.6, gini: 0.359 },
  { name: "Bengkulu", group: "Sumatra", pop: 2138, area: 20122.2, dens: 106, grdp: 52305, hdi: 0.7641, life: 73.78, school: 9.39, spend: 12732, pov: 0.6, gini: 0.31 },
  { name: "Central Java", group: "Java", pop: 38233, area: 34347.4, dens: 1113, grdp: 50824, hdi: 0.7531, life: 75.5, school: 8.16, spend: 13281, pov: 4.2, gini: 0.371 },
  { name: "Central Kalimantan", group: "Kalimantan", pop: 2845, area: 153430, dens: 19, grdp: 84730, hdi: 0.7545, life: 74.2, school: 9.13, spend: 12949, pov: 0.7, gini: 0.317 },
  { name: "Central Papua", group: "Papua", pop: 1492, area: 61079.6, dens: 24, grdp: 107566, hdi: 0.6095, life: 68.56, school: 6.14, spend: 8209, pov: null, gini: null },
  { name: "Central Sulawesi", group: "Sulawesi", pop: 3156, area: 61497, dens: 51, grdp: 131643, hdi: 0.7369, life: 71.29, school: 9.39, spend: 11390, pov: 2.0, gini: 0.303 },
  { name: "East Java", group: "Java", pop: 42089, area: 48055.9, dens: 876, grdp: 80856, hdi: 0.7684, life: 75.57, school: 8.43, spend: 14304, pov: 2.8, gini: 0.367 },
  { name: "East Kalimantan", group: "Kalimantan", pop: 4267, area: 126952, dens: 34, grdp: 208331, hdi: 0.8009, life: 75.51, school: 10.31, spend: 14720, pov: 0.0, gini: 0.316 },
  { name: "East Nusa Tenggara", group: "Bali and Nusa Tenggara", pop: 5742, area: 46378.1, dens: 124, grdp: 25837, hdi: 0.7054, life: 72.41, school: 8.35, spend: 9038, pov: 7.3, gini: 0.327 },
  { name: "Gorontalo", group: "Sulawesi", pop: 1242, area: 12025, dens: 103, grdp: 47477, hdi: 0.7347, life: 71.28, school: 8.51, spend: 12527, pov: 9.3, gini: 0.413 },
  { name: "Highland Papua", group: "Papua", pop: 1484, area: 52508.7, dens: 29, grdp: 19111, hdi: 0.5525, life: 67.72, school: 4.31, spend: 6002, pov: null, gini: null },
  { name: "Jakarta", group: "Java", pop: 10678, area: 661.53, dens: 16155, grdp: 367687, hdi: 0.8588, life: 76.44, school: 11.76, spend: 21431, pov: 0.0, gini: 0.423 },
  { name: "Jambi", group: "Sumatra", pop: 3768, area: 49023, dens: 77, grdp: 92786, hdi: 0.7587, life: 74.62, school: 9.18, spend: 12432, pov: 0.5, gini: 0.317 },
  { name: "Lampung", group: "Sumatra", pop: 9522, area: 33570.8, dens: 284, grdp: 55009, hdi: 0.7474, life: 74.93, school: 8.7, spend: 12327, pov: 1.4, gini: 0.31 },
  { name: "Maluku", group: "Maluku", pop: 1970, area: 46133.8, dens: 43, grdp: 33652, hdi: 0.7491, life: 71.26, school: 10.6, spend: 10465, pov: 0.9, gini: 0.293 },
  { name: "North Kalimantan", group: "Kalimantan", pop: 749, area: 69900.9, dens: 11, grdp: 208210, hdi: 0.7481, life: 73.79, school: 9.53, spend: 10917, pov: 0.0, gini: 0.316 },
  { name: "North Maluku", group: "Maluku", pop: 1373, area: 31466, dens: 42, grdp: 97262, hdi: 0.7321, life: 71.71, school: 9.68, spend: 9942, pov: 0.5, gini: 0.273 },
  { name: "North Sulawesi", group: "Sulawesi", pop: 2721, area: 14488.4, dens: 188, grdp: 75235, hdi: 0.7699, life: 74.66, school: 10.0, spend: 12959, pov: 3.4, gini: 0.362 },
  { name: "North Sumatra", group: "Sumatra", pop: 15785, area: 72437.8, dens: 218, grdp: 78310, hdi: 0.7705, life: 74.4, school: 10.13, spend: 12381, pov: 0.7, gini: 0.308 },
  { name: "Papua", group: "Papua", pop: 1073, area: 81383.3, dens: 13, grdp: 84305, hdi: 0.7527, life: 70.93, school: 10.27, spend: 11565, pov: 3.8, gini: 0.403 },
  { name: "Riau", group: "Sumatra", pop: 6811, area: 89900.8, dens: 76, grdp: 176385, hdi: 0.7681, life: 74.97, school: 9.56, spend: 12814, pov: 0.1, gini: 0.339 },
  { name: "Riau Islands", group: "Sumatra", pop: 2213, area: 8170.38, dens: 268, grdp: 172459, hdi: 0.8112, life: 75.69, school: 10.84, spend: 16372, pov: 0.1, gini: 0.322 },
  { name: "South Kalimantan", group: "Kalimantan", pop: 4323, area: 37125.4, dens: 116, grdp: 70577, hdi: 0.7679, life: 74.72, school: 8.91, spend: 13992, pov: 0.1, gini: 0.312 },
  { name: "South Papua", group: "Papua", pop: 549, area: 117859, dens: 5, grdp: 64928, hdi: 0.7011, life: 68.93, school: 8.65, spend: 10194, pov: null, gini: null },
  { name: "South Sulawesi", group: "Sulawesi", pop: 9563, area: 45324, dens: 211, grdp: 78748, hdi: 0.7666, life: 74.37, school: 9.19, spend: 13288, pov: 5.8, gini: 0.372 },
  { name: "South Sumatra", group: "Sumatra", pop: 8928, area: 86771.9, dens: 103, grdp: 80663, hdi: 0.7528, life: 74.77, school: 8.92, spend: 12935, pov: 2.3, gini: 0.335 },
  { name: "Southeast Sulawesi", group: "Sulawesi", pop: 2836, area: 36139.3, dens: 78, grdp: 72031, hdi: 0.7519, life: 72.23, school: 9.91, spend: 11433, pov: 7.0, gini: 0.382 },
  { name: "Southwest Papua", group: "Papua", pop: 636, area: 39103.1, dens: 16, grdp: 61624, hdi: 0.7128, life: 70.48, school: 9.03, spend: 9282, pov: null, gini: null },
  { name: "West Java", group: "Java", pop: 50759, area: 37053.3, dens: 1370, grdp: 59865, hdi: 0.7662, life: 75.8, school: 9.25, spend: 13002, pov: 3.0, gini: 0.414 },
  { name: "West Kalimantan", group: "Kalimantan", pop: 5766, area: 147018, dens: 39, grdp: 56984, hdi: 0.7295, life: 74.5, school: 8.16, spend: 11089, pov: 0.7, gini: 0.308 },
  { name: "West Nusa Tenggara", group: "Bali and Nusa Tenggara", pop: 5731, area: 19632, dens: 291, grdp: 33667, hdi: 0.7473, life: 72.81, school: 8.51, spend: 12268, pov: 4.9, gini: 0.37 },
  { name: "West Papua", group: "Papua", pop: 587, area: 60308.6, dens: 10, grdp: 139213, hdi: 0.693, life: 68.94, school: 8.38, spend: 9436, pov: 1.8, gini: 0.368 },
  { name: "West Sulawesi", group: "Sulawesi", pop: 1525, area: 16590.7, dens: 92, grdp: 46654, hdi: 0.7196, life: 71.68, school: 8.61, spend: 10766, pov: 7.7, gini: 0.359 },
  { name: "West Sumatra", group: "Sumatra", pop: 5914, area: 42107.7, dens: 140, grdp: 59549, hdi: 0.7797, life: 74.93, school: 10.03, spend: 12364, pov: 0.1, gini: 0.295 },
  { name: "Yogyakarta", group: "Java", pop: 3781, area: 3170.36, dens: 1193, grdp: 55039, hdi: 0.8343, life: 75.83, school: 10.46, spend: 16437, pov: 2.1, gini: 0.435 },
];
