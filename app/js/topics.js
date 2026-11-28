// What the site holds, in one place: the nine chapters and the series each one carries.
// The explorer builds its picker from this list, and the sources page points back to it,
// so a new series is added once and shows up everywhere it belongs.

export const chapters = [
  { key: 'overview', page: 'index.html', title: 'Overview', blurb: 'Eight headline figures and the four charts that explain them.' },
  { key: 'population', page: 'population.html', title: 'Population', blurb: 'Growth, urbanisation, age structure and the vital rates.' },
  { key: 'economy', page: 'economy.html', title: 'Economy', blurb: 'Output, prices, the three sectors, trade, investment and poverty.' },
  { key: 'work', page: 'work.html', title: 'Work', blurb: 'Participation, unemployment and where the jobs are.' },
  { key: 'society', page: 'society.html', title: 'Society', blurb: 'Health, schooling, connectivity, energy and the environment.' },
  { key: 'provinces', page: 'provinces.html', title: 'Provinces', blurb: 'The 38 provinces: people, product, development and poverty, ranked and compared.' },
  { key: 'compare', page: 'compare.html', title: 'Compare', blurb: 'Indonesia against five ASEAN neighbours, 1980 to 2025.' },
  { key: 'explorer', page: 'explorer.html', title: 'Explore', blurb: 'Pick any series, a period and a chart, and read the numbers.' },
  { key: 'sources', page: 'sources.html', title: 'Sources', blurb: 'Definitions, coverage, rounding and the terms the data come under.' },
];

/**
 * Every series the explorer offers. `file` and `key` name the exported series in app/data/,
 * `code` is the World Bank indicator code that the sources page also prints.
 */
