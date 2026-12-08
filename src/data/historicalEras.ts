export type HistoricalEraId =
  | 'austronesian'
  | 'dutch-spanish'
  | 'ming-zheng'
  | 'qing-early'
  | 'qing-province'
  | 'japanese-era';

export type TimelineEraId = HistoricalEraId | 'modern';

export interface TraceableMapRecord {
  title: string;
  year: string;
  cartographer: string;
  archive: string;
  significance: string;
  referenceUrl: string;
  referenceLabel: string;
}

export interface EraMilestone {
  year: string;
  title: string;
  detail: string;
}

export interface HistoricalOverlayPoint {
  name: string;
  subLabel?: string;
  x: number;
  y: number;
  kind: 'fort' | 'capital' | 'port' | 'landmark';
  align?: 'left' | 'right';
}

export interface HistoricalRegion {
  id: string;
  eraId: HistoricalEraId;
  name: string;
  englishName: string;
  stampText: string;
  seat: string;
  oldNames: string[];
  countyIds: string[];
  countyMoiNames: string[];
  fillColor: string;
  accentColor: string;
  isOuterFujian?: boolean;
  tagline: string;
  overview: string;
  keyEvents: string[];
  eraProducts: { name: string; note: string }[];
}

export interface HistoricalEraProfile {
  id: HistoricalEraId;
  label: string;
  shortLabel: string;
  years: string;
  systemTitle: string;
  cartoucheTitle: string;
  subtitle: string;
  overview: string;
  palette: {
    canvasBg: string;
    borderColor: string;
    inkColor: string;
    highlightColor: string;
    gridColor: string;
  };
  milestones: EraMilestone[];
  traceableMaps: TraceableMapRecord[];
  overlayCaption: string;
  overlayPoints: HistoricalOverlayPoint[];
  regions: HistoricalRegion[];
}

export const TIMELINE_ITEMS: {
  id: TimelineEraId;
  shortLabel: string;
  years: string;
  systemHint: string;
}[] = [
  { id: 'austronesian', shortLabel: '南島源流', years: '史前–1624', systemHint: '平埔與高山南島文化圈' },
  { id: 'dutch-spanish', shortLabel: '荷西時期', years: '1624–1662', systemHint: '貿易據點與地方會議' },
  { id: 'ming-zheng', shortLabel: '明鄭時期', years: '1661–1683', systemHint: '一府二縣／二州' },
  { id: 'qing-early', shortLabel: '清領初期', years: '1684–1884', systemHint: '康熙一府三縣與番界' },
  { id: 'qing-province', shortLabel: '清末建省', years: '1885–1895', systemHint: '三府一直隸州' },
  { id: 'japanese-era', shortLabel: '日治時期', years: '1895–1945', systemHint: '五州三廳' },
  { id: 'modern', shortLabel: '現代臺灣', years: '1945–至今', systemHint: '六都十六縣市' },
];

