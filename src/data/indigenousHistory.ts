import type { HistoricalEraId } from './historicalMeta';

export type ArchiveImageCategory =
  | '古畫與版畫'
  | '歷史寫真'
  | '番契與古文書'
  | '古地圖考據';

export interface IndigenousArchiveImage {
  id: string;
  fileName: string;
  width: number;
  height: number;
  thumbWidth: number;
  thumbHeight: number;
  title: string;
  year: string;
  creator: string;
  archive: string;
  license: 'Public Domain';
  commonsUrl: string;
  category: ArchiveImageCategory;
  peoples: string[];
  eraIds: HistoricalEraId[];
  regionIds: string[];
  countyIds: string[];
  shortCaption: string;
  historicalContext: string;
  terroirNote: string;
}

export interface CountyIndigenousProfile {
  peoples: string[];
  heritageHeadline: string;
  culturalMemory: string;
  terroirItems: { name: string; note: string }[];
  featuredImageIds: string[];
}

export function resolvePublicAsset(relativePath: string): string {
  return `${import.meta.env.BASE_URL}${relativePath.replace(/^\/+/, '')}`;
}

export function getArchiveImageSrc(image: IndigenousArchiveImage): string {
  return resolvePublicAsset(`images/indigenous/${image.fileName}`);
}

export function getArchiveImageThumbSrc(image: IndigenousArchiveImage): string {
  return resolvePublicAsset(`images/indigenous/thumbs/${image.fileName}`);
}

const preloadedArchiveSrcs = new Set<string>();

export function preloadArchiveImage(image: IndigenousArchiveImage): void {
  if (typeof window === 'undefined') return;
  const src = getArchiveImageSrc(image);
  if (preloadedArchiveSrcs.has(src)) return;
  preloadedArchiveSrcs.add(src);
  const img = new Image();
  img.decoding = 'async';
  img.src = src;
}

export const ARCHIVE_CATEGORY_TABS: ('全部' | ArchiveImageCategory)[] = [
  '全部',
  '古畫與版畫',
  '歷史寫真',
  '番契與古文書',
  '古地圖考據',
];

