export type HistoricalEraId =
  | 'austronesian'
  | 'dutch-spanish'
  | 'ming-zheng'
  | 'qing-early'
  | 'qing-province'
  | 'japanese-era';

export type TimelineEraId = HistoricalEraId | 'modern';

export interface TimelineEraMeta {
  id: TimelineEraId;
  label: string;
  shortLabel: string;
  years: string;
  systemHint: string;
  systemTitle?: string;
  subtitle?: string;
}

export const TIMELINE_ITEMS: TimelineEraMeta[] = [
  {
    id: 'austronesian',
    label: '南島源流・原住民族傳統領域',
    shortLabel: '南島源流',
    years: '史前–1624',
    systemHint: '平埔與高山南島文化圈',
    systemTitle: '平埔諸族・高山族群・達悟海洋文化圈',
    subtitle:
      '臺灣作為南島語族向太平洋與印度洋擴散的核心原鄉，早於歐洲航船抵臺前已發展出多元部落聯盟與山海風土',
  },
  {
    id: 'dutch-spanish',
    label: '荷西大航海時期',
    shortLabel: '荷西時期',
    years: '1624–1662',
    systemHint: '貿易據點與地方會議',
    systemTitle: '大員商館・南北城堡與地方會議區',
    subtitle: '西方航海測繪首度將台灣描繪為單一完整島嶼，大員港成為東亞轉口貿易心臟',
  },
  {
    id: 'ming-zheng',
    label: '明鄭東寧時期',
    shortLabel: '明鄭時期',
    years: '1661–1683',
    systemHint: '一府二縣／二州',
    systemTitle: '承天府・天興萬年二縣（後升二州）',
    subtitle: '漢人政權首度在台設立完整郡縣體制，屯田拓墾奠定南北農業基礎',
  },
  {
    id: 'qing-early',
    label: '清領初期（康熙—同治）',
    shortLabel: '清領初期',
    years: '1684–1884',
    systemHint: '康熙一府三縣與番界',
    systemTitle: '臺灣府・一府三縣 → 一府四縣三廳',
    subtitle: '從「一府三縣」到土牛紅線番界，兩百年漢人移民開墾塑造出全臺城鎮雛形',
  },
  {
    id: 'qing-province',
    label: '清末光緒建省時期',
    shortLabel: '清末建省',
    years: '1885–1895',
    systemHint: '三府一直隸州',
    systemTitle: '福建臺灣省・三府一直隸州',
    subtitle: '劉銘傳推動台灣獨立建省，設「三府一直隸州」並修築全臺首條鐵路',
  },
  {
    id: 'japanese-era',
    label: '日治五州三廳時期',
    shortLabel: '日治時期',
    years: '1895–1945',
    systemHint: '五州三廳',
    systemTitle: '五州三廳（臺北・新竹・臺中・臺南・高雄州＋臺東・花蓮港・澎湖廳）',
    subtitle:
      '臺灣史上首次以精密三角測量繪製《臺灣堡圖》，1920–1945 年「五州三廳」架構奠定現代縣市骨幹',
  },
  {
    id: 'modern',
    label: '現代臺灣',
    shortLabel: '現代臺灣',
    years: '1945–至今',
    systemHint: '六都十六縣市',
  },
];

export const TIMELINE_META_MAP: Record<TimelineEraId, TimelineEraMeta> = Object.fromEntries(
  TIMELINE_ITEMS.map((item) => [item.id, item])
) as Record<TimelineEraId, TimelineEraMeta>;

export interface CountyHistoricalLineageItem {
  eraId: HistoricalEraId;
  eraShortLabel: string;
  years: string;
  regionId: string;
  regionName: string;
  stampText: string;
}