export const HISTORICAL_ERAS: HistoricalEraProfile[] = [
  {
    id: 'austronesian',
    label: '南島源流・原住民族傳統領域',
    shortLabel: '南島源流',
    years: '史前–1624',
    systemTitle: '平埔諸族・高山族群・達悟海洋文化圈',
    cartoucheTitle: '南島原鄉圖',
    subtitle: '臺灣作為南島語族向太平洋與印度洋擴散的核心原鄉，早於歐洲航船抵臺前已發展出多元部落聯盟與山海風土',
    overview:
      '台灣最早的主人為南島語系（Austronesian）原住民族。從新石器時代大坌坑文化、東部卑南巨石與台灣玉（豐田玉）跨海交換網，到北臺十三行煉鐵聚落、中部跨族群「大肚王國」、南臺西拉雅大社與蘭嶼達悟族拼板舟海洋文化，台灣在 17 世紀以前早已形成沿海平原與中央山脈分層共生的豐富文明版圖。',
    palette: {
      canvasBg: '#F4EDE1',
      borderColor: '#C2B39B',
      inkColor: '#253129',
      highlightColor: '#A84A2A',
      gridColor: '#D6C8B0',
    },
    milestones: [
      { year: '約 6000–4500 BP', title: '大坌坑文化與南島語族擴散起點', detail: '語言學與考古學證據顯示台灣是南島語族「出台灣說」（Out of Taiwan）向菲律賓與太平洋島嶼航行擴散的重要樞紐。' },
      { year: '約 3500–2000 BP', title: '卑南玉器文化與環南海台灣玉交換網', detail: '花蓮豐田閃玉製成玦、管珠與玉飾，透過海路遠銷呂宋、越南與婆羅洲，展現史前驚人的跨海航運能力。' },
      { year: '約 1800–500 BP', title: '十三行煉鐵・靜浦・蔦松與部落社會成形', detail: '金屬器時代全島出現製鐵作坊、琉璃珠與陶罐貿易，平埔與高山各族確立小米旱作、水芋梯田與歲時祭儀體系。' },
      { year: '16–17 世紀初', title: '大肚王國、西拉雅四大社與東岸大社並立', detail: '在荷蘭與西班牙登陸前，台灣西部已出現跨社聯盟「大肚王國」（Middag），南部則有新港、麻豆、蕭壠等大型部落村社。' },
    ],
    traceableMaps: [
      {
        title: '《大員及其前身原住民村社早期荷蘭測繪與海圖考》（1624–1636 最初接觸記錄）',
        year: '1624–1636 年（荷蘭人初登大員時記錄之原住民聚落版圖）',
        cartographer: '甘治士（Georgius Candidius）民族誌紀錄與 VOC 早期繪圖師',
        archive: '荷蘭國家檔案館 / 國立臺灣歷史博物館',
        significance: '最早以文字與海圖系統記錄 17 世紀初台灣西部平埔村社規模、政治組織與水沙連／大肚王國勢力範圍的第一手史料。',
        referenceUrl: 'https://commons.wikimedia.org/wiki/Category:Old_maps_of_Taiwan',
        referenceLabel: 'Wikimedia Commons 早期海圖',
      },
      {
        title: '《中研院考古遺址與南島語族分布圖譜》（卑南・八仙洞・十三行・亮島人）',
        year: '距今約 8000 年前至 17 世紀初',
        cartographer: '中央研究院歷史語言研究所 / 國立臺灣史前文化博物館',
        archive: '國立臺灣史前文化博物館・考古數位典藏',
        significance: '透過碳十四定年與台灣玉、黑陶出土脈絡，重建文字記載之前台灣各史前文化圈與南島航海網路。',
        referenceUrl: 'https://www.nmp.gov.tw/',
        referenceLabel: '國立臺灣史前文化博物館',
      },
    ],
    overlayCaption: '南島跨海交換脈絡（台灣玉・黑潮航路）與重點考古／部落聯盟地標',
    overlayPoints: [
      { name: '十三行遺址（八里）', subLabel: '北臺煉鐵貿易港', x: 345, y: 31, kind: 'port', align: 'left' },
      { name: '大肚王國核心', subLabel: '拍瀑拉等部落聯盟', x: 209, y: 205, kind: 'capital' },
      { name: '水沙連・日月潭', subLabel: '邵族祖居聖山', x: 268, y: 252, kind: 'landmark' },
      { name: '新港社（西拉雅）', subLabel: '南臺大社', x: 166, y: 390, kind: 'landmark' },
      { name: '長濱八仙洞', subLabel: '舊石器至史前', x: 348, y: 346, kind: 'landmark' },
      { name: '卑南遺址（臺東）', subLabel: '巨石與台灣玉工藝', x: 298, y: 448, kind: 'capital' },
      { name: '瑯嶠十八社', subLabel: '南端排灣與斯卡羅', x: 242, y: 582, kind: 'landmark', align: 'left' },
      { name: '亮島人遺址', subLabel: '約 8000 年前南島先民', x: 45, y: 67, kind: 'port' },
    ],
    regions: [
      {
        id: 'austro-north-plains',
        eraId: 'austronesian',
        name: '北臺與蘭陽平原・凱達格蘭・巴賽・噶瑪蘭文化圈',
        englishName: 'Ketagalan, Basay & Kavalan Plains',
        stampText: '北原',
        seat: '淡水河口（八里坌）・社寮島（雞籠）・蛤仔難三十六社',
        oldNames: ['凱達格蘭 (Ketagalan)', '巴賽 (Basay)', '雷朗 (Luilang)', '噶瑪蘭 (Kavalan)', '竹塹 (Taokas)'],
        countyIds: ['keelung', 'taipei', 'new-taipei', 'taoyuan', 'hsinchu-city', 'hsinchu-county', 'yilan'],
        countyMoiNames: ['基隆市', '臺北市', '新北市', '桃園市', '新竹市', '新竹縣', '宜蘭縣'],
        fillColor: '#D6DFD8',
        accentColor: '#2E5A4F',
        tagline: '淡水河口煉鐵、北投採硫與蘭陽水路舟楫，掌握北臺灣最早的跨族貿易脈動',
        overview:
          '涵蓋北北基桃竹平原與蘭陽平原。巴賽人擅長航海與經商，將北投與陽明山的天然硫磺、金山海岸鐵砂交換成瑪瑙珠、瓷器與鐵器，串聯淡水河流域的凱達格蘭、雷朗、龜崙族與桃園霄裡、新竹道卡斯族，以及蘭陽平原的噶瑪蘭三十六社。',
        keyEvents: [
          '距今約 1800–500 年前八里「十三行文化」發展出台灣罕見的專業高溫煉鐵作坊。',
          '巴賽族作為北台灣「仲介商人」，連通花蓮立霧溪砂金與北岸港口交易網路。',
        ],
        eraProducts: [
          { name: '北投硫磺與十三行鐵器', note: '以傳統礦採與鼓風爐煉鐵換取南洋瑪瑙珠、貝飾與陶瓷。' },
          { name: '蘭陽獨木舟漁獵與藤編', note: '噶瑪蘭先民於冬山河與海岸潟湖構築高腳干欄屋並善織香蕉絲布。' },
        ],
      },
      {
        id: 'austro-north-highlands',
        eraId: 'austronesian',
        name: '雪山與北段山脈・泰雅・賽夏・賽德克・太魯閣領域',
        englishName: 'Atayal, Saisiyat, Seediq & Truku Highlands',
        stampText: '雪山',
        seat: '大霸尖山祖靈聖地・Pinsbkan（發祥地）・立霧溪與大甲溪上游',
        oldNames: ['泰雅族 (Atayal)', '賽夏族 (Saisiyat)', '賽德克族 (Seediq)', '太魯閣族 (Truku)'],
        countyIds: ['new-taipei', 'taoyuan', 'hsinchu-county', 'miaoli', 'taichung', 'yilan', 'nantou', 'hualien'],
        countyMoiNames: ['新北市', '桃園市', '新竹縣', '苗栗縣', '臺中市', '宜蘭縣', '南投縣', '花蓮縣'],
        fillColor: '#CAD7CD',
        accentColor: '#234E3F',
        tagline: '依循 Gaga／Waya 祖訓與神聖文面記憶，以苧麻織布與小米耕作守護雪山與中央山脈北稜',
        overview:
          '沿雪山山脈、大漢溪、大甲溪、蘭陽溪上游延伸至花蓮立霧溪與木瓜溪谷。泰雅族、賽德克族與太魯閣族共享文面傳統、苧麻水平背帶織布與嚴謹的共有獵場規範（Gaga / Gaya），而居於新竹五峰與苗栗南庄山麓的賽夏族則傳承著莊嚴的矮靈祭（paSta’ay）與臀鈴文化。',
        keyEvents: [
          '相傳祖先自南投仁愛鄉瑞岩（Pinsbkan）巨石迸裂誕生，沿山稜向北與向東遷徙拓殖。',
          '賽夏族與泰雅族世代比鄰而居，在苗栗南庄與新竹五峰建立獨特祭儀與族際互信。',
        ],
        eraProducts: [
          { name: '苧麻菱形眼紋織布與貝珠衣', note: '「祖靈之眼」菱形圖紋是女子成人織藝與家族榮耀的最高象徵。' },
          { name: '馬告山胡椒與段木香菇・高山小米', note: '山林採集山胡椒（Maqaw）搭配燒墾輪耕小米與旱稻。' },
        ],
      },
      {
        id: 'austro-central-plains',
        eraId: 'austronesian',
        name: '中部平原與盆地・大肚王國（拍瀑拉・巴布薩・巴宰・道卡斯）',
        englishName: 'Kingdom of Middag & Central Plains',
        stampText: '大肚',
        seat: '大肚社・水裡社・半線社・岸裡社・後壠社',
        oldNames: ['拍瀑拉 (Papora)', '巴布薩 (Babuza)', '巴宰 (Pazeh)', '噶哈巫 (Kaxabu)', '道卡斯 (Taokas)', '洪雅 (Hoanya)'],
        countyIds: ['miaoli', 'taichung', 'changhua', 'nantou', 'yunlin'],
        countyMoiNames: ['苗栗縣', '臺中市', '彰化縣', '南投縣', '雲林縣'],
        fillColor: '#DFDAC6',
        accentColor: '#7B542E',
        tagline: '跨越五個族群的「大肚王國」部落聯盟，與濁水溪、大甲溪平原的豐沛梅花鹿場',
        overview:
          '大安溪至濁水溪之間孕育出台灣前近代史上規模最大的跨族群部落聯盟「大肚王國」（Quataong / Kingdom of Middag），由拍瀑拉族主導並聯合巴布薩、洪雅、巴則海（巴宰）及部分道卡斯村社，共推「白晝王」甘仔轄・阿拉米為共主；台中盆地與埔里則保存了巴宰與噶哈巫族的「走鏢」（成年競跑）與牽田祭歌謠。',
        keyEvents: [
          '1630–1640 年代大肚王國鼎盛時期統轄近二十餘社，擁有一套嚴密的跨社防禦與納貢制度。',
          '巴宰族與道卡斯族保存了極為獨特的牽田（Aiyan）祭祖歌謠與番仔田耕作技術。',
        ],
        eraProducts: [
          { name: '濁水溪梅花鹿獵場與鹿脯', note: '台灣中葉最大宗鹿群棲地，部落以圍獵規範維持鹿群永續繁衍。' },
          { name: '阿拉米「走鏢」與米糕、刺蔥料理', note: '祭典後競跑酬神，並以山地陸稻、刺蔥與溪魚製作傳統美食。' },
        ],
      },
      {
        id: 'austro-central-highlands',
        eraId: 'austronesian',
        name: '玉山與阿里山脈・布農・鄒・邵・卡那卡那富・拉阿魯哇領域',
        englishName: 'Bunun, Tsou, Thao, Kanakanavu & Hla’alua',
        stampText: '玉山',
        seat: '玉山（Tongku Saveq）・特富野與達邦大社・日月潭拉魯島',
        oldNames: ['布農族 (Bunun)', '鄒族 (Tsou)', '邵族 (Thao)', '卡那卡那富族 (Kanakanavu)', '拉阿魯哇族 (Hla’alua)'],
        countyIds: ['nantou', 'chiayi-county', 'kaohsiung', 'hualien', 'taitung'],
        countyMoiNames: ['南投縣', '嘉義縣', '高雄市', '花蓮縣', '臺東縣'],
        fillColor: '#D5DEC9',
        accentColor: '#3E5E3C',
        tagline: '玉山聖山之巔的八部合音、阿里山庫巴會所與日月潭祖靈白鹿傳說',
        overview:
          '以玉山群峰與阿里山、楠梓仙溪與荖濃溪流域為核心。布農族活動海拔最高，發展出驚豔世界音樂史的「祈禱小米豐收歌（Pasibutbut 八部合音）」與植物畫曆；阿里山鄒族以達邦、特富野兩大社及男子會所 Kuba 維繫山林秩序；日月潭邵族傳說追逐白鹿來到水沙連，發展出獨木舟漁撈與湖畔杵音；高雄那瑪夏與桃源則為卡那卡那富族（河祭）與拉阿魯哇族（聖貝祭）的千年家園。',
        keyEvents: [
          '布農族自南投信義鄉沿中央山脈東遷至花蓮卓溪與臺東延平、海端，建立跨稜線家族網。',
          '阿里山鄒族戰祭（Mayasvi）與邵族年祭最高祖靈籃（Ulalaluan）成為文化核心。',
        ],
        eraProducts: [
          { name: '山豬皮鞣製革衣與布農木刻畫曆', note: '以獸皮防寒與狩獵，並用刻劃符號記錄播種、除草、打耳祭時序。' },
          { name: '水沙連野生山茶與小米酒、苦花魚', note: '高山溪谷清澈孕育苦花魚（高山鯝魚），搭配小米與愛玉子成為山林珍味。' },
        ],
      },
      {
        id: 'austro-south-plains',
        eraId: 'austronesian',
        name: '嘉南高屏平原・西拉雅・大武壠・馬卡道平埔文化圈',
        englishName: 'Siraya, Taivoan & Makatao Plains',
        stampText: '西拉',
        seat: '新港社・蕭壠社・麻豆社・目加溜灣社・放索社',
        oldNames: ['西拉雅 (Siraya)', '大武壠 (Taivoan)', '馬卡道 (Makatao)', '大員 (Tayouan)'],
        countyIds: ['chiayi-city', 'chiayi-county', 'tainan', 'kaohsiung', 'pingtung'],
        countyMoiNames: ['嘉義市', '嘉義縣', '臺南市', '高雄市', '屏東縣'],
        fillColor: '#E8D9C3',
        accentColor: '#A84A2A',
        tagline: '公廨祀壺向水祈福、數千人壯闊大社與台灣最早拼寫母語的南島平原文化',
        overview:
          '自嘉義南部經曾文溪、台江內海沿岸延伸至高屏平原。西拉雅四大社（新港、麻豆、蕭壠、目加溜灣）以及內山甲仙與六龜一帶的大武壠族、屏東沿海的馬卡道族，均以「阿立祖／太祖」祀壺信仰為精神支柱。每個大社擁有上千人口，圍繞刺竹圍籬，女性祭司「尪姨」執掌夜祭與牽曲，並由男子公廨負責守衛獵場與外交決策。',
        keyEvents: [
          '1620 年代西拉雅新港社成為荷蘭最先接觸的原住民大社，並學會用拉丁字母書寫《新港文書》。',
          '部分西拉雅與大武壠族日後沿南迴與越嶺道東遷花蓮富里與臺東池上，形成東西串聯史詩。',
        ],
        eraProducts: [
          { name: '梅花鹿肉脯與傳統刺竹聚落建築', note: '以竹刺圍繞部落護城，鹿場與漁塭共生提供豐沛蛋白質。' },
          { name: '吉貝耍米買（Mai）與祀壺酒醴', note: '以純糯米蒸熟搗製或發酵成傳統酒漿，是夜祭奉獻阿立祖的核心供品。' },
        ],
      },
      {
        id: 'austro-south-paiwan-rukai',
        eraId: 'austronesian',
        name: '大武山與瑯嶠半島・排灣・魯凱與斯卡羅文化圈',
        englishName: 'Paiwan, Rukai & Seqalu',
        stampText: '大武',
        seat: '北大武山（Kavulungan）・好茶舊社・大龜文王國・瑯嶠十八社',
        oldNames: ['排灣族 (Paiwan)', '魯凱族 (Rukai)', '斯卡羅 (Seqalu)', '大龜文 (Tjakuvukuvulj)', '瑯嶠 (Lonkjouw)'],
        countyIds: ['kaohsiung', 'pingtung', 'taitung'],
        countyMoiNames: ['高雄市', '屏東縣', '臺東縣'],
        fillColor: '#E2D0BE',
        accentColor: '#8B3E2F',
        tagline: '太陽與百步蛇之子、琉璃珠與陶壺階層禮俗，以及屹立恆春半島的「斯卡羅」與「大龜文」政權',
        overview:
          '以北大武山為聖山，橫跨屏東霧臺、三地門、瑪家至恆春半島，並越過中央山脈南端延及高雄茂林與臺東太麻里、金峰、達仁。排灣族與魯凱族擁有嚴謹的貴族頭目（Mamazangiljan）與平民階層制度，擅長鑿採頁岩構築「會呼吸的石板屋」，並珍藏琉璃珠、青銅刀與古陶壺。南部更興起「大龜文王國」與卑南族南遷融合排灣族而成的「斯卡羅（Seqalu）」十八社領袖體系。',
        keyEvents: [
          '魯凱族與排灣族共享「百合花（Bariangalay）」佩飾榮譽規範，象徵貞潔、英勇與部落禮教。',
          '恆春半島「瑯嶠十八社」在 19 世紀以前皆為高度自主的南島外交與軍事聯盟。',
        ],
        eraProducts: [
          { name: '石板屋建築、琉璃珠與古陶壺', note: '天然黑灰頁岩冬暖夏涼；各色琉璃珠串承載家族神話與婚聘盟約。' },
          { name: '紅藜（Djulis）、小米與吉拿富（Cinavu）', note: '假酸漿葉包裹小米與山豬肉蒸煮的吉拿富與紅藜是節慶待客極品。' },
        ],
      },
      {
        id: 'austro-east-coast-valley',
        eraId: 'austronesian',
        name: '花東縱谷與黑潮海岸・阿美・卑南・撒奇萊雅・噶瑪蘭',
        englishName: 'Amis, Puyuma, Sakizaya & Kavalan',
        stampText: '花東',
        seat: '奇萊平原・太巴塱與馬太鞍・卑南大社（Puyuma）・長濱海岸',
        oldNames: ['阿美族 (Pangcah / Amis)', '卑南族 (Pinuyumayan)', '撒奇萊雅族 (Sakizaya)', '噶瑪蘭族 (Kavalan)'],
        countyIds: ['hualien', 'taitung'],
        countyMoiNames: ['花蓮縣', '臺東縣'],
        fillColor: '#D3E1D8',
        accentColor: '#2B6258',
        tagline: '豐年祭長老與年齡階級制度、奇萊平原火神祭記憶，以及卑南巨石與「台灣玉」千年工藝',
        overview:
          '中央山脈與海岸山脈之間的肥沃縱谷與太平洋長濱海岸。阿美族發展出嚴密且充滿活力的「年齡階級（Kaput）」母系社會，熟悉潮間帶採集與太巴塱濕地稻作；花蓮奇萊平原為撒奇萊雅族世代居所；臺東卑南族則建構了男孩會所（Takuban）與青年會所（Palakuwan）斯巴達式訓練，使卑南社在 17 世紀以前便具有協調東台灣諸社的霸主地位。',
        keyEvents: [
          '卑南遺址出土超過千座石板棺與精美「人獸形玉玦」，印證距今三千年前東台灣極高的工藝水準。',
          '19 世紀部分噶瑪蘭人沿太平洋海路南遷至花蓮加禮宛與豐濱新社定居，開展花東海岸新章。',
        ],
        eraProducts: [
          { name: '豐田台灣玉器與靜浦太平洋海菜', note: '花東海岸採集海葡萄、笠螺與樹豆，太巴塱紅糯米至今僅存當地祖傳田區。' },
          { name: '馬太鞍「巴拉告（Palakaw）」生態捕魚', note: '以竹筒、九芎枝與水草在濕地構築三層生態魚屋，展現永續漁法智慧。' },
        ],
      },
      {
        id: 'austro-lanyu-tao',
        eraId: 'austronesian',
        name: '蘭嶼・達悟（雅美）黑潮海洋文化圈',
        englishName: 'Pongso no Tao (Lanyu / Orchid Island)',
        stampText: '蘭嶼',
        seat: '紅頭・漁人・椰油・朗島・東清・野銀六大部落',
        oldNames: ['紅頭嶼 (Botel Tobago)', '人之島 (Pongso no Tao)', '達悟族 (Tao / Yami)'],
        countyIds: ['taitung'],
        countyMoiNames: ['臺東縣'],
        fillColor: '#C5DDE4',
        accentColor: '#1E6173',
        tagline: '台灣唯一無獵首習俗、與巴士海峽巴丹島相通的「飛魚日曆」與拼板舟海上民族',
        overview:
          '矗立於太平洋黑潮主軸上的火山島「Pongso no Tao（人之島）」。達悟族祖先由南方菲律賓巴丹群島北航移居，保留了完全靠海吃海、嚴守季節禁忌的「飛魚文化曆」：春季招魚祭（Mivanwa）捕撈飛魚並曬成魚乾，秋季終食禁捕讓魚群休養。部落依坡地築起半地下屋抵抗強烈颱風，並不使用鐵釘，純以 21 至 27 塊木板拼合出繪有「船之眼」圖騰的 Tatala 拼板舟。',
        keyEvents: [
          '與菲律賓巴丹群島（Batanes）語言互通高達六成以上，是研究南島北向與南向回遷的重要實證。',
          '「地下屋（Vahay）」與「涼亭（Tagakal）」體現極致適應太平洋颱風與熱帶海風的建築智慧。',
        ],
        eraProducts: [
          { name: 'Tatala 拼板舟與白陶／銀盔工藝', note: '以番龍眼、麵包樹等不同木材榫接，船身紅黑白三色塗繪太陽船眼守護出海安全。' },
          { name: '水芋田與日曬飛魚乾', note: '引用山泉灌溉梯田水芋與地瓜，搭配季節嚴守「只吃當季魚」的飛魚文化。' },
        ],
      },
      {
        id: 'austro-strait-islands',
        eraId: 'austronesian',
        name: '澎湖與閩海列島・南島跨海源流與史前跳板',
        englishName: 'Penghu & Strait Islands (Prehistoric Austronesian Link)',
        stampText: '海源',
        seat: '澎湖七美史前石器工場・果葉貝塚・馬祖亮島尾遺址',
        oldNames: ['七美南港石器工場', '鎖港・蒔裡貝塚', '亮島人遺址', '金門復國墩貝塚'],
        countyIds: ['penghu', 'kinmen', 'lienchiang'],
        countyMoiNames: ['澎湖縣', '金門縣', '連江縣'],
        fillColor: '#DFDDD4',
        accentColor: '#5B676D',
        isOuterFujian: true,
        tagline: '距今 8000 年前「亮島人」與澎湖玄武岩打製石斧工坊，見證南島先民橫渡黑水溝的歷史足跡',
        overview:
          '雖然現代已無傳統原住民部落建制，但馬祖亮島發現距今約 8,000 年前的「亮島人」遺骸，經粒線體 DNA 鑑定呈現與台灣原住民族及大洋洲南島語族相近的古代母系基因源流；金門復國墩貝塚與澎湖七美鄉的史前玄武岩大型石器製造場（距今約 4,500 年前），更證實台灣西南部與澎湖曾存在頻繁的史前跨海石料與陶器貿易網。',
        keyEvents: [
          '2011 年馬祖亮島島尾考古出土兩具距今約 8,300 與 7,500 年前的古代人骨「亮島人 1 號與 2 號」。',
          '澎湖七美發現大規模細質玄武岩打製石斧工場，成品曾跨海輸往台南與高雄牛稠子文化聚落。',
        ],
        eraProducts: [
          { name: '七美玄武岩打製石錛與貝塚陶片', note: '史前先民利用海島火山岩打造開墾林地的石斧與石錛工具，遠渡海峽交易。' },
        ],
      },
    ],
  },
  {
    id: 'dutch-spanish',
    label: '荷西大航海時期',
    shortLabel: '荷西',
    years: '1624–1662',
    systemTitle: '大員商館・南北城堡與地方會議區',
    cartoucheTitle: '福爾摩沙海圖',
    subtitle: '西方航海測繪首度將台灣描繪為單一完整島嶼，大員港成為東亞轉口貿易心臟',
    overview:
      '17 世紀大航海時代，荷蘭東印度公司（VOC）於 1624 年退出澎湖轉進大員（今安平）築熱蘭遮城，西班牙則於 1626 年據雞籠、淡水。此時期台灣首度進入全球貿易網絡，以鹿皮、蔗糖交換白銀與絲綢；中部分布大肚王國等原住民族聯盟，東部後山仍維持完全自主。',
    palette: {
      canvasBg: '#F4EDE0',
      borderColor: '#CBBFA9',
      inkColor: '#2B3A35',
      highlightColor: '#B55B34',
      gridColor: '#D6C9B2',
    },
    milestones: [
      { year: '1622–1624', title: '澎湖風櫃尾衝突與轉進大員', detail: '明軍迫使荷軍拆除澎湖城堡，荷蘭遂移往明廷版圖之外的「大員」建商館。' },
      { year: '1626', title: '西班牙入據雞籠與滬尾', detail: '西班牙船隊自馬尼拉北上，於和平島建聖薩爾瓦多城、淡水建聖多明哥城。' },
      { year: '1642', title: '荷蘭北征驅逐西班牙', detail: '荷軍攻陷雞籠，成為台灣西部南北沿岸主要歐洲貿易霸權，並重修淡水紅毛城。' },
      { year: '1644', title: '創設「地方會議」區分南北四路', detail: '將歸附之平埔與各族群聚落劃為北部、南部、淡水、卑南四個地方會議區。' },
    ],
    traceableMaps: [
      {
        title: '《福爾摩沙島與漁翁島圖》（Kaart van het Eylandt Formosa en de Eylanden van Piscadores）',
        year: '1636 年（約 Johannes Vingboons 繪製體系）',
        cartographer: '荷蘭東印度公司製圖師（Vingboons / Blaeu 家族）',
        archive: '荷蘭國家檔案館（Nationaal Archief）/ 國立臺灣歷史博物館',
        significance: '最早以實地航測把台灣從過去「北中南三島」修正為單一完整島嶼的經典海圖，詳細標註大員沙洲、雞籠港與西岸水深。',
        referenceUrl: 'https://commons.wikimedia.org/wiki/Category:Old_maps_of_Taiwan',
        referenceLabel: 'Wikimedia Commons 古地圖典藏',
      },
      {
        title: '《大員及其周邊地區平面圖》（熱蘭遮城與赤崁街區）',
        year: '1640–1650 年代',
        cartographer: '荷蘭東印度公司駐大員測量師',
        archive: '荷蘭海牙國家檔案館・開放博物館數位典藏',
        significance: '精確記錄大員沙洲砲台、普羅民遮街市與台江內海航道，是研究 17 世紀台南海岸線變遷的核心依據。',
        referenceUrl: 'https://openmuseum.tw/',
        referenceLabel: '開放博物館 Open Museum',
      },
    ],
    overlayCaption: 'VOC 航線與荷西城堡據點（1624–1662）',
    overlayPoints: [
      { name: '熱蘭遮城（大員）', subLabel: 'VOC 總部', x: 144, y: 392, kind: 'fort' },
      { name: '聖薩爾瓦多城（雞籠）', subLabel: '西軍據點', x: 393, y: 29, kind: 'fort' },
      { name: '聖多明哥城（淡水）', subLabel: '紅毛城', x: 344, y: 24, kind: 'fort' },
      { name: '大肚王國核心', subLabel: '拍瀑拉等部落聯盟', x: 205, y: 208, kind: 'landmark' },
      { name: '風櫃尾紅毛城', subLabel: '1622 澎湖堡壘', x: 64, y: 492, kind: 'port' },
    ],
    regions: [
      {
        id: 'voc-tayouan',
        eraId: 'dutch-spanish',
        name: '大員直轄與南部地方會議區',
        englishName: 'Tayouan & Southern Landdag',
        stampText: '大員',
        seat: '大員（熱蘭遮城・今臺南安平）',
        oldNames: ['大員 (Tayouan)', '赤崁 (Sakam)', '新港社', '堯港', '打狗'],
        countyIds: ['tainan', 'kaohsiung', 'pingtung'],
        countyMoiNames: ['臺南市', '高雄市', '屏東縣'],
        fillColor: '#DFD2BE',
        accentColor: '#A94F30',
        tagline: '台江內海帆影重重，荷蘭東印度公司經營蔗糖與鹿皮的東亞轉口心臟',
        overview:
          '以大員沙洲與普羅民遮城為中心，涵蓋嘉南平原南部至高屏溪、放索社等地。荷蘭人招募漢人開墾甘蔗與稻作，並與西拉雅四大社（新港、蕭壠、麻豆、目加溜灣）簽訂和約，留下《新港文書》等羅馬拼音歷史文獻。',
        keyEvents: [
          '1624 年築熱蘭遮城、1653 年建普羅民遮城（赤崁樓前身）。',
          '1652 年爆發郭懷一抗荷事件，促使赤崁興建磚石堡壘。',
        ],
        eraProducts: [
          { name: '白糖與赤糖', note: '招募漢農墾殖甘蔗，大量銷往日本長崎與波斯灣。' },
          { name: '梅花鹿皮', note: '透過贌社制度向原住民收購鹿皮，製成日本武士甲冑內襯。' },
          { name: '《新港文書》契字', note: '以羅馬字拼寫西拉雅語，保存最珍貴的早期平埔地契。' },
        ],
      },
      {
        id: 'midag-plains',
        eraId: 'dutch-spanish',
        name: '大肚王國與中部平埔聚落',
        englishName: 'Kingdom of Middag & Central Plains',
        stampText: '大肚',
        seat: '大肚社（今臺中大肚、沙鹿一帶）',
        oldNames: ['大肚王國 (Middag)', '貓霧捒', '半線', '諸羅山', '笨港'],
        countyIds: ['miaoli', 'taichung', 'changhua', 'nantou', 'yunlin', 'chiayi-city', 'chiayi-county'],
        countyMoiNames: ['苗栗縣', '臺中市', '彰化縣', '南投縣', '雲林縣', '嘉義市', '嘉義縣'],
        fillColor: '#D6DFD1',
        accentColor: '#375E49',
        tagline: '白晝王甘仔轄・阿拉米領銜的跨族群部落聯盟，與荷蘭商船對等周旋',
        overview:
          '大甲溪至濁水溪之間存在由拍瀑拉、巴布薩、巴則海與洪雅族共組的「大肚王國」（Quataong / Kingdom of Middag）。面對荷蘭武力北擴，曾多次交戰並最終議和，維持高度自治與傳統鹿場文化。',
        keyEvents: [
          '1644–1645 年荷軍兩度北征大肚王國，雙方簽署條約承認其相對自主地位。',
          '濁水溪南北平原為台灣中葉最豐沛的鹿群棲地與獵場。',
        ],
        eraProducts: [
          { name: '鹿脯與上等鹿皮', note: '中部原住民獵場鹿產量冠絕全島，亦是漢原貿易重要物資。' },
          { name: '小米與陸稻', note: '部落燒墾輪耕作物，維繫大肚王國十餘社糧食自給。' },
        ],
      },
      {
        id: 'spanish-north',
        eraId: 'dutch-spanish',
        name: '北臺荷西據點與淡水會議區',
        englishName: 'Santísima Trinidad & Tamsui Landdag',
        stampText: '雞籠',
        seat: '雞籠和平島（聖薩爾瓦多城）與滬尾（紅毛城）',
        oldNames: ['雞籠', '滬尾 (Casidor)', '大巴里坌', '竹塹社', '蛤仔難'],
        countyIds: ['keelung', 'taipei', 'new-taipei', 'taoyuan', 'hsinchu-city', 'hsinchu-county', 'yilan'],
        countyMoiNames: ['基隆市', '臺北市', '新北市', '桃園市', '新竹市', '新竹縣', '宜蘭縣'],
        fillColor: '#D5DCE2',
        accentColor: '#2E566B',
        tagline: '西班牙天主教修道士與荷蘭商船先後進駐，大屯山硫磺與蘭陽砂金閃耀',
        overview:
          '西班牙為對抗荷蘭對中日貿易的封鎖，於 1626 年占領雞籠建聖薩爾瓦多城，1629 年再築淡水聖多明哥城，直到 1642 年才由荷蘭奪回。此區包含凱達格蘭、道卡斯與噶瑪蘭人聚落，北部硫磺與花蓮立霧溪砂金是歐洲人追逐的焦點。',
        keyEvents: [
          '1626 年西班牙登陸三貂角並入據雞籠；1632 年曾沿淡水河進入台北盆地。',
          '1642 年荷蘭攻佔和平島城堡，改建淡水城為磚石「安東尼堡」（紅毛城）。',
        ],
        eraProducts: [
          { name: '大屯山硫磺', note: '北投與陽明山採集天然硫磺，為火藥與東亞海上貿易搶手戰略物資。' },
          { name: '蛤仔難鹿皮與藤器', note: '蘭陽平原與北海岸原住民透過小舟沿海岸交易藤料與鹿皮。' },
        ],
      },
      {
        id: 'east-indigenous',
        eraId: 'dutch-spanish',
        name: '後山原住民族自主領域',
        englishName: 'Eastern Formosa & Pimaba',
        stampText: '後山',
        seat: '卑南社（Pimaba）與多羅滿（Touroboan）',
        oldNames: ['多羅滿', '崇爻', '卑南覓', '奇萊'],
        countyIds: ['hualien', 'taitung'],
        countyMoiNames: ['花蓮縣', '臺東縣'],
        fillColor: '#DFDDD0',
        accentColor: '#5B6948',
        tagline: '中央山脈屏障之外的純淨原鄉，吸引荷西船隊遠航探尋「多羅滿金礦」',
        overview:
          '花東縱谷與海岸平原未受歐洲殖民實質統治，由阿美、卑南、泰雅、太魯閣與布農等族群自主生活。傳說中立霧溪口的「多羅滿砂金」（Touroboan）曾吸引西班牙與荷蘭數度繞過南端或自宜蘭南下探勘。',
        keyEvents: [
          '1638 年荷蘭首次遠航卑南探金並設立「卑南地方會議區」聯繫各社。',
          '卑南社因控制東部海岸與縱谷往來通道，成為東台灣最具影響力聚落。',
        ],
        eraProducts: [
          { name: '立霧溪砂金傳說', note: '引發大航海探險隊多次尋找的「東部黃金河」。' },
          { name: '樹皮布與琉璃珠', note: '阿美與卑南部落流傳南島語系工藝與海路交換珍品。' },
        ],
      },
      {
        id: 'voc-penghu',
        eraId: 'dutch-spanish',
        name: '澎湖島紅毛城前哨',
        englishName: 'Piscadores Outpost',
        stampText: '澎湖',
        seat: '風櫃尾蛇頭山・媽宮澳',
        oldNames: ['漁翁島 (Piscadores)', '媽宮', '平湖'],
        countyIds: ['penghu'],
        countyMoiNames: ['澎湖縣'],
        fillColor: '#D0DEE2',
        accentColor: '#256070',
        tagline: '荷蘭東印度公司登陸東亞的第一座西式磚石城堡所在地',
        overview:
          '明代即設澎湖巡檢司。1622 年荷蘭司令雷爾生占領澎湖並在風櫃尾築堡，與福建明軍對峙八個月；1624 年拆城轉往台灣大員，澎湖成為往來福建與大員之間的關鍵航道錨地。',
        keyEvents: [
          '1604 年韋麻郎首度泊舟澎湖，沈有容於媽宮天后宮諭退荷軍。',
          '1622–1624 年風櫃尾城堡攻防，直接改寫台灣大員歷史命運。',
        ],
        eraProducts: [
          { name: '澎湖魚乾與海菜', note: '歷代駐軍與商船補給必備的耐儲海產。' },
          { name: '玄武岩築城石材', note: '就地取材用於砲台與民宅防風牆。' },
        ],
      },
      {
        id: 'fujian-kinmen-matsu-voc',
        eraId: 'dutch-spanish',
        name: '明末閩海鄭氏海上勢力圈',
        englishName: 'Kinmen & Matsu (Fujian Maritime)',
        stampText: '閩海',
        seat: '金門中左所（廈門）與閩江口外列島',
        oldNames: ['浯洲', '料羅灣', '東湧（東引）', '南竿塘'],
        countyIds: ['kinmen', 'lienchiang'],
        countyMoiNames: ['金門縣', '連江縣'],
        fillColor: '#E8E3D9',
        accentColor: '#7D6D5B',
        isOuterFujian: true,
        tagline: '1633 年料羅灣海戰重創荷蘭艦隊，奠定鄭氏東亞海上霸權起點',
        overview:
          '此時金門與馬祖列島分屬明朝福建泉州與福州管轄。1633 年鄭芝龍率明朝水師於金門料羅灣大敗荷蘭東印度公司艦隊，使鄭氏掌握閩台航線主導權，也成為日後鄭成功渡海東征台灣的前進基地。',
        keyEvents: [
          '1633 年「崇禎明荷料羅灣海戰」，明軍火船破荷軍夾板船。',
          '1661 年鄭成功率軍自金門料羅灣誓師出發前往鹿耳門。',
        ],
        eraProducts: [
          { name: '閩海海鹽與海漁', note: '供應福建沿岸與鄭氏水師軍糧補給。' },
        ],
      },
    ],
  },
  {
    id: 'ming-zheng',
    label: '明鄭東寧時期',
    shortLabel: '明鄭',
    years: '1661–1683',
    systemTitle: '承天府・天興萬年二縣（後升二州）',
    cartoucheTitle: '東寧輿圖',
    subtitle: '漢人政權首度在台設立完整郡縣體制，屯田拓墾奠定南北農業基礎',
    overview:
      '1661 年鄭成功自金門料羅灣渡海登陸鹿耳門，翌年荷蘭投降，明鄭建立「東都明京」（鄭經改稱「東寧」）。設置承天府與天興、萬年二縣，透過「寓兵於農」的營盤屯田制度，將水田與蔗作從台南平原一路推向北路與南路。',
    palette: {
      canvasBg: '#F3EBDC',
      borderColor: '#C5B59B',
      inkColor: '#2A2B24',
      highlightColor: '#9E482A',
      gridColor: '#D4C3A6',
    },
    milestones: [
      { year: '1661', title: '鄭成功登陸鹿耳門・設承天府', detail: '攻取普羅民遮城並設「東都明京」，下設承天府與天興、萬年二縣。' },
      { year: '1662', title: '熱蘭遮城締約・荷軍退出台灣', detail: '結束荷蘭 38 年統治，鄭成功隨即病逝，鄭經繼位。' },
      { year: '1664', title: '改「東寧」・升天興萬年為二州', detail: '陳永華輔政推行文教、建孔廟「全臺首學」，並增設南北路及澎湖安撫司。' },
      { year: '1683', title: '澎湖海戰與明鄭歸降', detail: '施琅率清軍於澎湖擊敗劉國軒，鄭克塽降清，台灣納入清帝國版圖。' },
    ],
    traceableMaps: [
      {
        title: '《康熙臺灣輿圖》追錄之「明鄭城垣營盤格局」與《臺灣府志》古圖',
        year: '1685–1696 年間追繪（反映明鄭末期地景）',
        cartographer: '蔣毓英／高拱乾《臺灣府志》及清初測繪官員',
        archive: '國家圖書館臺灣記憶 / 國立臺灣博物館',
        significance: '明鄭時期原圖多佚失於戰火，現今研究多透過清初《臺灣府志》輿圖與延平郡王營盤地名（如左營、新營、林鳳營）逆推其屯田分佈。',
        referenceUrl: 'https://tm.ncl.edu.tw/',
        referenceLabel: '國圖「臺灣記憶」系統',
      },
      {
        title: '《荷蘭東印度公司最後東寧海圖與鄭氏貿易航路考》',
        year: '1662–1680 年代',
        cartographer: 'VOC 巴達維亞檔案紀錄與英國東印度公司駐安平商館史料',
        archive: '英國國家檔案館 / 國立臺灣歷史博物館',
        significance: '記錄鄭經時期安平港與英國東印度公司簽訂通商條約，以台灣蔗糖、鹿皮交換火藥與英國呢絨的國際格局。',
        referenceUrl: 'https://openmuseum.tw/',
        referenceLabel: '開放博物館 Open Museum',
      },
    ],
    overlayCaption: '1661 渡海登陸航線與明鄭屯田核心據點',
    overlayPoints: [
      { name: '料羅灣誓師出發', subLabel: '1661.04', x: 84, y: 189, kind: 'port' },
      { name: '澎湖媽宮暫泊', subLabel: '中繼整補', x: 64, y: 488, kind: 'port' },
      { name: '鹿耳門・承天府', subLabel: '東寧首府', x: 152, y: 393, kind: 'capital' },
      { name: '竹塹・雞籠駐防', subLabel: '北路極點', x: 274, y: 94, kind: 'fort' },
      { name: '左營・萬年駐地', subLabel: '南路營盤', x: 178, y: 456, kind: 'fort' },
    ],
    regions: [
      {
        id: 'chengtian-fu',
        eraId: 'ming-zheng',
        name: '承天府（東寧首府）',
        englishName: 'Chengtian Prefecture',
        stampText: '東寧',
        seat: '承天府署（赤崁樓・今臺南市中西區）',
        oldNames: ['東都明京', '東寧', '安平鎮', '四坊二十四里'],
        countyIds: ['tainan'],
        countyMoiNames: ['臺南市'],
        fillColor: '#E4CDBD',
        accentColor: '#9E482A',
        tagline: '全台首座漢人首府與孔廟誕生地，營盤地名至今仍深植台南街區',
        overview:
          '鄭成功以普羅民遮城為承天府署、熱蘭遮城改名安平鎮作為王城。陳永華於 1665 年興建台灣第一座孔廟（全臺首學），規劃四坊二十四里並推行煎鹽、製糖新法，奠定台南「府城」文化原鄉地位。',
        keyEvents: [
          '1665 年陳永華建聖廟設明倫堂，開啟台灣儒學教育。',
          '「新營、柳營、林鳳營、官田」等地名皆源於明鄭營盤屯田。',
        ],
        eraProducts: [
          { name: '瀨口日曬天日鹽', note: '陳永華改良「淋滷曬鹽」法，擺脫過去煮海水費柴的困境。' },
          { name: '安平轉口蔗糖', note: '年產量數萬擔，大量運往日本長崎與南洋換取軍需物資。' },
        ],
      },
      {
        id: 'tianxing-zhou',
        eraId: 'ming-zheng',
        name: '天興縣／天興州（北路拓墾區）',
        englishName: 'Tianxing County / Subprefecture',
        stampText: '天興',
        seat: '佳里興（今臺南佳里一帶，管轄至北部雞籠）',
        oldNames: ['天興縣', '諸羅山', '半線營', '沙轆社', '雞籠屯'],
        countyIds: ['keelung', 'taipei', 'new-taipei', 'taoyuan', 'hsinchu-city', 'hsinchu-county', 'miaoli', 'taichung', 'changhua', 'yunlin', 'chiayi-city', 'chiayi-county'],
        countyMoiNames: ['基隆市', '臺北市', '新北市', '桃園市', '新竹市', '新竹縣', '苗栗縣', '臺中市', '彰化縣', '雲林縣', '嘉義市', '嘉義縣'],
        fillColor: '#DCE2D6',
        accentColor: '#365B48',
        tagline: '從曾文溪以北一路延伸至雞籠淡水，屯墾兵團沿西部平原向北推進',
        overview:
          '範圍涵蓋曾文溪以北整個台灣西部。早期屯墾集中於嘉義、雲林與彰化，北部的北投、南港、關渡與雞籠多為軍屯駐防哨點，呈現「南密北疏」的開拓格局。',
        keyEvents: [
          '1670 年與大肚王國及沙轆社發生北路衝突，屯墾版圖推進至大甲溪一帶。',
          '北路軍屯留下竹塹、半線等早期漢人聚落雛形。',
        ],
        eraProducts: [
          { name: '在來蓬萊前身早稻', note: '各鎮營盤兵丁開鑿水圳試種稻米，實現軍糧自給。' },
          { name: '北路鹿產與大菁', note: '淡水與北部山麓開始採集天然染料與鹿皮貿易。' },
        ],
      },
      {
        id: 'wannian-zhou',
        eraId: 'ming-zheng',
        name: '萬年縣／萬年州（南路拓墾區）',
        englishName: 'Wannian County / Subprefecture',
        stampText: '萬年',
        seat: '興隆莊・前鋒莊（今高雄左營、仁武一帶）',
        oldNames: ['萬年縣', '前鎮', '左營', '後勁', '阿猴'],
        countyIds: ['kaohsiung', 'pingtung'],
        countyMoiNames: ['高雄市', '屏東縣'],
        fillColor: '#E5DDD0',
        accentColor: '#7D5737',
        tagline: '高雄左營、前鎮、右昌皆源自明鄭五軍屯營的南路沃野',
        overview:
          '管轄二仁溪以南的高屏地區。今日高雄的「左營、右昌、前鎮、後勁、仁武」都是鄭氏駐軍屯墾的部隊番號地名；並設南路安撫司深入屏東平原與瑯嶠（恆春）接觸。',
        keyEvents: [
          '援剿中鎮、左衝鎮等營盤開墾出高屏最早的埤塘灌溉系統。',
          '萬年州水師兼顧打狗港防與南部海岸巡弋。',
        ],
        eraProducts: [
          { name: '打狗烏魚漁業', note: '冬至前後烏魚群南下，南部漁民已納烏魚旗稅進行捕撈曬製。' },
          { name: '南路蔗園蔗糖', note: '鳳山、岡山沃野成為明鄭僅次於台南的產糖重心。' },
        ],
      },
      {
        id: 'ming-east-frontier',
        eraId: 'ming-zheng',
        name: '後山與內山原住民族領域',
        englishName: 'Eastern & Mountain Frontier',
        stampText: '山海',
        seat: '尚未設漢人郡縣・原住民族自治',
        oldNames: ['蛤仔難', '水沙連', '卑南', '崇爻'],
        countyIds: ['yilan', 'nantou', 'hualien', 'taitung'],
        countyMoiNames: ['宜蘭縣', '南投縣', '花蓮縣', '臺東縣'],
        fillColor: '#DAE2DE',
        accentColor: '#486862',
        tagline: '明鄭水師曾探金後山，但內山與花東仍由各原住民族完全自主治理',
        overview:
          '中央山脈內山（今南投水沙連）與蘭陽平原、花東縱谷並未納入天興、萬年二縣實際統治，僅有零星通事與船隻繞行東岸探尋砂金或換取山產。',
        keyEvents: [
          '1682 年鄭氏曾派軍艦北巡雞籠並繞至後山哆囉滿探金，未設官治。',
        ],
        eraProducts: [
          { name: '山產藤條與鹿茸', note: '透過界線周邊社商進行有限度物物交換。' },
        ],
      },
      {
        id: 'ming-penghu',
        eraId: 'ming-zheng',
        name: '澎湖安撫司',
        englishName: 'Penghu Pacification Office',
        stampText: '澎湖',
        seat: '媽宮澳（今馬公）',
        oldNames: ['媽宮', '西嶼', '八罩（望安）'],
        countyIds: ['penghu'],
        countyMoiNames: ['澎湖縣'],
        fillColor: '#D4DFE5',
        accentColor: '#2A5970',
        tagline: '東寧政權的海防鎖鑰，1683 年劉國軒與施琅決定台海歸屬的決戰海域',
        overview:
          '鄭經改設澎湖安撫司，構築龐大砲台群防禦清軍渡海。1683 年清將施琅與明鄭名將劉國軒於澎湖展開激戰，澎湖失守直接導致明鄭政權終結。',
        keyEvents: [
          '1683 年「澎湖海戰」為台灣史上規模最大的海戰。',
        ],
        eraProducts: [
          { name: '漁鹽與海軍補給', note: '駐守澎湖上萬水師仰賴海漁與台灣本島運糧接濟。' },
        ],
      },
      {
        id: 'ming-kinmen-matsu',
        eraId: 'ming-zheng',
        name: '金廈抗清基地與閩海列島',
        englishName: 'Kinmen & Matsu (Zheng Base)',
        stampText: '金廈',
        seat: '金門・思明州（廈門）',
        oldNames: ['浯洲（金門）', '思明州', '東湧'],
        countyIds: ['kinmen', 'lienchiang'],
        countyMoiNames: ['金門縣', '連江縣'],
        fillColor: '#E5DDD1',
        accentColor: '#8A573B',
        isOuterFujian: true,
        tagline: '鄭成功「金廈兩島」起家基地與三藩之亂期間跨海經略前線',
        overview:
          '金門長期作為鄭氏抗清最前線，1663 年清荷聯軍攻陷金廈後鄭經退守台灣，1674 年趁三藩之亂再度反攻占領金廈至 1680 年方完全撤回台灣；馬祖列島亦屬清鄭海戰頻繁出入海域。',
        keyEvents: [
          '1661 年自金門料羅灣出發東征；1674–1680 年鄭經再度跨海經略閩南。',
        ],
        eraProducts: [
          { name: '金門造船木材與海鹽', note: '為鄭氏龐大商船隊提供維修基地與鹽課收入。' },
        ],
      },
    ],
  },
  {
    id: 'qing-early',
    label: '清領初期（康熙—同治）',
    shortLabel: '清初',
    years: '1684–1884',
    systemTitle: '臺灣府・一府三縣 → 一府四縣三廳',
    cartoucheTitle: '康熙臺灣輿圖',
    subtitle: '從「一府三縣」到土牛紅線番界，兩百年漢人移民開墾塑造出全臺城鎮雛形',
    overview:
      '1684 年清廷將台灣納入版圖，隸屬福建省臺灣府，初設臺灣、鳳山、諸羅三縣。隨移民湧入與朱一貴、林爽文事件，行政區逐漸增設彰化縣、淡水廳、澎湖廳、噶瑪蘭廳，並以「土牛紅線」區隔漢墾平原與原住民山林。',
    palette: {
      canvasBg: '#F4EEDB',
      borderColor: '#C5B89E',
      inkColor: '#22332B',
      highlightColor: '#A8422B',
      gridColor: '#D6CBB1',
    },
    milestones: [
      { year: '1684', title: '設臺灣府與一府三縣', detail: '清聖祖康熙納台，隸福建省，分設臺灣縣、鳳山縣、諸羅縣。' },
      { year: '1699–1704', title: '繪製國寶《康熙臺灣輿圖》', detail: '現存最早單幅彩繪台灣山水輿圖，細膩描繪西部至雞籠、打狗的交通與番社。' },
      { year: '1723–1812', title: '增設彰化縣、淡水廳與噶瑪蘭廳', detail: '「一府三縣」擴充為「一府四縣三廳」，蘭陽平原首度納入清廷設治。' },
      { year: '1760', title: '勘定「土牛紅線」番界', detail: '為防漢原衝突，在近山丘陵掘溝築土牛劃界，現存《乾隆臺灣輿圖》可見紅線標記。' },
    ],
    traceableMaps: [
      {
        title: '《康熙臺灣輿圖》（國寶級彩繪卷軸）',
        year: '約 1699–1704 年（康熙中葉）',
        cartographer: '清代巡臺官員與畫師（以傳統青綠山水畫法橫幅繪製）',
        archive: '國立臺灣博物館（中華民國國寶）',
        significance: '採取上東下西視角，從南端沙馬磯頭到北端雞籠山繪出兵營、塘汛、渡口與原住民社落，兼具軍事輿圖與風俗繪卷價值。',
        referenceUrl: 'https://openmuseum.tw/',
        referenceLabel: '臺博館／開放博物館典藏',
      },
      {
        title: '《乾隆臺灣輿圖》（臺灣番界圖）',
        year: '約 1760 年（乾隆二十五年）',
        cartographer: '清廷福建臺灣府官修繪製',
        archive: '國立故宮博物院／中央研究院歷史語言研究所',
        significance: '清晰繪出「藍線（舊界）」與「紅線（土牛新界）」番界，完整記錄清代漢人農墾向近山丘陵擴張的歷史界線。',
        referenceUrl: 'https://commons.wikimedia.org/wiki/Category:Qianlong_Taiwan_Map',
        referenceLabel: 'Wikimedia Commons 圖檔',
      },
    ],
    overlayCaption: '1760 土牛紅線番界與清初水陸幹道（一府四縣三廳時期）',
    overlayPoints: [
      { name: '臺灣府治（一府三縣首府）', subLabel: '1684 設府', x: 154, y: 393, kind: 'capital' },
      { name: '鹿港正口（一府二鹿）', subLabel: '1784 開港', x: 170, y: 232, kind: 'port' },
      { name: '艋舺・大稻埕', subLabel: '三艋舺興起', x: 363, y: 44, kind: 'port' },
      { name: '噶瑪蘭廳（1812）', subLabel: '吳沙入墾蘭陽', x: 392, y: 112, kind: 'landmark' },
      { name: '彰化縣（1723 增設）', subLabel: '半線古城', x: 202, y: 222, kind: 'landmark' },
    ],
    regions: [
      {
        id: 'qing-taiwan-county',
        eraId: 'qing-early',
        name: '臺灣縣（臺灣府治首邑）',
        englishName: 'Taiwan County (Prefectural Capital)',
        stampText: '府城',
        seat: '臺灣府城（今臺南市中西區）',
        oldNames: ['一府（臺灣府城）', '大西門', '五條港', '安平港'],
        countyIds: ['tainan'],
        countyMoiNames: ['臺南市'],
        fillColor: '#E5CBB8',
        accentColor: '#A8422B',
        tagline: '「一府二鹿三艋舺」之首，五條港郊商雲集打造府城四百年工藝與飲食靈魂',
        overview:
          '清代前兩百年全臺政經文教唯一中心。五條港商業行郊（北郊、南郊、糖郊）掌握對渡福建廈門與泉州貿易，促成府城精緻糕餅、刺繡、木雕與熬湯點心文化登峰造極。',
        keyEvents: [
          '1723 年築木柵城，1788 年林爽文事件後改築三合土城（臺灣府城）。',
          '1860 年《北京條約》安平開港，洋行林立展開茶糖外銷。',
        ],
        eraProducts: [
          { name: '府城糖郊白糖', note: '透過五條港商船運銷天津、上海與日本，為全臺第一大宗出口商品。' },
          { name: '漢藥蜜餞與傳統糕餅', note: '大商行雲集帶動精巧祭祀糕餅與中藥醃漬工藝。' },
        ],
      },
      {
        id: 'qing-zhuluo-north',
        eraId: 'qing-early',
        name: '諸羅縣・彰化縣・淡水廳與噶瑪蘭廳',
        englishName: 'Zhuluo, Changhua, Tamsui & Kavalan',
        stampText: '諸羅',
        seat: '諸羅城（嘉義）／半線（彰化）／竹塹（新竹）／五圍（宜蘭）',
        oldNames: ['諸羅縣', '彰化縣', '淡水廳', '噶瑪蘭廳', '二鹿三艋舺'],
        countyIds: ['keelung', 'taipei', 'new-taipei', 'taoyuan', 'hsinchu-city', 'hsinchu-county', 'yilan', 'miaoli', 'taichung', 'changhua', 'yunlin', 'chiayi-city', 'chiayi-county'],
        countyMoiNames: ['基隆市', '臺北市', '新北市', '桃園市', '新竹市', '新竹縣', '宜蘭縣', '苗栗縣', '臺中市', '彰化縣', '雲林縣', '嘉義市', '嘉義縣'],
        fillColor: '#D6DFD1',
        accentColor: '#234E3F',
        tagline: '從「諸羅」廣域一路析置彰化、淡水廳與噶瑪蘭廳，彰化八堡圳與淡水大稻埕茶業崛起',
        overview:
          '1684 年諸羅縣廣轄曾文溪以北全部，其後陸續分出彰化縣（1723）、淡水廳（1723）與噶瑪蘭廳（1812）。隨八堡圳、瑠公圳等大型水利興修，中北部稻作大盛；1860 年淡水開港後，北台灣茶葉與樟腦外銷躍居全臺重心。',
        keyEvents: [
          '1719 年施世榜築成「八堡圳」，使彰化成為台灣穀倉。',
          '1787 年乾隆嘉許諸羅民兵守城之義，御賜改名「嘉義」。',
          '1869 年英國商人約翰・杜德（John Dodd）以「Formosa Oolong」打響大稻埕茶業名號。',
        ],
        eraProducts: [
          { name: '大稻埕烏龍茶（Formosa Tea）', note: '淡水開港後躍居北部最大宗外銷商品，催生大稻埕繁華洋樓。' },
          { name: '彰化八堡圳米與鹿港郊貨', note: '鹿港與泉州蚶江對渡，成為中台灣稻米輸出與工藝重鎮。' },
          { name: '淡水廳大菁藍染', note: '三峽、大溪與陽明山麓盛產藍澱染料，輸往中國沿海布莊。' },
        ],
      },
      {
        id: 'qing-fengshan',
        eraId: 'qing-early',
        name: '鳳山縣',
        englishName: 'Fengshan County',
        stampText: '鳳山',
        seat: '興隆莊舊城（左營）→ 埤頭街新城（鳳山）',
        oldNames: ['鳳山縣城', '打狗港', '阿猴（屏東）', '六堆客庄'],
        countyIds: ['kaohsiung', 'pingtung'],
        countyMoiNames: ['高雄市', '屏東縣'],
        fillColor: '#E8DEC8',
        accentColor: '#8B5E34',
        tagline: '左營鳳山雙城記與六堆客家聚落開墾，曹公圳潤澤高屏沃野',
        overview:
          '管轄二仁溪以南高屏廣大平原。雍正至乾隆年間，客家先民於高屏溪東岸形成「六堆」保鄉組織；1837 年知縣曹謹開鑿「曹公圳」，徹底改善鳳山缺水，打狗港則於 1864 年開港輸出蔗糖。',
        keyEvents: [
          '1722 年於左營興建全臺首座土城，1788 年遷治埤頭（今鳳山區）。',
          '1837 年曹公圳完工，使高雄平原稻作產量倍增。',
        ],
        eraProducts: [
          { name: '打狗蔗糖與鳳山米', note: '曹公圳灌區與六堆平原提供大量稻米與蔗糖自打狗港出口。' },
          { name: '恆春瓊麻與牡丹社史蹟', note: '1874 年牡丹社事件促使沈葆楨開山撫番、設恆春縣城。' },
        ],
      },
      {
        id: 'qing-boundary-east',
        eraId: 'qing-early',
        name: '土牛番界以東（後山・水沙連）',
        englishName: 'Beyond the Red-Line Frontier',
        stampText: '番界',
        seat: '「化外禁地」至 1875 年開山撫番（設卑南廳・埔里社廳）',
        oldNames: ['土牛紅線', '水沙連', '後山奇萊', '卑南'],
        countyIds: ['nantou', 'hualien', 'taitung'],
        countyMoiNames: ['南投縣', '花蓮縣', '臺東縣'],
        fillColor: '#D2DDD6',
        accentColor: '#41655B',
        tagline: '《乾隆臺灣輿圖》以紅線劃界的山林秘境，直到 1874 年後才開啟「開山撫番」',
        overview:
          '清初長期採取「劃界封山」政策，禁止漢人越過土牛紅線進入南投深山與花東後山。直到 1874 年牡丹社事件震撼清廷，欽差大臣沈葆楨廢除渡臺禁令，修築北、中、南三條越嶺古道（含八通關古道），並增設卑南廳與埔里社廳。',
        keyEvents: [
          '1760 年完成全島土牛紅線劃定；今埔里、花東皆在紅線之外。',
          '1875 年吳光亮開通「八通關古道」橫貫中央山脈。',
        ],
        eraProducts: [
          { name: '內山樟腦（腦丁拓墾）', note: '19 世紀中葉起，彰化與苗栗腦丁沿近山界線熬製樟腦銷往歐美。' },
          { name: '水沙連野生山茶', note: '南投山區野生喬木山茶（日後日月潭茶業遠祖）已見《番社采風圖》記載。' },
        ],
      },
      {
        id: 'qing-penghu-ting',
        eraId: 'qing-early',
        name: '澎湖廳',
        englishName: 'Penghu Subprefecture',
        stampText: '澎湖',
        seat: '媽宮（1727 年獨立設澎湖通判廳）',
        oldNames: ['澎湖巡檢司', '澎湖廳', '媽宮城'],
        countyIds: ['penghu'],
        countyMoiNames: ['澎湖縣'],
        fillColor: '#CFDFE5',
        accentColor: '#255D6E',
        tagline: '1727 年自臺灣縣析出獨立設廳，海峽航路守門人',
        overview:
          '雍正五年（1727）因海防重要，將原屬臺灣縣的澎湖獨立為「澎湖廳」，駐水師副將與通判。島上石滬漁業與媽宮街市商業在此時期漸趨成熟。',
        keyEvents: [
          '1727 年正式設「澎湖廳」；1885 年中法戰爭法軍孤拔曾登陸澎湖。',
        ],
        eraProducts: [
          { name: '澎湖落花生與紫菜魚脯', note: '玄武岩風化砂土適合耐旱花生，與海產乾貨共渡荒年。' },
        ],
      },
      {
        id: 'qing-fujian-islands',
        eraId: 'qing-early',
        name: '福建泉州金門・福州連江',
        englishName: 'Kinmen (Quanzhou) & Matsu (Fuzhou)',
        stampText: '閩島',
        seat: '金門縣丞署／連江縣連江巡檢',
        oldNames: ['金門鎮總兵署', '同安縣浯洲', '連江縣五虎門外'],
        countyIds: ['kinmen', 'lienchiang'],
        countyMoiNames: ['金門縣', '連江縣'],
        fillColor: '#E6E0D5',
        accentColor: '#766452',
        isOuterFujian: true,
        tagline: '金門總兵署鎮守閩台海防，馬祖澳漁民往返福州與東引海域',
        overview:
          '清代與台灣本島同隸福建省，但行政上金門隸泉州府同安縣（設有金門鎮總兵署），馬祖列島隸福州府連江縣與長樂縣。大量金門與閩東鄉親渡過黑水溝移居台灣鹿港、新竹與宜蘭。',
        keyEvents: [
          '清代「金門總兵署」與台灣水師互相奧援；大量金門族譜分支至澎湖、台南與桃園。',
        ],
        eraProducts: [
          { name: '金門海鹽與紅磚瓦窯', note: '供應泉州與跨海閩南建築所需紅磚與食鹽。' },
        ],
      },
    ],
  },
  {
    id: 'qing-province',
    label: '清末光緒建省時期',
    shortLabel: '清末建省',
    years: '1885–1895',
    systemTitle: '福建臺灣省・三府一直隸州',
    cartoucheTitle: '臺灣前後山全圖',
    subtitle: '劉銘傳推動台灣獨立建省，設「三府一直隸州」並修築全臺首條鐵路',
    overview:
      '中法戰爭後，清廷深感台灣海防至關重要，於 1885 年（光緒十一年）宣布建省，由首任巡撫劉銘傳主政。全臺改組為「臺北府、臺灣府、臺南府、臺東直隸州」，首度將東部後山納入正式州級建置，並興建基隆至新竹鐵路、設電報線與郵政。',
    palette: {
      canvasBg: '#F2E9D8',
      borderColor: '#BFB096',
      inkColor: '#1E2D28',
      highlightColor: '#B84B2A',
      gridColor: '#D0C1A6',
    },
    milestones: [
      { year: '1885', title: '光緒頒詔「臺灣建省」', detail: '台灣從福建省分出獨立設「福建臺灣省」，劉銘傳任首任臺灣巡撫。' },
      { year: '1887', title: '確定「三府一直隸州」全島行政區劃', detail: '北部設臺北府、中部新設臺灣府（擬建省城於橋仔頭）、南部改臺南府、東部首度設臺東直隸州。' },
      { year: '1887–1893', title: '全臺首條鐵路與臺北城現代化', detail: '興建基隆—臺北—新竹鐵路，臺北府城點亮電燈、鋪設水陸電報線。' },
      { year: '1895', title: '乙未割臺與臺灣民主國', detail: '馬關條約簽訂後台灣官民一度成立「臺灣民主國」抗日，隨即進入日治時期。' },
    ],
    traceableMaps: [
      {
        title: '《臺灣前後山全圖》（光緒建省官方輿圖）',
        year: '1885–1888 年（光緒十一年至十四年）',
        cartographer: '清代臺灣撫墾／測繪局編繪',
        archive: '國立故宮博物院／中央研究院「臺灣百年歷史地圖」',
        significance: '清代首度以較接近現代比例尺將「前山（西部三府）」與「後山（臺東直隸州）」完整收於一幅的官方建省地圖。',
        referenceUrl: 'https://gissrv4.sinica.edu.tw/gis/twhgis.aspx',
        referenceLabel: '中研院臺灣百年歷史地圖',
      },
      {
        title: '《光緒朝臺灣輿圖冊》（各縣分圖：淡水・宜蘭・埔里・臺東）',
        year: '1889–1894 年（《臺灣通志》修志測繪稿）',
        cartographer: '臺灣通志局測繪生（導入西方經緯網格繪法）',
        archive: '國立臺灣圖書館／中央研究院臺灣史研究所',
        significance: '可見劉銘傳建省後臺北府城、基隆—新竹鐵路線、中部臺灣府城垣與東部直隸州哨站的詳細位置。',
        referenceUrl: 'https://tm.ncl.edu.tw/',
        referenceLabel: '國圖「臺灣記憶」典藏',
      },
    ],
    overlayCaption: '1887–1893 劉銘傳清代鐵路（基隆—臺北—新竹）與建省治所',
    overlayPoints: [
      { name: '臺北府城（省會）', subLabel: '電燈・巡撫衙門', x: 367, y: 41, kind: 'capital', align: 'left' },
      { name: '基隆鐵路起點', subLabel: '1887 動工', x: 393, y: 33, kind: 'port' },
      { name: '新竹火車終點', subLabel: '1893 通車', x: 271, y: 93, kind: 'landmark' },
      { name: '臺灣省城預定地', subLabel: '橋仔頭（今臺中）', x: 245, y: 192, kind: 'capital' },
      { name: '臺南府城', subLabel: '原府治更名', x: 162, y: 390, kind: 'capital' },
      { name: '卑南／水尾（臺東州）', subLabel: '後山首度設州', x: 306, y: 454, kind: 'landmark' },
    ],
    regions: [
      {
        id: 'taipei-fu',
        eraId: 'qing-province',
        name: '臺北府',
        englishName: 'Taipei Prefecture (Provincial Seat)',
        stampText: '北府',
        seat: '臺北府城（今臺北市中正區）',
        oldNames: ['淡水縣', '新竹縣', '宜蘭縣', '基隆廳', '南雅廳'],
        countyIds: ['keelung', 'taipei', 'new-taipei', 'taoyuan', 'hsinchu-city', 'hsinchu-county', 'yilan'],
        countyMoiNames: ['基隆市', '臺北市', '新北市', '桃園市', '新竹市', '新竹縣', '宜蘭縣'],
        fillColor: '#CFDCD4',
        accentColor: '#234E3F',
        tagline: '全臺政治重心首度北移！首條鐵路、電燈與大稻埕茶金歲月齊放光芒',
        overview:
          '沈葆楨於 1875 年初設臺北府，劉銘傳建省後將實際省會設於臺北府城，下轄淡水、新竹、宜蘭三縣與基隆、南雅二廳。因為茶葉、樟腦與基隆煤礦帶來龐大稅收，讓台北一躍成為東亞最現代化的清代新興都市之一。',
        keyEvents: [
          '1884 年臺北府城（北門承恩門等五座城門）竣工。',
          '1891 年基隆至臺北鐵路通車，1893 年延至新竹，並於大稻埕設「電報學堂」與「西學堂」。',
        ],
        eraProducts: [
          { name: '大稻埕烏龍與包種茶', note: '大稻埕成為全臺茶葉精製中心，帶動台灣貿易順差。' },
          { name: '基隆八斗子官煤', note: '清廷率先引入西式機器開採的深井煤礦，供應南北洋輪船燃料。' },
          { name: '三角湧（三峽）藍染與樟腦', note: '撫墾局成立後，北部近山樟腦產量稱冠全球。' },
        ],
      },
      {
        id: 'taiwan-fu-central',
        eraId: 'qing-province',
        name: '臺灣府（中路省城規劃區）',
        englishName: 'Taiwan Prefecture (Central)',
        stampText: '中路',
        seat: '橋仔頭（今臺中市南區／中區一帶）',
        oldNames: ['臺灣縣（新設台中）', '彰化縣', '雲林縣', '苗栗縣', '埔里社廳'],
        countyIds: ['miaoli', 'taichung', 'changhua', 'nantou', 'yunlin'],
        countyMoiNames: ['苗栗縣', '臺中市', '彰化縣', '南投縣', '雲林縣'],
        fillColor: '#E6DBC6',
        accentColor: '#8B5D36',
        tagline: '「臺灣府」名北移台中！劉銘傳原擬將台灣首座現代省城建於中台灣中心',
        overview:
          '建省後清廷將原本位於台南的「臺灣府」名稱移給新設的中路府治（今台中市），下轄臺灣、彰化、雲林、苗栗四縣與埔里社廳，並由知府黃承乙動工興築「臺灣省城」（今台中公園僅存望月亭與北門樓）。後因繼任巡撫邵友濂考量經費，省會終留在台北。',
        keyEvents: [
          '1887 年新劃出苗栗縣與雲林縣，正式確立中台灣五縣市地理輪廓。',
          '1889 年動工興築「臺灣省城」，奠定日後台中市都市發展核心。',
        ],
        eraProducts: [
          { name: '苗栗出磺坑石油與樟腦', note: '後龍溪出磺坑於清末已是亞洲最早以機械鑽探的油井之一。' },
          { name: '鹿港米穀與彰化糖產', note: '濁水溪與烏溪灌區維持中台灣農業糧倉地位。' },
        ],
      },
      {
        id: 'tainan-fu',
        eraId: 'qing-province',
        name: '臺南府（含澎湖廳）',
        englishName: 'Tainan Prefecture & Penghu',
        stampText: '臺南',
        seat: '安平縣城（原臺灣府城・今臺南市）',
        oldNames: ['安平縣', '嘉義縣', '鳳山縣', '恆春縣', '澎湖廳'],
        countyIds: ['chiayi-city', 'chiayi-county', 'tainan', 'kaohsiung', 'pingtung', 'penghu'],
        countyMoiNames: ['嘉義市', '嘉義縣', '臺南市', '高雄市', '屏東縣', '澎湖縣'],
        fillColor: '#EAD5C6',
        accentColor: '#B84B2A',
        tagline: '「臺南」地名正式誕生！雖讓出省會地位，仍是糖業與南部重鎮',
        overview:
          '原「臺灣府」於 1887 年正式更名為「臺南府」，原臺灣縣改名「安平縣」，下轄安平、嘉義、鳳山、恆春四縣與澎湖廳。安平港與旗後（打狗）港對外貿易依舊活絡，並興建億載金城與旗後砲台守護海防。',
        keyEvents: [
          '1887 年「臺南」首度成為官方行政區名；「安平縣」成為府城首縣。',
          '1887–1889 年修築澎湖媽宮城（今澎湖古城）。',
        ],
        eraProducts: [
          { name: '安平與打狗蔗糖', note: '南部傳統糖廓出口英美商行，與北台茶葉並稱「南糖北茶」。' },
          { name: '阿里山早林木與樟腦', note: '嘉義山區伐木與林產集散開始萌芽。' },
        ],
      },
      {
        id: 'taitung-zhou',
        eraId: 'qing-province',
        name: '臺東直隸州（後山首度建置）',
        englishName: 'Taitung Direct-Rule Subprefecture',
        stampText: '臺東',
        seat: '水尾（今花蓮瑞穗）→ 卑南（今臺東市）',
        oldNames: ['卑南廳', '水尾', '花蓮港街', '成廣澳'],
        countyIds: ['hualien', 'taitung'],
        countyMoiNames: ['花蓮縣', '臺東縣'],
        fillColor: '#D5E2DA',
        accentColor: '#2B6156',
        tagline: '「臺東」之名初登歷史舞台！清廷首度將花東後山升格為直屬省政府的州級政區',
        overview:
          '將原本的卑南廳升格為與府平行的「臺東直隸州」，轄區涵蓋今日花蓮縣與臺東縣全境。初期擬設州治於花蓮水尾（瑞穗），後改設卑南（今台東市），並於花蓮港、成廣澳設立撫墾分局，開啟後山現代行政史。',
        keyEvents: [
          '1887 年設臺東直隸州，「臺東」正式成為官方地名。',
          '1895 年清代最後任州官胡傳（胡適之父）留下珍貴《臺東州采訪冊》。',
        ],
        eraProducts: [
          { name: '卑南與奇萊稻作拓墾', note: '卑南覓與花蓮平原逐步開鑿水圳引溪灌溉。' },
          { name: '後山藤編與採金', note: '花蓮立霧溪砂金與沿海原漢交易持續發展。' },
        ],
      },
      {
        id: 'qing-prov-fujian',
        eraId: 'qing-province',
        name: '福建省金門・連江',
        englishName: 'Kinmen & Matsu (Fujian Province)',
        stampText: '福建',
        seat: '金門通判／連江縣署',
        oldNames: ['金門廳（廈防同知）', '連江縣東湧'],
        countyIds: ['kinmen', 'lienchiang'],
        countyMoiNames: ['金門縣', '連江縣'],
        fillColor: '#E8E3D9',
        accentColor: '#766452',
        isOuterFujian: true,
        tagline: '台灣獨立建省後，金門與馬祖留歸福建省管轄，從此與台灣分屬不同省治',
        overview:
          '1885 年台灣單獨建省時，金門與馬祖列島仍留屬於福建省（分屬泉州府金門與福州府連江縣），1895 年乙未割臺亦未被納入條約範圍，因此在現代史上走出截然不同的制度軌跡。',
        keyEvents: [
          '1885 年閩台分省，金門與馬祖維持福建省建置。',
        ],
        eraProducts: [
          { name: '金門高粱早期旱作與閩東漁業', note: '旱地雜糧與沿海定置漁網維繫海島生計。' },
        ],
      },
    ],
  },
  {
    id: 'japanese-era',
    label: '日治五州三廳時期',
    shortLabel: '日治五州三廳',
    years: '1895–1945',
    systemTitle: '五州三廳（臺北・新竹・臺中・臺南・高雄州＋臺東・花蓮港・澎湖廳）',
    cartoucheTitle: '五州三廳全圖',
    subtitle: '臺灣史上首次以精密三角測量繪製《臺灣堡圖》，1920–1945 年「五州三廳」架構奠定現代縣市骨幹',
    overview:
      '日治初期歷經三縣三廳、二十廳與十二廳變革，並於 1904 年完成劃時代的《臺灣堡圖》與 1908 年縱貫鐵路全線通車。1920 年地方制度大改組為五州二廳，1926 年澎湖自高雄州分出成立澎湖廳，正式定型經典的「五州三廳」，成為戰後台灣縣市劃分最直接的基礎。',
    palette: {
      canvasBg: '#F4EFE4',
      borderColor: '#C4BBA9',
      inkColor: '#1E2A26',
      highlightColor: '#9E4229',
      gridColor: '#D6CFC0',
    },
    milestones: [
      { year: '1904', title: '出版近代測繪神圖《臺灣堡圖》', detail: '二萬分之一比例尺精密記錄全臺聚落、水田、鐵路與等高線，迄今仍可套疊現代街區。' },
      { year: '1908', title: '縱貫鐵路全線通車', detail: '基隆至高雄打狗南北串聯，台灣島內首度進入「一日生活圈」現代時間感。' },
      { year: '1920', title: '大正九年「五州二廳」大改制', detail: '廢廳改州與市郡街庄制；同時將打狗更名高雄、阿猴更名屏東、媽宮更名馬公。' },
      { year: '1926', title: '增設澎湖廳，確立「五州三廳」', detail: '澎湖自高雄州分出獨立設廳，五州三廳體制一直延續至 1945 年二戰結束。' },
    ],
    traceableMaps: [
      {
        title: '《臺灣堡圖》（二萬分之一明治版／大正版）',
        year: '1904 年（明治 37 年出版）',
        cartographer: '臺灣總督府臨時臺灣土地調查局',
        archive: '中央研究院「臺灣百年歷史地圖」（公開 WMTS 圖磚 JM20K_1904）',
        significance: '台灣第一套現代科學三角測量精確大比例尺地圖，細緻刻畫全島每條水圳、聚落與輕便軌道，為研究台灣百年地貌變遷的終極母圖。',
        referenceUrl: 'https://gissrv4.sinica.edu.tw/gis/twhgis.aspx',
        referenceLabel: '中研院「臺灣百年歷史地圖」系統',
      },
      {
        title: '《臺灣五州三廳管轄區域圖》（昭和時期官方行政圖）',
        year: '1926–1945 年（昭和年間）',
        cartographer: '臺灣總督府內務局／臺灣日日新報社附圖',
        archive: '國立臺灣圖書館「臺灣學數位圖書館」／Wikimedia Commons',
        significance: '清楚界定五州三廳及州下各郡、市、街、庄界線，並標示縱貫線、東線鐵道、製糖會社輕鐵與林業鐵路網。',
        referenceUrl: 'https://commons.wikimedia.org/wiki/File:Taiwan_Japan.svg',
        referenceLabel: 'Wikimedia Commons 行政區劃圖',
      },
    ],
    overlayCaption: '1908 縱貫鐵路全線與臺東線窄軌鐵道（五州三廳時代動脈）',
    overlayPoints: [
      { name: '臺北市（州廳所在地）', subLabel: '總督府・大稻埕', x: 367, y: 41, kind: 'capital', align: 'left' },
      { name: '基隆港', subLabel: '縱貫線起點', x: 393, y: 33, kind: 'port' },
      { name: '新竹驛', subLabel: '1913 巴洛克站體', x: 271, y: 93, kind: 'landmark' },
      { name: '臺中驛', subLabel: '1908 縱貫線通車慶典', x: 248, y: 192, kind: 'capital' },
      { name: '嘉義・阿里山林鐵', subLabel: '1912 通車二萬坪', x: 191, y: 321, kind: 'landmark' },
      { name: '臺南驛', subLabel: '州廳所在地', x: 162, y: 390, kind: 'capital' },
      { name: '高雄港（打狗）', subLabel: '南進工業港埠', x: 174, y: 465, kind: 'port' },
      { name: '花蓮港・臺東線', subLabel: '1926 花東全通', x: 372, y: 236, kind: 'port' },
    ],
    regions: [
      {
        id: 'taiheki-shu',
        eraId: 'japanese-era',
        name: '臺北州',
        englishName: 'Taihoku Prefecture',
        stampText: '北州',
        seat: '臺北市（下轄臺北・基隆・宜蘭 3 市及 9 郡）',
        oldNames: ['臺北市', '基隆市', '宜蘭市', '七星郡', '淡水郡', '羅東郡'],
        countyIds: ['keelung', 'taipei', 'new-taipei', 'yilan'],
        countyMoiNames: ['基隆市', '臺北市', '新北市', '宜蘭縣'],
        fillColor: '#D4E0DA',
        accentColor: '#234E3F',
        tagline: '總督府、基隆築港、太平山林場與大稻埕茶香共構的北台灣核心州份',
        overview:
          '涵蓋今北北基與宜蘭縣。此時期完成基隆築港與宜蘭線鐵路通車（1924），羅東成為台灣三大林場之一「太平山林場」的木材集散基地，陽明山草山與北投溫泉發展為著名療養遊憩地。',
        keyEvents: [
          '1919 年總督府廳舍（今總統府）落成；1924 年宜蘭線鐵路全通，打破蘭陽百年孤立。',
          '1935 年「始政四十周年記念臺灣博覽會」於台北盛大舉行，留下大批現代建築。',
        ],
        eraProducts: [
          { name: '文山包種茶與北投窯業', note: '大稻埕茶商行遍及南洋，北投窯燒供應高檔陶瓷。' },
          { name: '太平山紅檜與羅東木業', note: '羅東林業文化園區即當年貯木池與森林鐵路終點。' },
          { name: '金瓜石與九份金銅礦', note: '瑞芳礦山產量曾高居東亞第一，造就黃金小鎮傳奇。' },
        ],
      },
      {
        id: 'shinchiku-shu',
        eraId: 'japanese-era',
        name: '新竹州',
        englishName: 'Shinchiku Prefecture',
        stampText: '竹州',
        seat: '新竹市（下轄新竹市及 8 郡，含桃園與苗栗）',
        oldNames: ['新竹郡', '桃園郡', '大溪郡', '苗栗郡', '大湖郡'],
        countyIds: ['taoyuan', 'hsinchu-city', 'hsinchu-county', 'miaoli'],
        countyMoiNames: ['桃園市', '新竹市', '新竹縣', '苗栗縣'],
        fillColor: '#E5DDD0',
        accentColor: '#6D543D',
        tagline: '桃園大圳、新竹天然氣玻璃與三義木雕油桐林業的桃竹苗共同體',
        overview:
          '統轄今日桃竹苗四縣市。1924 年桃園大圳完工，把台地「看天田」變為穩定高產稻區；新竹利用天然氣與矽砂開創台灣玻璃工業，苗栗公館出磺坑石油與樟腦亦達到全盛。',
        keyEvents: [
          '1924 年「桃園大圳」通水，大幅提升北台灣稻穀收成。',
          '1938 年新竹天然氣研究所與玻璃工廠奠定風城近代工業基因。',
        ],
        eraProducts: [
          { name: '新竹玻璃與椪風茶（東方美人）', note: '北埔、峨眉茶葉外銷歐洲深受維多利亞女王青睞。' },
          { name: '桃園蓬萊米與大溪木藝', note: '大圳通水後桃竹苗成為北台灣重要產米區。' },
        ],
      },
      {
        id: 'taichu-shu',
        eraId: 'japanese-era',
        name: '臺中州',
        englishName: 'Taichū Prefecture',
        stampText: '中州',
        seat: '臺中市（下轄臺中・彰化 2 市及 11 郡）',
        oldNames: ['臺中市', '彰化市', '大甲郡', '員林郡', '新高郡', '能高郡'],
        countyIds: ['taichung', 'changhua', 'nantou'],
        countyMoiNames: ['臺中市', '彰化縣', '南投縣'],
        fillColor: '#EAE0CC',
        accentColor: '#915730',
        tagline: '「台灣小京都」棋盤街廓、日月潭水力發電與八仙山林場的黃金年代',
        overview:
          '涵蓋今台中、彰化與南投。台中經市區改正成為棋盤整齊的綠川柳川水岸城市，太陽餅等中部茶點工藝在此時期發揚；1934 年「日月潭第一發電所」完工，使台灣正式跨入工業化電力時代，並於魚池引種阿薩姆紅茶。',
        keyEvents: [
          '1917 年「臺中驛」落成；1922 年海岸線（海線鐵路）通車並建造彰化扇形車庫。',
          '1934 年日月潭水力發電廠峻工，成為當時亞洲最大電廠之一。',
        ],
        eraProducts: [
          { name: '日月潭阿薩姆紅茶（御用名茶）', note: '新井耕吉郎等技師於魚池試驗成功，外銷倫敦茶拍市場。' },
          { name: '中部漢餅與彰化香蕉', note: '員林與台中山麓香蕉透過鐵道北運基隆銷往日本。' },
        ],
      },
      {
        id: 'tainan-shu',
        eraId: 'japanese-era',
        name: '臺南州',
        englishName: 'Tainan Prefecture',
        stampText: '南州',
        seat: '臺南市（下轄臺南・嘉義 2 市及 10 郡）',
        oldNames: ['臺南市', '嘉義市', '虎尾郡', '北港郡', '新營郡', '曾文郡'],
        countyIds: ['yunlin', 'chiayi-city', 'chiayi-county', 'tainan'],
        countyMoiNames: ['雲林縣', '嘉義市', '嘉義縣', '臺南市'],
        fillColor: '#EBD7C7',
        accentColor: '#B54B2B',
        tagline: '嘉南大圳潤澤十五萬甲沃野、糖業鐵路密布與阿里山森林鐵道木都傳奇',
        overview:
          '統轄今日雲林、嘉義縣市與臺南市，人口為五州之冠。1930 年八田與一設計的「嘉南大圳與烏山頭水庫」完工，徹底把乾旱看天田轉化為全臺最大糧倉；虎尾、新營與麻豆林立大型製糖會社，嘉義則因阿里山森鐵通車成為「木都」。',
        keyEvents: [
          '1912 年阿里山森林鐵路通車，嘉義檜木製材廠林立。',
          '1930 年嘉南大圳竣工，實施「三年輪作制」（水稻、甘蔗、雜糧）造就農業奇蹟。',
        ],
        eraProducts: [
          { name: '阿里山紅檜與扁柏', note: '嘉義成為台灣三大林場木材加工與輸出總部。' },
          { name: '糖業王國與嘉南大圳蓬萊米', note: '虎尾、北港、新營與善化糖廠五分車軌道密如蛛網。' },
        ],
      },
      {
        id: 'takao-shu',
        eraId: 'japanese-era',
        name: '高雄州',
        englishName: 'Takao Prefecture',
        stampText: '高州',
        seat: '高雄市（下轄高雄・屏東 2 市及 7 郡）',
        oldNames: ['高雄市', '屏東市', '鳳山郡', '旗山郡', '東港郡', '恆春郡'],
        countyIds: ['kaohsiung', 'pingtung'],
        countyMoiNames: ['高雄市', '屏東縣'],
        fillColor: '#D6E1E6',
        accentColor: '#2B5B73',
        tagline: '打狗築港蛻變為「高雄州」，下淡水溪鐵橋接起南台灣熱帶果園與重工業港埠',
        overview:
          '1920 年取「打狗」日語諧音正式改名「高雄」，1926 年澎湖劃出後專轄高屏地區。高雄港歷經三期築港成為南部最重要輸出港，同時興建高雄州廳、下淡水溪鐵橋（當時東亞最長鐵橋），旗山香蕉、鳳梨罐頭與屏東製糖興盛一時。',
        keyEvents: [
          '1914 年「下淡水溪鐵橋」（今高屏舊鐵橋）通車，連接屏東平原與高雄港。',
          '1930 年代後期高雄展開臨海工業區與煉鋁、水泥、造船重工業建設。',
        ],
        eraProducts: [
          { name: '旗山香蕉與鳳梨罐頭', note: '大樹與鳳山鳳梨罐頭產量曾高居世界前茅，經高雄港輸往歐亞。' },
          { name: '高雄港遠洋鰹鮪漁業', note: '鼓山哈瑪星成為南台灣現代遠洋漁業基地。' },
        ],
      },
      {
        id: 'karenko-cho',
        eraId: 'japanese-era',
        name: '花蓮港廳',
        englishName: 'Karenkō Prefecture',
        stampText: '花廳',
        seat: '花蓮港市（今花蓮市）',
        oldNames: ['花蓮港街', '吉野村（吉安）', '豐田村', '林田村', '玉里郡'],
        countyIds: ['hualien'],
        countyMoiNames: ['花蓮縣'],
        fillColor: '#D2E2DF',
        accentColor: '#2A6068',
        tagline: '吉野移民村稻浪、花蓮港開築與太魯閣峽谷開鑿的東部新門戶',
        overview:
          '1909 年自臺東廳析出成立「花蓮港廳」，也是台灣當時唯一同時規劃大型日本官營農業移民村（吉野、豐田、林田）的地區。1926 年臺東線鐵路全線通車、1939 年花蓮港築港完工，從此大幅打破花蓮陸上交通阻隔。',
        keyEvents: [
          '1910–1917 年闢建吉野、豐田、林田三大官營移民村，至今留有慶修院與棋盤農路。',
          '1932 年蘇花臨海道路（蘇花公路前身）通車、1939 年花蓮港開港。',
        ],
        eraProducts: [
          { name: '吉野一號稻米與花蓮薯', note: '日本清酒愛用之吉野米於花蓮廣為種植，「餡子芋」花蓮薯亦創始於大正年間。' },
          { name: '壽豐甘蔗與木瓜溪林產', note: '花蓮糖廠（光復）與林田山林業相繼開發。' },
        ],
      },
      {
        id: 'taito-cho',
        eraId: 'japanese-era',
        name: '臺東廳',
        englishName: 'Taitō Prefecture',
        stampText: '東廳',
        seat: '臺東街（今臺東市）',
        oldNames: ['臺東郡', '關山郡', '新港郡（成功）', '紅頭嶼（蘭嶼）'],
        countyIds: ['taitung'],
        countyMoiNames: ['臺東縣'],
        fillColor: '#D8E4D3',
        accentColor: '#3B6E4C',
        tagline: '卑南大圳、新港漁港（成功）鏢旗魚與池上縱谷米倉成形',
        overview:
          '日治初期仍管轄整個花東，1909 年花蓮分出後專轄今台東縣（含綠島與紅頭嶼）。此時期興修卑南大圳、開通南迴公路雛形與池上開墾，新港漁港（今成功）引入日本鏢旗魚技法並留存至今。',
        keyEvents: [
          '1926 年「臺東線鐵路」（花蓮—臺東）全線通車，縱谷物產得以暢通集散。',
          '1932 年新港漁港（成功）完成，開啟東部白肉旗魚漁業。',
        ],
        eraProducts: [
          { name: '新港（成功）鏢旗魚與柴魚', note: '日治時期引進的傳統鏢刺法與柴魚加工工藝延續至今。' },
          { name: '池上與關山縱谷好米', note: '大坡池與卑南溪上游水利完善後，縱谷米品質名揚全島。' },
        ],
      },
      {
        id: 'hoko-cho',
        eraId: 'japanese-era',
        name: '澎湖廳',
        englishName: 'Hōko Prefecture',
        stampText: '澎廳',
        seat: '馬公街（1920 年自媽宮更名「馬公」）',
        oldNames: ['馬公要港部', '漁翁島燈塔', '望安庄'],
        countyIds: ['penghu'],
        countyMoiNames: ['澎湖縣'],
        fillColor: '#CFE2E7',
        accentColor: '#1E6B7B',
        tagline: '1920 年正式更名「馬公」，1926 年重設獨立「澎湖廳」並列五州三廳',
        overview:
          '澎湖群島於 1920 年一度改為高雄州澎湖郡，並將清代「媽宮」改名為「馬公」；1926 年因地理位置與海防重要，再度獨立升格為「澎湖廳」，設馬公要港部與現代港埠。',
        keyEvents: [
          '1920 年定名「馬公」；1926 年脫離高雄州成為獨立「澎湖廳」。',
        ],
        eraProducts: [
          { name: '馬公水產加工與黑糖糕雛形', note: '沖繩料理職人與澎湖本地糕餅師交流，孕育後來聞名的澎湖黑糖糕。' },
        ],
      },
      {
        id: 'roc-fujian-islands',
        eraId: 'japanese-era',
        name: '福建省金門・連江（中華民國）',
        englishName: 'Kinmen & Matsu (Republic of China)',
        stampText: '閩省',
        seat: '金門縣（1915 設縣）／連江縣',
        oldNames: ['金門縣（思明縣析出）', '連江縣馬祖列島'],
        countyIds: ['kinmen', 'lienchiang'],
        countyMoiNames: ['金門縣', '連江縣'],
        fillColor: '#E7E1D6',
        accentColor: '#766452',
        isOuterFujian: true,
        tagline: '1915 年金門正式獨立設縣；未隨 1895 馬關條約割讓，仍屬中華民國福建省',
        overview:
          '金門與馬祖不屬於日本統治的「臺灣五州三廳」版圖。1915 年民國政府將金門從思明縣析出正式設立「金門縣」，南洋僑匯於此時期紛紛回鄉興建水頭洋樓與番仔樓；馬祖列島亦持續為福建省連江、長樂沿海漁村。',
        keyEvents: [
          '1915 年「金門縣」正式建縣；水頭聚落得月樓建於 1931 年。',
          '1937–1945 年金門曾於抗戰期間遭日軍占領八年。',
        ],
        eraProducts: [
          { name: '南洋僑匯與閩南洋樓建築', note: '金門鄉親赴南洋經商匯款返鄉，塑造獨特中西合璧洋樓風貌。' },
        ],
      },
    ],
  },
];

export const HISTORICAL_ERA_MAP: Record<HistoricalEraId, HistoricalEraProfile> = Object.fromEntries(
  HISTORICAL_ERAS.map((era) => [era.id, era])
) as Record<HistoricalEraId, HistoricalEraProfile>;

export interface CountyHistoricalLineageItem {
  eraId: HistoricalEraId;
  eraShortLabel: string;
  years: string;
  regionId: string;
  regionName: string;
}

export function getCountyHistoricalLineage(countyId: string): CountyHistoricalLineageItem[] {
  const lineage: CountyHistoricalLineageItem[] = [];
  for (const era of HISTORICAL_ERAS) {
    const matchedRegions = era.regions.filter((r) => r.countyIds.includes(countyId));
    for (const matched of matchedRegions) {
      lineage.push({
        eraId: era.id,
        eraShortLabel: era.shortLabel,
        years: era.years,
        regionId: matched.id,
        regionName: matched.name,
      });
    }
  }
  return lineage;
}