export const indicators = [
  { group: 'population', file: 'population', key: 'total', label: 'Population, total', code: 'SP.POP.TOTL', unit: 'million people', digits: 1, suffix: 'm', def: "Residents at mid-year, from the bank's population estimates." },
  { group: 'population', file: 'population', key: 'growth', label: 'Population growth', code: 'SP.POP.GROW', unit: '% a year', digits: 1, suffix: '%', def: "The yearly change in population, as an exponential rate." },
  { group: 'population', file: 'population', key: 'urban', label: 'Urban population share', code: 'SP.URB.TOTL.IN.ZS', unit: '% of population', digits: 1, suffix: '%', def: "Share of people living where the country counts a place as urban." },
  { group: 'population', file: 'population', key: 'young', label: 'Population aged 0–14', code: 'SP.POP.0014.TO.ZS', unit: '% of population', digits: 1, suffix: '%', def: "Share of the population under 15." },
  { group: 'population', file: 'population', key: 'working', label: 'Population aged 15–64', code: 'SP.POP.1564.TO.ZS', unit: '% of population', digits: 1, suffix: '%', def: "Share of the population aged 15 to 64." },
  { group: 'population', file: 'population', key: 'older', label: 'Population aged 65 and over', code: 'SP.POP.65UP.TO.ZS', unit: '% of population', digits: 1, suffix: '%', def: "Share of the population aged 65 and over." },
  { group: 'population', file: 'population', key: 'fertility', label: 'Fertility rate', code: 'SP.DYN.TFRT.IN', unit: 'births per woman', digits: 2, def: "Births a woman would have over her life at current age-specific rates." },
  { group: 'population', file: 'population', key: 'life', label: 'Life expectancy at birth', code: 'SP.DYN.LE00.IN', unit: 'years', digits: 1, def: "Years a newborn would live if today's death rates held." },
  { group: 'population', file: 'population', key: 'births', label: 'Birth rate', code: 'SP.DYN.CBRT.IN', unit: 'births per 1,000 people', digits: 1, def: "Live births in a year per 1,000 people." },
  { group: 'population', file: 'population', key: 'deaths', label: 'Death rate', code: 'SP.DYN.CDRT.IN', unit: 'deaths per 1,000 people', digits: 1, def: "Deaths in a year per 1,000 people." },

  { group: 'economy', file: 'economy', key: 'gdp', label: 'GDP, current prices', code: 'NY.GDP.MKTP.CD', unit: 'billion US dollars', digits: 1, suffix: 'bn', def: "Output of the economy in current US dollars, not adjusted for price change." },
  { group: 'economy', file: 'economy', key: 'gdppc', label: 'GDP per person', code: 'NY.GDP.PCAP.CD', unit: 'US dollars', digits: 0, prefix: '$', def: "Gross domestic product divided by the population, current dollars." },
  { group: 'economy', file: 'economy', key: 'gdppcppp', label: 'GDP per person, PPP', code: 'NY.GDP.PCAP.PP.CD', unit: 'international dollars', digits: 0, prefix: '$', def: "Product per person in international dollars, adjusted for price differences." },
  { group: 'economy', file: 'economy', key: 'growth', label: 'GDP growth', code: 'NY.GDP.MKTP.KD.ZG', unit: '% a year, constant prices', digits: 1, suffix: '%', zero: true, def: "The yearly change in real output, in constant prices." },
  { group: 'economy', file: 'economy', key: 'inflation', label: 'Consumer price inflation', code: 'FP.CPI.TOTL.ZG', unit: '% a year', digits: 1, suffix: '%', zero: true, def: "The yearly change in the consumer price index, all items." },
  { group: 'economy', file: 'economy', key: 'agriculture', label: 'Agriculture, share of GDP', code: 'NV.AGR.TOTL.ZS', unit: '% of GDP', digits: 1, suffix: '%', def: "Farms, forestry and fishing as a share of GDP, value added." },
  { group: 'economy', file: 'economy', key: 'industry', label: 'Industry, share of GDP', code: 'NV.IND.TOTL.ZS', unit: '% of GDP', digits: 1, suffix: '%', def: "Mining, manufacturing, utilities and construction as a share of GDP." },
  { group: 'economy', file: 'economy', key: 'services', label: 'Services, share of GDP', code: 'NV.SRV.TOTL.ZS', unit: '% of GDP', digits: 1, suffix: '%', def: "Trade, transport, finance and the other services as a share of GDP." },
  { group: 'economy', file: 'economy', key: 'exports', label: 'Exports of goods and services', code: 'NE.EXP.GNFS.ZS', unit: '% of GDP', digits: 1, suffix: '%', def: "Goods and services sold abroad, as a share of GDP." },
  { group: 'economy', file: 'economy', key: 'imports', label: 'Imports of goods and services', code: 'NE.IMP.GNFS.ZS', unit: '% of GDP', digits: 1, suffix: '%', def: "Goods and services bought from abroad, as a share of GDP." },
  { group: 'economy', file: 'economy', key: 'investment', label: 'Foreign direct investment, net inflows', code: 'BX.KLT.DINV.WD.GD.ZS', unit: '% of GDP', digits: 1, suffix: '%', zero: true, def: "Foreign direct investment arriving, net of withdrawals, as a share of GDP." },
  { group: 'economy', file: 'economy', key: 'poverty', label: 'Poverty at $2.15 a day', code: 'SI.POV.DDAY', unit: '% of population', digits: 1, suffix: '%', def: "Share of people below the international $2.15-a-day line, 2017 prices." },

  { group: 'work', file: 'work', key: 'unemp', label: 'Unemployment rate', code: 'SL.UEM.TOTL.ZS', unit: '% of labour force', digits: 1, suffix: '%', def: "Share of the labour force without work and looking for it, modelled by the ILO." },
  { group: 'work', file: 'work', key: 'youth', label: 'Youth unemployment', code: 'SL.UEM.1524.ZS', unit: '% of labour force aged 15–24', digits: 1, suffix: '%', def: "Unemployment among people aged 15 to 24." },
  { group: 'work', file: 'work', key: 'female', label: 'Female unemployment', code: 'SL.UEM.TOTL.FE.ZS', unit: '% of female labour force', digits: 1, suffix: '%', def: "Unemployment among women in the labour force." },
  { group: 'work', file: 'work', key: 'participation', label: 'Labour force participation', code: 'SL.TLF.CACT.ZS', unit: '% of population aged 15+', digits: 1, suffix: '%', def: "Share of people aged 15 and over in the labour force." },
  { group: 'work', file: 'work', key: 'agriculture', label: 'Employment in agriculture', code: 'SL.AGR.EMPL.ZS', unit: '% of employment', digits: 1, suffix: '%', def: "Share of jobs in farms, forestry and fishing." },
  { group: 'work', file: 'work', key: 'industry', label: 'Employment in industry', code: 'SL.IND.EMPL.ZS', unit: '% of employment', digits: 1, suffix: '%', def: "Share of jobs in mining, manufacturing, utilities and construction." },
  { group: 'work', file: 'work', key: 'services', label: 'Employment in services', code: 'SL.SRV.EMPL.ZS', unit: '% of employment', digits: 1, suffix: '%', def: "Share of jobs in trade, transport, finance and other services." },

  { group: 'society', file: 'society', key: 'infant', label: 'Infant mortality', code: 'SP.DYN.IMRT.IN', unit: 'deaths per 1,000 live births', digits: 1, def: "Deaths before the first birthday per 1,000 live births." },
  { group: 'society', file: 'society', key: 'under5', label: 'Under-5 mortality', code: 'SH.DYN.MORT', unit: 'deaths per 1,000 live births', digits: 1, def: "Deaths before the fifth birthday per 1,000 live births." },
  { group: 'society', file: 'society', key: 'maternal', label: 'Maternal mortality ratio', code: 'SH.STA.MMRT', unit: 'deaths per 100,000 live births', digits: 0, def: "Deaths of mothers in pregnancy and childbirth per 100,000 live births." },
  { group: 'society', file: 'society', key: 'health', label: 'Health spending', code: 'SH.XPD.CHEX.GD.ZS', unit: '% of GDP', digits: 1, suffix: '%', def: "Health spending from all sources as a share of GDP." },
  { group: 'society', file: 'society', key: 'doctors', label: 'Physicians', code: 'SH.MED.PHYS.ZS', unit: 'per 1,000 people', digits: 2, def: "Physicians per 1,000 people." },
  { group: 'society', file: 'society', key: 'literacy', label: 'Adult literacy', code: 'SE.ADT.LITR.ZS', unit: '% of people aged 15+', digits: 1, suffix: '%', def: "Share of people aged 15 and over who can read and write." },
  { group: 'society', file: 'society', key: 'spending', label: 'Government spending on education', code: 'SE.XPD.TOTL.GD.ZS', unit: '% of GDP', digits: 2, suffix: '%', def: "Government spending on education as a share of GDP." },
  { group: 'society', file: 'society', key: 'primary', label: 'Primary completion rate', code: 'SE.PRM.CMPT.ZS', unit: '% of the age group', digits: 1, suffix: '%', def: "Share of children who finish the last year of primary school." },
  { group: 'society', file: 'society', key: 'secondary', label: 'Secondary school enrolment', code: 'SE.SEC.ENRR', unit: '% gross', digits: 1, suffix: '%', def: "Pupils in secondary school as a share of the age group, gross." },
  { group: 'society', file: 'society', key: 'tertiary', label: 'Tertiary school enrolment', code: 'SE.TER.ENRR', unit: '% gross', digits: 1, suffix: '%', def: "Students in tertiary education as a share of the age group, gross." },
  { group: 'society', file: 'society', key: 'internet', label: 'Internet users', code: 'IT.NET.USER.ZS', unit: '% of population', digits: 1, suffix: '%', def: "Share of people who used the internet in the last three months." },
  { group: 'society', file: 'society', key: 'power', label: 'Access to electricity', code: 'EG.ELC.ACCS.ZS', unit: '% of population', digits: 1, suffix: '%', def: "Share of people whose home has an electricity connection." },
  { group: 'society', file: 'society', key: 'co2', label: 'Carbon dioxide emissions', code: 'EN.GHG.CO2.PC.CE.AR5', unit: 'tonnes per person', digits: 2, def: "Carbon dioxide emitted per person, in tonnes a year." },
  { group: 'society', file: 'society', key: 'forest', label: 'Forest area', code: 'AG.LND.FRST.ZS', unit: '% of land area', digits: 1, suffix: '%', def: "Forest as a share of land area." },
];

export const groupTitles = { population: 'Population', economy: 'Economy', work: 'Work', society: 'Society' };