const REGION_ENTRIES: Record<string, CountyHistoricalLineageItem> = {
  'austro-north-plains': {
    eraId: 'austronesian',
    eraShortLabel: '南島源流',
    years: '史前–1624',
    regionId: 'austro-north-plains',
    regionName: '北臺與蘭陽平原・凱達格蘭・巴賽・噶瑪蘭文化圈',
    stampText: '北原',
  },
  'austro-north-highlands': {
    eraId: 'austronesian',
    eraShortLabel: '南島源流',
    years: '史前–1624',
    regionId: 'austro-north-highlands',
    regionName: '雪山與北段山脈・泰雅・賽夏・賽德克・太魯閣領域',
    stampText: '雪山',
  },
  'austro-central-plains': {
    eraId: 'austronesian',
    eraShortLabel: '南島源流',
    years: '史前–1624',
    regionId: 'austro-central-plains',
    regionName: '中部平原與盆地・大肚王國（拍瀑拉・巴布薩・巴宰・道卡斯）',
    stampText: '大肚',
  },
  'austro-central-highlands': {
    eraId: 'austronesian',
    eraShortLabel: '南島源流',
    years: '史前–1624',
    regionId: 'austro-central-highlands',
    regionName: '玉山與阿里山脈・布農・鄒・邵・卡那卡那富・拉阿魯哇領域',
    stampText: '玉山',
  },
  'austro-south-plains': {
    eraId: 'austronesian',
    eraShortLabel: '南島源流',
    years: '史前–1624',
    regionId: 'austro-south-plains',
    regionName: '嘉南高屏平原・西拉雅・大武壠・馬卡道平埔文化圈',
    stampText: '西拉',
  },
  'austro-south-paiwan-rukai': {
    eraId: 'austronesian',
    eraShortLabel: '南島源流',
    years: '史前–1624',
    regionId: 'austro-south-paiwan-rukai',
    regionName: '大武山與瑯嶠半島・排灣・魯凱與斯卡羅文化圈',
    stampText: '大武',
  },
  'austro-east-coast-valley': {
    eraId: 'austronesian',
    eraShortLabel: '南島源流',
    years: '史前–1624',
    regionId: 'austro-east-coast-valley',
    regionName: '花東縱谷與黑潮海岸・阿美・卑南・撒奇萊雅・噶瑪蘭',
    stampText: '花東',
  },
  'austro-lanyu-tao': {
    eraId: 'austronesian',
    eraShortLabel: '南島源流',
    years: '史前–1624',
    regionId: 'austro-lanyu-tao',
    regionName: '蘭嶼・達悟（雅美）黑潮海洋文化圈',
    stampText: '蘭嶼',
  },
  'austro-strait-islands': {
    eraId: 'austronesian',
    eraShortLabel: '南島源流',
    years: '史前–1624',
    regionId: 'austro-strait-islands',
    regionName: '澎湖與閩海列島・南島跨海源流與史前跳板',
    stampText: '海源',
  },
  'spanish-north': {
    eraId: 'dutch-spanish',
    eraShortLabel: '荷西',
    years: '1624–1662',
    regionId: 'spanish-north',
    regionName: '北臺荷西據點與淡水會議區',
    stampText: '雞籠',
  },
  'midag-plains': {
    eraId: 'dutch-spanish',
    eraShortLabel: '荷西',
    years: '1624–1662',
    regionId: 'midag-plains',
    regionName: '大肚王國與中部平埔聚落',
    stampText: '大肚',
  },
  'voc-tayouan': {
    eraId: 'dutch-spanish',
    eraShortLabel: '荷西',
    years: '1624–1662',
    regionId: 'voc-tayouan',
    regionName: '大員直轄與南部地方會議區',
    stampText: '大員',
  },
  'east-indigenous': {
    eraId: 'dutch-spanish',
    eraShortLabel: '荷西',
    years: '1624–1662',
    regionId: 'east-indigenous',
    regionName: '後山原住民族自主領域',
    stampText: '後山',
  },
  'voc-penghu': {
    eraId: 'dutch-spanish',
    eraShortLabel: '荷西',
    years: '1624–1662',
    regionId: 'voc-penghu',
    regionName: '澎湖島紅毛城前哨',
    stampText: '澎湖',
  },
  'fujian-kinmen-matsu-voc': {
    eraId: 'dutch-spanish',
    eraShortLabel: '荷西',
    years: '1624–1662',
    regionId: 'fujian-kinmen-matsu-voc',
    regionName: '明末閩海鄭氏海上勢力圈',
    stampText: '閩海',
  },
  'tianxing-zhou': {
    eraId: 'ming-zheng',
    eraShortLabel: '明鄭',
    years: '1661–1683',
    regionId: 'tianxing-zhou',
    regionName: '天興縣／天興州（北路拓墾區）',
    stampText: '天興',
  },
  'chengtian-fu': {
    eraId: 'ming-zheng',
    eraShortLabel: '明鄭',
    years: '1661–1683',
    regionId: 'chengtian-fu',
    regionName: '承天府（東寧首府）',
    stampText: '東寧',
  },
  'wannian-zhou': {
    eraId: 'ming-zheng',
    eraShortLabel: '明鄭',
    years: '1661–1683',
    regionId: 'wannian-zhou',
    regionName: '萬年縣／萬年州（南路拓墾區）',
    stampText: '萬年',
  },
  'ming-east-frontier': {
    eraId: 'ming-zheng',
    eraShortLabel: '明鄭',
    years: '1661–1683',
    regionId: 'ming-east-frontier',
    regionName: '後山與內山原住民族領域',
    stampText: '山海',
  },
  'ming-penghu': {
    eraId: 'ming-zheng',
    eraShortLabel: '明鄭',
    years: '1661–1683',
    regionId: 'ming-penghu',
    regionName: '澎湖安撫司',
    stampText: '澎湖',
  },
  'ming-kinmen-matsu': {
    eraId: 'ming-zheng',
    eraShortLabel: '明鄭',
    years: '1661–1683',
    regionId: 'ming-kinmen-matsu',
    regionName: '金廈抗清基地與閩海列島',
    stampText: '金廈',
  },
  'qing-zhuluo-north': {
    eraId: 'qing-early',
    eraShortLabel: '清初',
    years: '1684–1884',
    regionId: 'qing-zhuluo-north',
    regionName: '諸羅縣・彰化縣・淡水廳與噶瑪蘭廳',
    stampText: '諸羅',
  },
  'qing-taiwan-county': {
    eraId: 'qing-early',
    eraShortLabel: '清初',
    years: '1684–1884',
    regionId: 'qing-taiwan-county',
    regionName: '臺灣縣（臺灣府治首邑）',
    stampText: '府城',
  },
  'qing-fengshan': {
    eraId: 'qing-early',
    eraShortLabel: '清初',
    years: '1684–1884',
    regionId: 'qing-fengshan',
    regionName: '鳳山縣',
    stampText: '鳳山',
  },
  'qing-boundary-east': {
    eraId: 'qing-early',
    eraShortLabel: '清初',
    years: '1684–1884',
    regionId: 'qing-boundary-east',
    regionName: '土牛番界以東（後山・水沙連）',
    stampText: '番界',
  },
  'qing-penghu-ting': {
    eraId: 'qing-early',
    eraShortLabel: '清初',
    years: '1684–1884',
    regionId: 'qing-penghu-ting',
    regionName: '澎湖廳',
    stampText: '澎湖',
  },
  'qing-fujian-islands': {
    eraId: 'qing-early',
    eraShortLabel: '清初',
    years: '1684–1884',
    regionId: 'qing-fujian-islands',
    regionName: '福建泉州金門・福州連江',
    stampText: '閩島',
  },
  'taipei-fu': {
    eraId: 'qing-province',
    eraShortLabel: '清末建省',
    years: '1885–1895',
    regionId: 'taipei-fu',
    regionName: '臺北府',
    stampText: '北府',
  },
  'taiwan-fu-central': {
    eraId: 'qing-province',
    eraShortLabel: '清末建省',
    years: '1885–1895',
    regionId: 'taiwan-fu-central',
    regionName: '臺灣府（中路省城規劃區）',
    stampText: '中路',
  },
  'tainan-fu': {
    eraId: 'qing-province',
    eraShortLabel: '清末建省',
    years: '1885–1895',
    regionId: 'tainan-fu',
    regionName: '臺南府（含澎湖廳）',
    stampText: '臺南',
  },
  'taitung-zhou': {
    eraId: 'qing-province',
    eraShortLabel: '清末建省',
    years: '1885–1895',
    regionId: 'taitung-zhou',
    regionName: '臺東直隸州（後山首度建置）',
    stampText: '臺東',
  },
  'qing-prov-fujian': {
    eraId: 'qing-province',
    eraShortLabel: '清末建省',
    years: '1885–1895',
    regionId: 'qing-prov-fujian',
    regionName: '福建省金門・連江',
    stampText: '福建',
  },
  'taiheki-shu': {
    eraId: 'japanese-era',
    eraShortLabel: '日治五州三廳',
    years: '1895–1945',
    regionId: 'taiheki-shu',
    regionName: '臺北州',
    stampText: '北州',
  },
  'shinchiku-shu': {
    eraId: 'japanese-era',
    eraShortLabel: '日治五州三廳',
    years: '1895–1945',
    regionId: 'shinchiku-shu',
    regionName: '新竹州',
    stampText: '竹州',
  },
  'taichu-shu': {
    eraId: 'japanese-era',
    eraShortLabel: '日治五州三廳',
    years: '1895–1945',
    regionId: 'taichu-shu',
    regionName: '臺中州',
    stampText: '中州',
  },
  'tainan-shu': {
    eraId: 'japanese-era',
    eraShortLabel: '日治五州三廳',
    years: '1895–1945',
    regionId: 'tainan-shu',
    regionName: '臺南州',
    stampText: '南州',
  },
  'takao-shu': {
    eraId: 'japanese-era',
    eraShortLabel: '日治五州三廳',
    years: '1895–1945',
    regionId: 'takao-shu',
    regionName: '高雄州',
    stampText: '高州',
  },
  'karenko-cho': {
    eraId: 'japanese-era',
    eraShortLabel: '日治五州三廳',
    years: '1895–1945',
    regionId: 'karenko-cho',
    regionName: '花蓮港廳',
    stampText: '花廳',
  },
  'taito-cho': {
    eraId: 'japanese-era',
    eraShortLabel: '日治五州三廳',
    years: '1895–1945',
    regionId: 'taito-cho',
    regionName: '臺東廳',
    stampText: '東廳',
  },
  'hoko-cho': {
    eraId: 'japanese-era',
    eraShortLabel: '日治五州三廳',
    years: '1895–1945',
    regionId: 'hoko-cho',
    regionName: '澎湖廳',
    stampText: '澎廳',
  },
  'roc-fujian-islands': {
    eraId: 'japanese-era',
    eraShortLabel: '日治五州三廳',
    years: '1895–1945',
    regionId: 'roc-fujian-islands',
    regionName: '福建省金門・連江（中華民國）',
    stampText: '閩省',
  },
};