export const INDIGENOUS_ARCHIVE_IMAGES: IndigenousArchiveImage[] = [
  {
    id: 'dutch-1640-formosa-map',
    fileName: 'dutch-1640-formosa-map.webp',
    width: 1280,
    height: 884,
    thumbWidth: 640,
    thumbHeight: 442,
    title: '《福爾摩沙島與漁翁島圖》17 世紀荷蘭早期手繪海圖',
    year: '約 1640 年',
    creator: '荷蘭東印度公司（VOC）航海測繪師',
    archive: '荷蘭國家檔案館 / Wikimedia Commons',
    license: 'Public Domain',
    commonsUrl:
      'https://commons.wikimedia.org/wiki/File:1640_Map_of_Formosa-Taiwan_by_Dutch_%E8%8D%B7%E8%98%AD%E4%BA%BA%E6%89%80%E7%B9%AA%E7%A6%8F%E7%88%BE%E6%91%A9%E6%B2%99-%E8%87%BA%E7%81%A3.jpg',
    category: '古地圖考據',
    peoples: ['西拉雅族', '拍瀑拉族（大肚王國）', '凱達格蘭族', '卑南族'],
    eraIds: ['austronesian', 'dutch-spanish'],
    regionIds: ['austro-south-plains', 'austro-central-plains', 'voc-tayouan', 'midag-plains'],
    countyIds: ['tainan', 'taichung', 'changhua', 'penghu'],
    shortCaption: '大員開港初期繪製的全島海圖，詳實標註西部原住民村社聚落位置與內海航道。',
    historicalContext:
      '這幅珍貴的 17 世紀荷蘭手繪海圖，反映荷蘭人剛進駐大員、陸續北上與中部「大肚王國」及南部西拉雅各社接觸時的地理認知。圖面清楚描繪台江內海、大員沙洲、中部平原鹿場及西部河川出口周邊的原住民族聚落位置，是研究 1640 年代前台灣西部南島村社分布的重要空間座標。',
    terroirNote: '大員商館時期以鹿皮、鹿脯與早期糖米貿易為主，荷人透過贌社向原住民收購每年數萬張梅花鹿皮。',
  },
  {
    id: 'dapper-1670-formosa-natives',
    fileName: 'dapper-1670-formosa-natives.webp',
    width: 1181,
    height: 1683,
    thumbWidth: 640,
    thumbHeight: 912,
    title: '奧爾費特・達佩爾《荷使初訪記》福爾摩沙原住民銅版畫',
    year: '1670 年出版（反映 1624–1662 荷治紀錄）',
    creator: 'Olfert Dapper（據荷蘭駐臺商館與傳教士史料繪製）',
    archive: '荷蘭奈梅亨拉德伯德大學圖書館 / Wikimedia Commons',
    license: 'Public Domain',
    commonsUrl:
      'https://commons.wikimedia.org/wiki/File:Dapper_-_1670_-_Gedenkwaerdig_bedryf_-_UB_Radboud_Uni_Nijmegen_-_180148540_042.jpg',
    category: '古畫與版畫',
    peoples: ['西拉雅族', '中部平埔族群'],
    eraIds: ['austronesian', 'dutch-spanish'],
    regionIds: ['austro-south-plains', 'voc-tayouan', 'midag-plains'],
    countyIds: ['tainan', 'chiayi-county', 'kaohsiung'],
    shortCaption: '17 世紀歐洲出版品中最具代表性的臺灣原住民狩獵、矛矢與服飾銅版畫圖像。',
    historicalContext:
      '荷蘭學者達佩爾依據 1620 至 1660 年代駐臺牧師甘治士（Georgius Candidius）等人的田野報告，於阿姆斯特丹出版附有細膩銅版插畫的歷史著作。雖然畫風帶有 17 世紀歐洲古典版畫的想像筆觸，卻忠實轉譯了當時歐洲人眼中的平埔勇士持長矛、弓箭馳騁原野與聚落生活樣貌。',
    terroirNote: '圖中呈現的長矛與弓箭是西部平原圍獵梅花鹿的核心工具，鹿肉製成鹿脯、鹿筋供漢商外銷。',
  },
  {
    id: 'blaeu-tayouan-zeelandia',
    fileName: 'blaeu-tayouan-zeelandia.webp',
    width: 1600,
    height: 1022,
    thumbWidth: 640,
    thumbHeight: 409,
    title: '《布勞輿圖集》大員熱蘭遮城與台江內海鳥瞰水彩畫',
    year: '約 1650–1665 年',
    creator: 'Joan Blaeu / Johannes Vingboons 繪圖坊',
    archive: '奧地利國家圖書館（Atlas Blaeu-Van der Hem）/ Wikimedia Commons',
    license: 'Public Domain',
    commonsUrl: 'https://commons.wikimedia.org/wiki/File:Atlas_Blaeu-Van_der_Hem_-_Taioan.jpg',
    category: '古地圖考據',
    peoples: ['西拉雅族（新港・蕭壠・麻豆・目加溜灣）'],
    eraIds: ['dutch-spanish', 'ming-zheng'],
    regionIds: ['voc-tayouan', 'chengtian-fu'],
    countyIds: ['tainan'],
    shortCaption: '細緻描繪大員沙洲、熱蘭遮城與鄰近西拉雅村社往來的「地方會議」起點水域。',
    historicalContext:
      '1636 年荷蘭人與麻豆社、新港社簽訂和約後，將大員與赤崁周邊建構成東亞貿易要衝，並自 1644 年起定期在赤崁與大員召開「地方會議（Landdag）」，邀集南、北、淡水、卑南四路原住民頭目與長老出席，確立政治結盟與藤杖象徵體系。',
    terroirNote: '台江內海的漁撈、新港社蔗作與赤崁漢原交易市集，孕育出台南早期府城物產雛形。',
  },
  {
    id: 'kangxi-taiwan-map-detail',
    fileName: 'kangxi-taiwan-map-detail.webp',
    width: 531,
    height: 410,
    thumbWidth: 531,
    thumbHeight: 410,
    title: '《康熙臺灣輿圖》局部古繪山川與番社聚落',
    year: '約 1699–1704 年',
    creator: '清代福建臺灣府畫師團隊',
    archive: '國立臺灣博物館國寶典藏 / Wikimedia Commons',
    license: 'Public Domain',
    commonsUrl: 'https://commons.wikimedia.org/wiki/File:%E5%BA%B7%E7%86%99%E8%87%BA%E7%81%A3%E8%BC%BF%E5%9C%96.jpg',
    category: '古地圖考據',
    peoples: ['平埔諸族', '邵族（水沙連）', '阿美族', '卑南族'],
    eraIds: ['ming-zheng', 'qing-early'],
    regionIds: ['qing-taiwan-county', 'qing-zhuluo-north', 'qing-boundary-east', 'tianxing-zhou'],
    countyIds: ['tainan', 'chiayi-county', 'changhua', 'nantou'],
    shortCaption: '台灣現存最早單幅山水設色輿圖局部，清楚標記清初平埔番社、渡口與「內山」邊界。',
    historicalContext:
      '《康熙臺灣輿圖》以青綠山水長卷視角，詳實繪製清初臺灣府治至南北各處的官署、塘汛、漢人聚落與數十座原住民「番社」。對於尚未設治的中央山脈內山（如水沙連）與後山，畫師則以重巒疊嶂與雲嵐示意，反映清初「重前山、隔內山」的地理認識。',
    terroirNote: '圖中所標示之社商貿易據點與水沙連山麓，見證清初內山鹿產、藤料與野生茶芽的外流。',
  },
  {
    id: 'sinkan-manuscript-1754',
    fileName: 'sinkan-manuscript-1754.webp',
    width: 1600,
    height: 1102,
    thumbWidth: 640,
    thumbHeight: 441,
    title: '清乾隆十九年（1754）《新港文書》西拉雅羅馬字雙語番契',
    year: '1754 年（乾隆十九年）',
    creator: '新港社西拉雅族人與漢人立契人',
    archive: '公眾領域古文書典藏 / Wikimedia Commons',
    license: 'Public Domain',
    commonsUrl: 'https://commons.wikimedia.org/wiki/File:Sinckan_Manuscripts_1754.jpg',
    category: '番契與古文書',
    peoples: ['西拉雅族'],
    eraIds: ['dutch-spanish', 'qing-early'],
    regionIds: ['voc-tayouan', 'qing-taiwan-county', 'qing-fengshan'],
    countyIds: ['tainan', 'kaohsiung'],
    shortCaption: '左側為漢字、右側為荷治時期遺留的西拉雅語羅馬拼音，見證平埔族群跨越百年的文字記憶。',
    historicalContext:
      '荷蘭駐臺傳教士於 17 世紀在新港社開辦學校，以拉丁字母拼寫西拉雅語並翻譯《馬太福音》。即使荷蘭人離開台灣超過百年，西拉雅、卓猴與麻豆等社族人依然將這套拼寫法代代相傳，用於清代與漢人簽訂典當、借貸與土地租買契約（稱為「番仔契」或《新港文書》），直到 19 世紀初仍有實物傳世。',
    terroirNote: '契約詳載蔗園、水田與魚塭四至界線，反映南部平埔聚落在清代從獵場轉向水田定耕的土地變遷。',
  },
  {
    id: 'han-indigenous-contract-1860',
    fileName: 'han-indigenous-contract-1860.webp',
    width: 1280,
    height: 1693,
    thumbWidth: 640,
    thumbHeight: 847,
    title: '清咸豐十年（1860）原漢土地開墾與番大租契約古文書',
    year: '1860 年（咸豐十年）',
    creator: '清代臺灣地方社丁與漢墾戶',
    archive: '古文書典藏 / Wikimedia Commons',
    license: 'Public Domain',
    commonsUrl:
      'https://commons.wikimedia.org/wiki/File:Contract_between_Han_Chinese_people_and_the_aborigines_in_Taiwan_1860.jpg',
    category: '番契與古文書',
    peoples: ['拍瀑拉族', '巴宰族', '道卡斯族', '凱達格蘭族'],
    eraIds: ['qing-early'],
    regionIds: ['qing-zhuluo-north', 'qing-boundary-east'],
    countyIds: ['taichung', 'changhua', 'miaoli', 'hsinchu-county', 'taipei', 'new-taipei'],
    shortCaption: '記錄清中葉以後平埔族業主與漢人墾戶之間的「贌耕」、「永耕」與番大租納穀約定。',
    historicalContext:
      '隨著康熙至咸豐年間漢人移民大量湧入中北部平原與近山淺山，清廷雖設有「土牛紅線」番界，卻仍透過「給墾」、「番大租」等契約形式，由原住民社主將草地山林租予漢農開墾並每年收取租穀。這類契約呈現原住民族並非單純被動退讓，而是曾深度參與清代台灣地權與水利談判的歷史實況。',
    terroirNote: '「番大租」租穀多以在來稻穀、水圳灌溉分水權與山產折算，塑造今日中台灣米倉地景。',
  },
  {
    id: 'rover-expedition-1867',
    fileName: 'rover-expedition-1867.webp',
    width: 1358,
    height: 1024,
    thumbWidth: 640,
    thumbHeight: 483,
    title: '1867 年羅妹號事件（Rover Incident）美軍登陸瑯嶠歷史圖像',
    year: '1867 年',
    creator: '19 世紀美國新聞銅版畫史料',
    archive: '公眾領域新聞圖錄 / Wikimedia Commons',
    license: 'Public Domain',
    commonsUrl: 'https://commons.wikimedia.org/wiki/File:Formosa_Expedition_1867.jpg',
    category: '古畫與版畫',
    peoples: ['斯卡羅族（瑯嶠十八社）', '排灣族'],
    eraIds: ['qing-early'],
    regionIds: ['qing-fengshan', 'qing-boundary-east'],
    countyIds: ['pingtung', 'taitung'],
    shortCaption: '記錄 1867 年美艦於恆春半島龜仔角與瑯嶠原住民交戰，最終促成李仙得與卓杞篤締結南岬之盟。',
    historicalContext:
      '1867 年美國商船「羅妹號」（Rover）於恆春半島七星岩觸礁，船員誤闖龜仔角社（排灣／斯卡羅聯盟領域）遭殺害。美軍遠征失利後，美國駐廈門領事李仙得親自南下，與瑯嶠十八社大頭目卓杞篤（Tauketok）進行對等外交談判並簽訂口頭協議「南岬之盟」，成為台灣原住民政權直接簽署國際外交條約的經典歷史事件。',
    terroirNote: '瑯嶠半島山海險峻，部落掌握恆春沿岸漁獵、樟木與瓊麻原野，具備高度自主防衛能力。',
  },
  {
    id: 'mudan-incident-1874',
    fileName: 'mudan-incident-1874.webp',
    width: 1600,
    height: 816,
    thumbWidth: 640,
    thumbHeight: 327,
    title: '1874 年牡丹社事件：日本陸軍與瑯嶠各社頭目會見歷史寫真',
    year: '1874 年（明治七年 / 同治十三年）',
    creator: '隨軍攝影師松崎晉二',
    archive: '日本公眾領域史料 / Wikimedia Commons',
    license: 'Public Domain',
    commonsUrl: 'https://commons.wikimedia.org/wiki/File:TaiwanShuppei.jpg',
    category: '歷史寫真',
    peoples: ['排灣族（牡丹社・高士佛社・龜仔角社）', '斯卡羅族'],
    eraIds: ['qing-early', 'qing-province'],
    regionIds: ['qing-fengshan', 'tainan-fu'],
    countyIds: ['pingtung'],
    shortCaption: '1874 年石門之役後於龜山營地拍攝之歷史合照，直接撼動清廷廢除禁令改行「開山撫番」。',
    historicalContext:
      '1871 年琉球宮古島船員因海難漂流至屏東滿州八瑤灣，誤入牡丹社、高士佛社領域引發「八瑤灣事件」；1874 年日本以此出兵攻打石門，牡丹社頭目阿祿古父子率族人死守險隘壯烈犧牲。此役使清廷驚覺「番界」不可再視為化外之地，遂派沈葆楨來臺設恆春縣城，並開通北、中、南三路越嶺古道。',
    terroirNote: '事件後恆春與牡丹周邊興建砲台與撫墾據點，推動南台灣深山林產、藥草與山蘇採集接觸。',
  },
  {
    id: 'torii-kaliwan-kavalan',
    fileName: 'torii-kaliwan-kavalan.webp',
    width: 1280,
    height: 975,
    thumbWidth: 640,
    thumbHeight: 488,
    title: '鳥居龍藏攝影：花蓮加禮宛社噶瑪蘭族人傳統服飾寫真',
    year: '1896–1900 年',
    creator: '人類學者鳥居龍藏（Torii Ryūzō）',
    archive: '東京大學綜合研究博物館數位典藏 / Wikimedia Commons',
    license: 'Public Domain',
    commonsUrl:
      'https://commons.wikimedia.org/wiki/File:%E9%B3%A5%E5%B1%85%E9%BE%8D%E8%97%8F%E6%89%80%E6%94%9D%E5%8A%A0%E7%A6%AE%E5%AE%9B%E5%99%B6%E7%91%AA%E8%98%AD%E6%97%8F%E4%BA%BA.jpg',
    category: '歷史寫真',
    peoples: ['噶瑪蘭族', '撒奇萊雅族'],
    eraIds: ['qing-province', 'japanese-era'],
    regionIds: ['taitung-zhou', 'karenko-cho', 'austro-east-coast-valley'],
    countyIds: ['hualien', 'yilan'],
    shortCaption: '記錄自宜蘭南遷花蓮奇萊平原的加禮宛噶瑪蘭人容貌與織品衣飾，呼應 1878 年加禮宛事件歷史。',
    historicalContext:
      '原居宜蘭平原的噶瑪蘭族在清代漢人入墾後，部分族人於 1840 年代乘舟南遷花蓮美崙溪畔建立加禮宛大社。1878 年，因清廷撫墾駐軍逼迫與土地衝突，噶瑪蘭族聯合奇萊平原的撒奇萊雅族發起「加禮宛事件」抗清；戰敗後撒奇萊雅族被迫隱身阿美族聚落百年，直到 2007 年才重新正名，噶瑪蘭族亦於 2002 年恢復法定原住民身分。',
    terroirNote: '噶瑪蘭族精於「香蕉絲（Lala）織布」工藝與潮間帶海菜漁撈，南遷後仍於花蓮新社延續至今。',
  },
  {
    id: 'torii-atayal-tattooed-woman',
    fileName: 'torii-atayal-tattooed-woman.webp',
    width: 973,
    height: 1280,
    thumbWidth: 640,
    thumbHeight: 842,
    title: '鳥居龍藏攝影：泰雅族文面女性（Ptasan）與傳統貝飾寫真',
    year: '1896–1900 年',
    creator: '人類學者鳥居龍藏（Torii Ryūzō）',
    archive: '東京大學綜合研究博物館數位典藏 / Wikimedia Commons',
    license: 'Public Domain',
    commonsUrl:
      'https://commons.wikimedia.org/wiki/File:%E9%B3%A5%E5%B1%85%E9%BE%8D%E8%97%8F%E6%89%80%E6%94%9D%E7%B4%8B%E9%9D%A2%E6%B3%B0%E9%9B%85%E6%97%8F%E5%A5%B3%E4%BA%BA.jpg',
    category: '歷史寫真',
    peoples: ['泰雅族', '賽德克族', '太魯閣族'],
    eraIds: ['austronesian', 'qing-province', 'japanese-era'],
    regionIds: ['austro-north-highlands', 'taiheki-shu', 'shinchiku-shu', 'taichu-shu'],
    countyIds: ['new-taipei', 'taoyuan', 'hsinchu-county', 'miaoli', 'taichung', 'yilan', 'nantou'],
    shortCaption: '極為珍貴的 19 世紀末泰雅女性面紋（Ptasan）原版玻璃乾版攝影，展現女子精熟織藝的成人印記。',
    historicalContext:
      '在泰雅、賽德克與太魯閣族群文化中，文面（Ptasan）並非裝飾，而是通過部落審核、女子熟習苧麻織布與耕作、男子負起守護族人責任後的神聖成年認證，更是死後通過「彩虹橋（Hakaw Utux）」與祖靈相認的唯一印記。日治時期總督府於 1913 年起嚴厲禁止文面並推進山林隘勇線，使此類百年影像成為極其稀有的文化證物。',
    terroirNote: '泰雅女性以自種苧麻剝絲、薯榔染赤褐，搭配菱形織紋製成負重背袋與禮服，與高山小米農事緊密相扣。',
  },
  {
    id: 'plains-aborigines-1900',
    fileName: 'plains-aborigines-1900.webp',
    width: 959,
    height: 1273,
    thumbWidth: 640,
    thumbHeight: 850,
    title: '約 1900 年臺灣淺山平埔族群（六龜里・大武壠系）家族寫真',
    year: '約 1898–1905 年',
    creator: '日治初期人類學調查攝影（東京帝國大學典藏）',
    archive: '東京大學數位檔案 / Wikimedia Commons',
    license: 'Public Domain',
    commonsUrl: 'https://commons.wikimedia.org/wiki/File:Plains_aborigines_of_Taiwan_circa_1900.jpg',
    category: '歷史寫真',
    peoples: ['大武壠族', '西拉雅族', '馬卡道族'],
    eraIds: ['qing-early', 'japanese-era'],
    regionIds: ['qing-fengshan', 'takao-shu', 'tainan-shu'],
    countyIds: ['kaohsiung', 'tainan', 'pingtung'],
    shortCaption: '攝於高雄六龜里一帶的淺山平埔族人，呈現服飾漢化同時仍保有傳統頭巾與社群認同的過渡面貌。',
    historicalContext:
      '清代漢人入墾嘉南與高屏平原後，部分西拉雅與大武壠族人沿荖濃溪、楠梓仙溪退入甲仙、六龜、小林與內門丘陵。到了 1900 年前後，雖然平埔族人在日常服飾上多改穿大襟衫與長褲，但仍保留纏繞頭巾、公廨祀壺夜祭、太祖信仰與獨特親屬稱謂，證明平埔文化並未消失，而是轉化為南部淺山與東部縱谷的重要基底。',
    terroirNote: '六龜、甲仙與小林一帶的大武壠族善用山芋、野薑、竹筍與溪魚製作傳統飲食與祭祀酒品。',
  },
  {
    id: 'yami-tatala-boats',
    fileName: 'yami-tatala-boats.webp',
    width: 1024,
    height: 632,
    thumbWidth: 640,
    thumbHeight: 395,
    title: '蘭嶼紅頭嶼達悟族（雅美族）海岸傳統拼板舟群百年寫真',
    year: '約 1900–1920 年代',
    creator: '鳥居龍藏 / 森丑之助時期人類學攝影',
    archive: '公眾領域人類學圖錄 / Wikimedia Commons',
    license: 'Public Domain',
    commonsUrl: 'https://commons.wikimedia.org/wiki/File:Ships_of_Yami_tribe,_Formosa.jpg',
    category: '歷史寫真',
    peoples: ['達悟族（雅美族）'],
    eraIds: ['austronesian', 'japanese-era'],
    regionIds: ['austro-lanyu-tao', 'taito-cho'],
    countyIds: ['taitung'],
    shortCaption: '蘭嶼港灣停泊的十人座大船（Cinedkeran）與雙人拼板舟（Tatala），展現無鐵釘造船極致工藝。',
    historicalContext:
      '日治時期臺灣總督府將蘭嶼（當時稱紅頭嶼）列為禁止一般移入開墾的「人類學研究保留區」，使達悟族的海洋社會與生態曆法得以較完整保存。船身不使用任何一根鐵釘，全部取自島上多種不同特性木材（龍眼木作龍骨、麵包樹作船板），以木釘與蘭嶼山棕絲接合，船首尾高聳並刻畫守護太陽之眼「Mata no tatara」。',
    terroirNote: '達悟族區分飛魚（Ali-bangbang）、珊瑚礁魚與水芋梯田，造就嚴格尊重海洋資源循環的永續食文化。',
  },
  {
    id: 'bunun-attire-loc',
    fileName: 'bunun-attire-loc.webp',
    width: 1280,
    height: 1018,
    thumbWidth: 640,
    thumbHeight: 509,
    title: '美國國會圖書館藏：布農族男子傳統盛裝與番刀寫真',
    year: '約 1905–1920 年',
    creator: '日治初期攝影師（美國國會圖書館 Bain News Service 典藏）',
    archive: 'Library of Congress / Wikimedia Commons',
    license: 'Public Domain',
    commonsUrl: 'https://commons.wikimedia.org/wiki/File:Bunum_man_(Formosa)_LCCN2016851541.jpg',
    category: '歷史寫真',
    peoples: ['布農族'],
    eraIds: ['austronesian', 'qing-province', 'japanese-era'],
    regionIds: ['austro-central-highlands', 'taichu-shu', 'karenko-cho', 'taito-cho'],
    countyIds: ['nantou', 'hualien', 'taitung', 'kaohsiung'],
    shortCaption: '高解析保存布農族男子對襟無袖長衣、山豬牙腕飾、胸袋與精工刀鞘的歷史肖像。',
    historicalContext:
      '布農族世居中央山脈高海拔峻嶺（南投信義、花蓮卓溪、臺東海端與延平、高雄那瑪夏與桃源），在 1915 年大分事件前後曾展開長達十餘年的玉山—拉庫拉庫溪抗日游擊戰。畫面中穿戴的織紋胸衣、獸牙飾物與山刀，反映布農族擅長高地狩獵、重視氏族分工與祈禱小米豐收的堅毅精神。',
    terroirNote: '高海拔部落以小米釀酒、樹豆湯、燻烤山豬肉與鹽膚木（山鹽）維繫寒夜山林生活。',
  },
  {
    id: 'rukai-chief-attire',
    fileName: 'rukai-chief-attire.webp',
    width: 980,
    height: 1280,
    thumbWidth: 640,
    thumbHeight: 836,
    title: '魯凱族貴族頭目傳統盛裝、帝雉羽冠與琉璃珠寫真',
    year: '約 1910–1920 年代',
    creator: '東京帝國大學人類學教室訪調攝影',
    archive: '東京大學綜合研究博物館 / Wikimedia Commons',
    license: 'Public Domain',
    commonsUrl: 'https://commons.wikimedia.org/wiki/File:Rukai_chief.jpg',
    category: '歷史寫真',
    peoples: ['魯凱族', '排灣族'],
    eraIds: ['austronesian', 'japanese-era'],
    regionIds: ['austro-south-paiwan-rukai', 'takao-shu', 'taito-cho'],
    countyIds: ['pingtung', 'kaohsiung', 'taitung'],
    shortCaption: '頭戴銀飾與熊鷹／帝雉羽毛、胸佩百步蛇紋琉璃珠與貝飾的魯凱族大頭目珍貴歷史寫真。',
    historicalContext:
      '分佈於屏東霧臺、高雄茂林與臺東達魯瑪克（東興）的魯凱族，與鄰近排灣族同樣擁有細緻的貴族頭目家屋與階層禮制。唯獨尊貴領袖與立功勇士方能配戴熊鷹羽毛或百合花飾，織布上常見百步蛇菱形紋與人頭紋，見證「雲豹的故鄉」舊好茶聚落深厚的藝術與社會規範。',
    terroirNote: '魯凱與排灣族擅長在頁岩板烤「吉拿富（Cinavu）」與「阿拜（Avai）」，並以傳統石板燻烤芋頭乾保存糧食。',
  },
  {
    id: 'thao-sun-moon-lake-pestle',
    fileName: 'thao-sun-moon-lake-pestle.webp',
    width: 1280,
    height: 925,
    thumbWidth: 640,
    thumbHeight: 463,
    title: '《亞細亞大觀》日月潭水沙連邵族巨石臼「杵音」百年寫真',
    year: '約 1927 年',
    creator: '亞細亞寫真大觀社',
    archive: '亞細亞大觀典藏 / Wikimedia Commons',
    license: 'Public Domain',
    commonsUrl:
      'https://commons.wikimedia.org/wiki/File:%E4%BA%9C%E7%B4%B0%E4%BA%9C%E5%A4%A7%E8%A6%B3_04_106_%22%E6%97%A5%E6%9C%88%E6%BD%AD%E3%81%AE%E6%9D%B5%E9%A0%AD_%EF%BC%88%E8%87%BA%E7%81%A3%EF%BC%89%22.jpg',
    category: '歷史寫真',
    peoples: ['邵族'],
    eraIds: ['qing-early', 'japanese-era'],
    regionIds: ['austro-central-highlands', 'qing-boundary-east', 'taichu-shu'],
    countyIds: ['nantou'],
    shortCaption: '記錄 1934 年日月潭水庫蓄水抬高水位前，邵族婦女於潭畔巨石舂搗小米與稻穀的傳奇「杵音」。',
    historicalContext:
      '在 1934 年日月潭水力發電工程築壩蓄水前，邵族聚落原散居水社與拉魯島（Lalu）周邊潭畔。婦女在清晨與黃昏於湖畔扁平巨石上以長短不一的木杵交替舂米，清脆木石共鳴迴盪整座湖面，「水社杵音」因而名列日治時期臺灣八景十二勝之一，卻也隨水庫淹沒祖居地與農田而成為時代記憶。',
    terroirNote: '「湖畔杵音」正是邵族舂搗小米與陸稻製成過年糕糰（Qmu）的日常農事節奏，湖中浮嶼（Sazum）捕魚亦為絕技。',
  },
  {
    id: 'mona-rudao-seediq-leaders',
    fileName: 'mona-rudao-seediq-leaders.webp',
    width: 600,
    height: 857,
    thumbWidth: 600,
    thumbHeight: 857,
    title: '1930 年霧社事件：賽德克族德克達亞群莫那・魯道與部落領袖寫真',
    year: '1920 年代（1930 年事件前合影）',
    creator: '日治時期霧社駐在所／臺灣總督府檔案史料',
    archive: '公眾領域歷史檔案 / Wikimedia Commons',
    license: 'Public Domain',
    commonsUrl: 'https://commons.wikimedia.org/wiki/File:Mona_Rudao_and_Seediq_tribal_leaders.jpg',
    category: '歷史寫真',
    peoples: ['賽德克族'],
    eraIds: ['japanese-era'],
    regionIds: ['taichu-shu', 'austro-north-highlands'],
    countyIds: ['nantou'],
    shortCaption: '南投仁愛鄉馬赫坡社頭目莫那・魯道（前排立者）與部落長老在霧社事件前的珍貴歷史留影。',
    historicalContext:
      '1930 年 10 月 27 日，南投霧社地區賽德克族德克達亞（Tgdaya）群六社約 1,200 人，因長期承受總督府理蕃警察高壓統治、伐木勞役虐待與文化尊嚴剝奪，在馬赫坡社頭目莫那・魯道（Mona Rudao）帶領下於霧社公學校發起武裝抗暴，震驚東亞並促使日本總督府檢討高壓理蕃政策、改採集團移住至清流（川中島）部落。',
    terroirNote: '戰後遷居川中島（清流部落）的餘生族人改採水稻耕作並保留傳統賽德克織布與馬告農作文化。',
  },
];