const COUNTY_REGION_IDS: Record<string, string[]> = {
  keelung: ['austro-north-plains', 'spanish-north', 'tianxing-zhou', 'qing-zhuluo-north', 'taipei-fu', 'taiheki-shu'],
  taipei: ['austro-north-plains', 'spanish-north', 'tianxing-zhou', 'qing-zhuluo-north', 'taipei-fu', 'taiheki-shu'],
  'new-taipei': ['austro-north-plains', 'austro-north-highlands', 'spanish-north', 'tianxing-zhou', 'qing-zhuluo-north', 'taipei-fu', 'taiheki-shu'],
  taoyuan: ['austro-north-plains', 'austro-north-highlands', 'spanish-north', 'tianxing-zhou', 'qing-zhuluo-north', 'taipei-fu', 'shinchiku-shu'],
  'hsinchu-city': ['austro-north-plains', 'spanish-north', 'tianxing-zhou', 'qing-zhuluo-north', 'taipei-fu', 'shinchiku-shu'],
  'hsinchu-county': ['austro-north-plains', 'austro-north-highlands', 'spanish-north', 'tianxing-zhou', 'qing-zhuluo-north', 'taipei-fu', 'shinchiku-shu'],
  yilan: ['austro-north-plains', 'austro-north-highlands', 'spanish-north', 'ming-east-frontier', 'qing-zhuluo-north', 'taipei-fu', 'taiheki-shu'],
  miaoli: ['austro-north-highlands', 'austro-central-plains', 'midag-plains', 'tianxing-zhou', 'qing-zhuluo-north', 'taiwan-fu-central', 'shinchiku-shu'],
  taichung: ['austro-north-highlands', 'austro-central-plains', 'midag-plains', 'tianxing-zhou', 'qing-zhuluo-north', 'taiwan-fu-central', 'taichu-shu'],
  nantou: ['austro-north-highlands', 'austro-central-plains', 'austro-central-highlands', 'midag-plains', 'ming-east-frontier', 'qing-boundary-east', 'taiwan-fu-central', 'taichu-shu'],
  hualien: ['austro-north-highlands', 'austro-central-highlands', 'austro-east-coast-valley', 'east-indigenous', 'ming-east-frontier', 'qing-boundary-east', 'taitung-zhou', 'karenko-cho'],
  changhua: ['austro-central-plains', 'midag-plains', 'tianxing-zhou', 'qing-zhuluo-north', 'taiwan-fu-central', 'taichu-shu'],
  yunlin: ['austro-central-plains', 'midag-plains', 'tianxing-zhou', 'qing-zhuluo-north', 'taiwan-fu-central', 'tainan-shu'],
  'chiayi-county': ['austro-central-highlands', 'austro-south-plains', 'midag-plains', 'tianxing-zhou', 'qing-zhuluo-north', 'tainan-fu', 'tainan-shu'],
  'chiayi-city': ['austro-south-plains', 'midag-plains', 'tianxing-zhou', 'qing-zhuluo-north', 'tainan-fu', 'tainan-shu'],
  tainan: ['austro-south-plains', 'voc-tayouan', 'chengtian-fu', 'qing-taiwan-county', 'tainan-fu', 'tainan-shu'],
  kaohsiung: ['austro-central-highlands', 'austro-south-plains', 'austro-south-paiwan-rukai', 'voc-tayouan', 'wannian-zhou', 'qing-fengshan', 'tainan-fu', 'takao-shu'],
  pingtung: ['austro-south-plains', 'austro-south-paiwan-rukai', 'voc-tayouan', 'wannian-zhou', 'qing-fengshan', 'tainan-fu', 'takao-shu'],
  taitung: ['austro-central-highlands', 'austro-south-paiwan-rukai', 'austro-east-coast-valley', 'austro-lanyu-tao', 'east-indigenous', 'ming-east-frontier', 'qing-boundary-east', 'taitung-zhou', 'taito-cho'],
  penghu: ['austro-strait-islands', 'voc-penghu', 'ming-penghu', 'qing-penghu-ting', 'tainan-fu', 'hoko-cho'],
  kinmen: ['austro-strait-islands', 'fujian-kinmen-matsu-voc', 'ming-kinmen-matsu', 'qing-fujian-islands', 'qing-prov-fujian', 'roc-fujian-islands'],
  lienchiang: ['austro-strait-islands', 'fujian-kinmen-matsu-voc', 'ming-kinmen-matsu', 'qing-fujian-islands', 'qing-prov-fujian', 'roc-fujian-islands'],
};

const COUNTY_HISTORICAL_LINEAGE: Record<string, CountyHistoricalLineageItem[]> = Object.fromEntries(
  Object.entries(COUNTY_REGION_IDS).map(([countyId, regionIds]) => [
    countyId,
    regionIds.map((id) => REGION_ENTRIES[id]),
  ])
);

export function getCountyHistoricalLineage(countyId: string): CountyHistoricalLineageItem[] {
  return COUNTY_HISTORICAL_LINEAGE[countyId] ?? [];
}

export function getHistoricalRegionMeta(
  eraId: HistoricalEraId,
  regionId?: string
): CountyHistoricalLineageItem | null {
  if (regionId && REGION_ENTRIES[regionId]) {
    return REGION_ENTRIES[regionId];
  }
  return Object.values(REGION_ENTRIES).find((r) => r.eraId === eraId) ?? null;
}