export const ARCHIVE_IMAGE_MAP: Record<string, IndigenousArchiveImage> = Object.fromEntries(
  INDIGENOUS_ARCHIVE_IMAGES.map((img) => [img.id, img])
);

export function getEraIndigenousImages(
  eraId: HistoricalEraId,
  regionId?: string | null
): IndigenousArchiveImage[] {
  if (regionId) {
    const exact = INDIGENOUS_ARCHIVE_IMAGES.filter((img) => img.regionIds.includes(regionId));
    if (exact.length > 0) return exact;
  }
  return INDIGENOUS_ARCHIVE_IMAGES.filter((img) => img.eraIds.includes(eraId));
}

export function getCountyIndigenousImages(countyId: string): IndigenousArchiveImage[] {
  return INDIGENOUS_ARCHIVE_IMAGES.filter((img) => img.countyIds.includes(countyId));
}

export const COUNTY_INDIGENOUS_PROFILES: Record<string, CountyIndigenousProfile> = {
  keelung: {
    peoples: ['巴賽族（Basay）', '凱達格蘭族', '阿美族（當代八尺門聚落）'],
    heritageHeadline: '社寮島（和平島）巴賽貿易聚落與八尺門漁港都會阿美原鄉',
    culturalMemory:
      '基隆和平島古稱社寮島，為巴賽族重要海港聚落，曾與西班牙、荷蘭船隊往來交易；戰後隨遠洋漁業興起，大量花東阿美族人移居正濱「八尺門（奇浩部落）」，寫下當代海洋原民勞動史詩。',
    terroirItems: [
      { name: '社寮貝塚海產與潮間帶採集', note: '延續東海漁撈文化，近年八尺門亦發展都會阿美族傳統食魚文化。' },
    ],
    featuredImageIds: ['dutch-1640-formosa-map'],
  },
  taipei: {
    peoples: ['凱達格蘭族（塔塔悠・大龍峒・北投・錫口社）', '雷朗族'],
    heritageHeadline: '北投社採硫記憶與大佳臘平原的凱達格蘭古地名',
    culturalMemory:
      '「北投」（Patauw，女巫之地）、「大龍峒」（Pourompon）與「松山／錫口」（Malysyakkaw）皆源自凱達格蘭族語。17 世紀巴賽與凱達格蘭族在淡水河與基隆河岸採集大屯山硫磺，透過小舟與外部商船換取瑪瑙、鐵器與布匹。',
    terroirItems: [
      { name: '北投硫磺與河岸漁產記憶', note: '《裨海紀遊》詳載北投社族人以布匹與麻糖向郁永河交換硫磺礦石的歷史場景。' },
    ],
    featuredImageIds: ['dutch-1640-formosa-map'],
  },
  'new-taipei': {
    peoples: ['泰雅族（烏來）', '凱達格蘭族', '巴賽族', '雷朗族', '阿美族（溪洲・三鶯都會聚落）'],
    heritageHeadline: '十三行史前煉鐵、三貂社踏查起點與南勢溪烏來泰雅獵場',
    culturalMemory:
      '沿海八里「十三行遺址」見證千年前精湛煉鐵貿易；三貂角與淡水為凱達格蘭與巴賽聚落分布區；南勢溪上游的「烏來（Ulay，溫泉之意）」則是泰雅族屈尺群百年家園，大豹社（三峽）更留下北台灣可歌可泣的山林護土抗爭記憶。',
    terroirItems: [
      { name: '烏來馬告料理、竹筒飯與桂竹筍', note: '南勢溪谷泰雅族人善用山胡椒（馬告）與原生刺蔥入菜，呈現清香山林風味。' },
    ],
    featuredImageIds: ['torii-atayal-tattooed-woman', 'han-indigenous-contract-1860'],
  },
  taoyuan: {
    peoples: ['泰雅族（復興區高義・巴陵・三光）', '凱達格蘭族（霄裡・南崁・龜崙社）'],
    heritageHeadline: '大漢溪上游泰雅拉拉山神木獵場與台地霄裡平埔開圳文化',
    culturalMemory:
      '桃園濱海與台地曾分佈南崁、龜崙、霄裡等凱達格蘭平埔社群（清代霄裡社通事知母六曾協力開鑿霄裡大圳）；大漢溪上游復興區則為泰雅族大嵙崁群世居地，角板山周邊在清末與日治初期為隘勇線核心地帶。',
    terroirItems: [
      { name: '復興拉拉山段木香菇・小米酒與馬告', note: '泰雅部落運用高冷雲霧山林培育段木香菇、五月桃與傳統小米釀酒。' },
    ],
    featuredImageIds: ['torii-atayal-tattooed-woman'],
  },
  'hsinchu-city': {
    peoples: ['道卡斯族（竹塹社）'],
    heritageHeadline: '竹塹社（Pocaal）田寮仔與客雅溪平原的平埔開拓足跡',
    culturalMemory:
      '「竹塹」即源自平埔道卡斯族竹塹社音譯。清代雍正至乾隆年間，竹塹社族人擔任重要「義民與屯丁」，並遷居新埔枋寮、竹北新社（采田福地）保存極為完整的平埔宗族祭祀公業「七姓公」文獻。',
    terroirItems: [
      { name: '竹塹社番大租與早稻米食記憶', note: '道卡斯古文書詳載竹塹溪流灌溉系統與早期稻米租穀文化。' },
    ],
    featuredImageIds: ['han-indigenous-contract-1860'],
  },
  'hsinchu-county': {
    peoples: ['泰雅族（尖石・五峰）', '賽夏族（五峰大隘）', '道卡斯族（竹北新社）'],
    heritageHeadline: '雪山北稜泰雅司馬庫斯共營、五峰賽夏矮靈祭與采田福地',
    culturalMemory:
      '新竹縣擁有深厚的三族交會史：竹北新社留存道卡斯族「采田福地」祠堂；尖石鄉為泰雅族「黑暗部落」司馬庫斯、鎮西堡等巨木部落所在；五峰鄉則與苗栗南庄共享莊嚴神秘的賽夏族矮靈祭（paSta’ay）。',
    terroirItems: [
      { name: '尖石馬告（山胡椒）、小米與賽夏糯米酒', note: '部落採集天然山胡椒搭配高冷段木香菇與小米，司馬庫斯更推行共享經濟有機農耕。' },
    ],
    featuredImageIds: ['torii-atayal-tattooed-woman', 'han-indigenous-contract-1860'],
  },
  yilan: {
    peoples: ['噶瑪蘭族（蘭陽三十六社）', '泰雅族（大同・南澳）'],
    heritageHeadline: '蛤仔難三十六社水路舟楫、吳沙入墾變局與南澳泰雅溪谷',
    culturalMemory:
      '蘭陽平原在 1796 年漢人大規模入墾前，為噶瑪蘭族三十六社世居地，留下流流社、奇立板社、加禮宛等古地名與高腳大竹屋聚落；而南澳與大同鄉則是泰雅族溪頭群與南澳群（莎韻之鐘原鄉）的世居山林。',
    terroirItems: [
      { name: '噶瑪蘭香蕉絲工藝・大同與南澳高山小米與段木香菇', note: '平地保存香蕉絲織藝記憶，南澳泰雅族傳承古老小米耕作與獵徑山產。' },
    ],
    featuredImageIds: ['torii-kaliwan-kavalan', 'torii-atayal-tattooed-woman'],
  },
  miaoli: {
    peoples: ['賽夏族（南庄向天湖・蓬萊）', '泰雅族（泰安象鼻・司馬限）', '道卡斯族（後龍新港社）'],
    heritageHeadline: '向天湖賽夏族 paSta’ay 矮靈祭、泰安大安溪織布與後龍新港牽田',
    culturalMemory:
      '苗栗集結北台灣極具代表性的三族文化：後龍新港東、西社至今保存道卡斯族農曆七八月「牽田」祭祖歌謠；南庄向天湖每兩年一祭、十年大祭的賽夏族矮靈祭為國家重要民俗；泰安鄉象鼻、梅園一帶則保有精湛的泰雅水平背帶織布機技藝。',
    terroirItems: [
      { name: '泰安甜柿・麻必浩部落馬告與賽夏小米麻糬', note: '大安溪泰雅部落以高冷山泉種植甜柿與山胡椒，向天湖則以糯米粢粑款待祭典賓客。' },
    ],
    featuredImageIds: ['torii-atayal-tattooed-woman', 'han-indigenous-contract-1860'],
  },
  taichung: {
    peoples: ['泰雅族（和平梨山・環山・松鶴）', '拍瀑拉族（大肚・沙鹿）', '巴宰族（岸裡社）'],
    heritageHeadline: '大肚王國與岸裡大社發源地、大甲溪上游泰雅環山部落',
    culturalMemory:
      '台中海線（大肚、沙鹿、清水）是 17 世紀「大肚王國」核心與 1670 年沙轆社抗鄭戰場；豐原與神岡則有清代協助開鑿葫蘆墩圳的巴宰族「岸裡大社」潘敦仔家族古文書；大甲溪上游和平區梨山與環山（Sqoyaw）則為泰雅族高山文化重鎮。',
    terroirItems: [
      { name: '和平梨山高山茶、甜柿與巴宰族「阿拉米（Alamey）」傳統米食', note: '大甲溪上游泰雅部落栽植高冷蜜蘋果與高山烏龍，神岡豐原仍傳承巴宰族節慶米糕。' },
    ],
    featuredImageIds: ['dutch-1640-formosa-map', 'han-indigenous-contract-1860'],
  },
  changhua: {
    peoples: ['巴布薩族（半線・馬芝遴・東螺・二林社）', '洪雅族'],
    heritageHeadline: '半線古城前身的巴布薩獵場與清代番大租開墾文獻',
    culturalMemory:
      '彰化古名「半線」，源於平埔巴布薩族半線社。17 世紀曾加入大肚王國聯盟；清代康熙至乾隆年間大甲西社抗清後，部分巴布薩族人沿濁水溪遷往南投埔里，留存「番仔挖（芳苑）」、馬興與東螺社等地名與契字文獻。',
    terroirItems: [
      { name: '半線平埔梅花鹿與濁水溪稻米開墾史', note: '清代半線平埔業主與施世榜家族的水利分水契約，開啟彰化米倉先聲。' },
    ],
    featuredImageIds: ['dutch-1640-formosa-map', 'han-indigenous-contract-1860'],
  },
  nantou: {
    peoples: ['布農族（信義東埔・雙龍）', '賽德克族（仁愛霧社・清流）', '泰雅族', '邵族（魚池日月潭）', '巴宰族・噶哈巫族（埔里）'],
    heritageHeadline: '台灣唯一不靠海的原民多族心臟地帶：玉山八部合音、霧社事件與埔里平埔匯流',
    culturalMemory:
      '南投是台灣原住民族群史最緊密交錯的縮影：信義鄉為布農族玉山原鄉；仁愛鄉是泰雅發祥地（Pinsbkan）與 1930 年賽德克族莫那・魯道抗暴的霧社事件發生地；魚池日月潭為邵族世代祖居聖地；埔里盆地則接納了 19 世紀來自台中彰化的巴宰、噶哈巫與道卡斯等平埔族群，形成獨特的「四庄番」走鏢文化。',
    terroirItems: [
      { name: '水沙連野生山茶、信義苦茶油與埔里噶哈巫刺蔥料理', note: '日月潭原住民與清代文獻記載之野生喬木山茶，加上布農族苦茶油、小米與賽德克織藝。' },
    ],
    featuredImageIds: ['mona-rudao-seediq-leaders', 'thao-sun-moon-lake-pestle', 'bunun-attire-loc'],
  },
  yunlin: {
    peoples: ['洪雅族（他里霧社・柴裡社）', '巴布薩族（貓兒干社）'],
    heritageHeadline: '他里霧（斗南）與貓兒干（崙背）的洪雅・巴布薩平埔古社地景',
    culturalMemory:
      '雲林地名「斗六（Tau-lak）」、「他里霧（Talivu，今斗南）」、「貓兒干（Bakan，今崙背）」皆源自平埔洪雅與巴布薩族社名。清初諸羅縣時期，這些聚落是濁水溪南岸重要的鹿場與官道驛站，19 世紀後部分族人加入前往埔里與花東的遷徙行列。',
    terroirItems: [
      { name: '洪雅諸社鹿產與濁水溪早期旱稻輪作記憶', note: '斗六與他里霧古地名記錄了平原從獵鹿草原轉為糖米產區的地景變遷。' },
    ],
    featuredImageIds: ['kangxi-taiwan-map-detail'],
  },
  'chiayi-city': {
    peoples: ['洪雅族（諸羅山社）'],
    heritageHeadline: '「諸羅山（Tirosen）」洪雅大社與紅毛井文化記憶',
    culturalMemory:
      '嘉義市古稱「諸羅山」，正是平埔洪雅族諸羅山社（Tirosen）社名音譯。17 世紀荷蘭時期已於番仔溝一帶留下互動紀錄，蘭潭與八掌溪周邊也散布著洪雅族早期聚落與祭祀傳說。',
    terroirItems: [
      { name: '諸羅山鹿脯貿易與山海驛站傳統', note: '作為連接嘉南平原與阿里山鄒族山區交換竹木、獸皮的早期中繼站。' },
    ],
    featuredImageIds: ['dapper-1670-formosa-natives'],
  },
  'chiayi-county': {
    peoples: ['鄒族（阿里山達邦・特富野・來吉・茶山）', '洪雅族（打貓・他里霧）'],
    heritageHeadline: '阿里山「Kuba 男子會所」Mayasvi 戰祭與曾文溪源頭的鄒族山林',
    culturalMemory:
      '平原區的民雄（打貓）為洪雅族古社；東側阿里山鄉則是鄒族千年核心領域，分為達邦、特富野兩大社系統，以莊嚴的庫巴（Kuba）男子會所舉辦 Mayasvi（戰祭）與 Homeyaya（小米收穫祭），在玉山與塔山之間守望神聖赤榕與山林秩序。',
    terroirItems: [
      { name: '阿里山鄒族高冷咖啡、山葵（Wasabi）與傳統獵人包', note: '近年鄒族咖啡屢獲世界精品評鑑肯定，山區愛玉、獵人烤肉與竹筒飯更是部落招牌美食。' },
    ],
    featuredImageIds: ['kangxi-taiwan-map-detail', 'dapper-1670-formosa-natives'],
  },
  tainan: {
    peoples: ['西拉雅族（新港・麻豆・蕭壠・目加溜灣・吉貝耍・大內頭社）', '大武壠族'],
    heritageHeadline: '《新港文書》發源地、吉貝耍太祖夜祭與全台灣最早被書寫的南島平原',
    culturalMemory:
      '台南是台灣歷史上西拉雅族最繁盛的核心舞台。17 世紀的新港、麻豆、蕭壠、目加溜灣四大社在荷治時期習得以羅馬字母拼寫母語，留下傳世逾百件《新港文書》；今日東山吉貝耍、大內頭社、左鎮與佳里北頭洋仍完整延續阿立祖（太祖）祀壺夜祭、牽曲與向水文化。',
    terroirItems: [
      { name: '吉貝耍「米買（Mai）」糯米糕與東山竹筒飯・西拉雅紅磚公廨供品', note: '夜祭供奉的純糯米「米買」與檳榔、澤蘭（向草）、甘蔗酒醴體現最純粹的西拉雅飲食儀典。' },
    ],
    featuredImageIds: ['sinkan-manuscript-1754', 'blaeu-tayouan-zeelandia', 'dapper-1670-formosa-natives'],
  },
  kaohsiung: {
    peoples: ['布農族（那瑪夏・桃源）', '卡那卡那富族（那瑪夏）', '拉阿魯哇族（桃源）', '魯凱族（茂林）', '大武壠族（甲仙・六龜・小林）', '馬卡道族（大傑顛）'],
    heritageHeadline: '全臺罕見兼具「三山地正名族群＋淺山大武壠夜祭＋打狗馬卡道記憶」的南島寶庫',
    culturalMemory:
      '高雄山海地形造就極為多元的原住民族譜系：平原有馬卡道族「打狗（Takau，竹林之意）」記憶；甲仙、六龜與小林保存大武壠族「太祖夜祭」與大鼓陣；茂林為台灣少數魯凱族下三社群；桃源與那瑪夏更孕育出 2014 年正名的「拉阿魯哇族（聖貝祭）」與「卡那卡那富族（米貢祭・河祭）」及南遷布農族。',
    terroirItems: [
      { name: '茂林石板烤肉、那瑪夏龍鬚菜與原鄉愛玉・梅子', note: '楠梓仙溪與荖濃溪上游盛產天然手洗愛玉子、青梅、山茶與魯凱族紅藜小米。' },
    ],
    featuredImageIds: ['plains-aborigines-1900', 'rukai-chief-attire', 'bunun-attire-loc'],
  },
  pingtung: {
    peoples: ['排灣族（三地門・瑪家・泰武・來義・春日・獅子・牡丹）', '魯凱族（霧臺舊好茶）', '斯卡羅族（恆春・滿州）', '馬卡道族（高樹加蚋埔・內埔老埤）'],
    heritageHeadline: '北大武山石板屋原鄉、牡丹社石門護土魂與高樹馬卡道老祖祭典',
    culturalMemory:
      '屏東是排灣族與魯凱族人口與古社最密集的聖山原鄉，包含三地門琉璃珠工藝村、霧臺神山與舊好茶（雲豹的故鄉）、大龜文王國，以及南端締造 1867 年「南岬之盟」與 1874 年「牡丹社事件」的瑯嶠十八社。高樹加蚋埔與內埔老埤則傳承珍貴的馬卡道族祈雨夜祭。',
    terroirItems: [
      { name: '台灣紅藜（Djulis）、泰武有機原鄉咖啡、吉拿富與琉璃珠工藝', note: '大武山雲霧區出產「穀類紅寶石」台灣紅藜與精品咖啡，排灣蜻蜓琉璃珠更承載千年神話工藝。' },
    ],
    featuredImageIds: ['mudan-incident-1874', 'rover-expedition-1867', 'rukai-chief-attire'],
  },
  hualien: {
    peoples: ['阿美族（太巴塱・馬太鞍・靜浦）', '太魯閣族（秀林・萬榮）', '布農族（卓溪）', '撒奇萊雅族（國福）', '噶瑪蘭族（豐濱新社）', '西拉雅族（富里東里）'],
    heritageHeadline: '六大族群共居之山海廊道：太魯閣峽谷護土戰役、加禮宛百年隱身與太巴塱紅糯米',
    culturalMemory:
      '花蓮匯聚台灣原住民族最深沉且多樣的歷史敘事：北段立霧溪太魯閣族在 1914 年爆發抗日太魯閣戰役；奇萊平原銘刻 1878 年加禮宛事件中噶瑪蘭族與撒奇萊雅族的壯烈抗清；光復鄉馬太鞍與太巴塱為阿美族百年文化中心；南端卓溪鄉則見證 1915 年布農族大分事件；富里一帶更有 19 世紀東遷的西拉雅／大武壠族群。',
    terroirItems: [
      { name: '太巴塱紅糯米、馬太鞍巴拉告生態魚撈、箭筍與新社噶瑪蘭香蕉絲', note: '太巴塱祖傳紅糯米香氣獨步全臺，搭配樹豆（Fata’an）與十心菜（野菜）展現阿美族食草文化。' },
    ],
    featuredImageIds: ['torii-kaliwan-kavalan', 'bunun-attire-loc'],
  },
  taitung: {
    peoples: ['阿美族（成功・東河・長濱）', '卑南族（南王・知本・初鹿）', '排灣族（太麻里・金峰・達仁）', '魯凱族（達魯瑪克）', '布農族（海端・延平）', '達悟族（蘭嶼）'],
    heritageHeadline: '三千年卑南巨石玉器、海陸七族並存與蘭嶼黑潮上的「人之島」',
    culturalMemory:
      '台東擁有台灣密度最高、七個原住民族群文化交會的風土樣貌：卑南遺址出土史前精雕台灣玉與石板棺；海岸阿美族保留長濱八仙洞周邊史前漁獵記憶與都歷傳統海祭；海端與延平為布農族射耳祭核心；金峰與達仁流傳東排灣工藝；離島蘭嶼（Pongso no Tao）則由達悟族以拼板舟、地下屋與飛魚季節禁忌寫下台灣獨一無二的海洋文明。',
    terroirItems: [
      { name: '金峰洛神與紅藜、蘭嶼日曬飛魚乾與水芋、台東樹豆與原民小米酒', note: '從縱谷高山小米與布農鹽烤山產，到太平洋黑潮飛魚與月桃葉料理，濃縮台東原民山海滋味。' },
    ],
    featuredImageIds: ['yami-tatala-boats', 'bunun-attire-loc', 'rukai-chief-attire'],
  },
  penghu: {
    peoples: ['史前南島航海社群遺跡（七美南港石器工場・果葉・鎖港貝塚）'],
    heritageHeadline: '距今四千餘年前「七美玄武岩打製石器工場」與史前南島海峽航線',
    culturalMemory:
      '澎湖在歷史時期雖未形成常住原住民部落，但考古發掘出鎖港、果葉與七美南港大型史前玄武岩打製石斧與石錛工坊（距今約 4,500 年前），證實新石器時代南島先民早已跨越黑水溝，將澎湖打造為台灣西南部史前石器製造與海洋貿易中繼島。',
    terroirItems: [
      { name: '七美史前玄武岩工藝考古脈絡與潮間帶採貝記憶', note: '出土粗繩紋陶片與玄武岩石錛與台南、高雄牛稠子遺址呈現高度文化關聯。' },
    ],
    featuredImageIds: ['dutch-1640-formosa-map'],
  },
  kinmen: {
    peoples: ['史前閩海貝塚文化（金龜山・復國墩遺址）'],
    heritageHeadline: '距今六千年前金門復國墩貝塚——見證東南沿海早期海洋族群脈動',
    culturalMemory:
      '金門於歷史時期屬閩南漢族聚落，但在金湖復國墩與金沙浦邊出土距今約 6,000 年前的新石器時代貝塚遺址，呈現與台灣大坌坑文化早期相似的貝齒印紋陶片與採貝漁獵生活，構成東南沿海與台灣早期南島先民海洋擴散背景的珍貴拼圖。',
    terroirItems: [
      { name: '復國墩史前貝塚與海岸採集記憶', note: '見證新石器時代居民善用牡蠣、蛤蜊等潮間帶資源打造早期海岸聚落。' },
    ],
    featuredImageIds: ['dutch-1640-formosa-map'],
  },
  lienchiang: {
    peoples: ['史前「亮島人」遺址（距今約 8300–7500 年前）'],
    heritageHeadline: '馬祖「亮島人」考古發現：串聯南島語族母系基因的遠古海島燈塔',
    culturalMemory:
      '馬祖北竿外海的亮島島尾遺址於 2011 年出土兩具距今約 8,300 與 7,500 年前的古代人類骨骸（亮島人 1 號與 2 號）。古 DNA 研究揭示其粒線體單倍群（E 單倍群）與台灣原住民族及東南亞、大洋洲南島語族具有高度源流關聯，將東南沿海至台灣的航海前置史推前至八千年前。',
    terroirItems: [
      { name: '亮島貝塚與海島骨角魚鉤考古文物', note: '出土貝匙、骨角器與早期陶片，展現遠古先民高度熟練的航海與漁撈技術。' },
    ],
    featuredImageIds: ['dutch-1640-formosa-map'],
  },
};
