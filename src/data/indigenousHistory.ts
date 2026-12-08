import type { HistoricalEraId } from './historicalEras';

export type ArchiveImageCategory =
  | '古畫與版畫'
  | '歷史寫真'
  | '番契與古文書'
  | '古地圖考據';

export interface IndigenousArchiveImage {
  id: string;
  fileName: string;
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

export interface RegionIndigenousNote {
  peoples: string[];
  summary: string;
  terroirHighlight: string;
}

export interface EraIndigenousPerspective {
  headline: string;
  summary: string;
  keyShifts: string[];
  regionNotes: Record<string, RegionIndigenousNote>;
}

export interface IndigenousOverlayLine {
  d: string;
  stroke: string;
  strokeWidth: number;
  dashArray?: string;
  label: string;
}

export interface IndigenousMapMarker {
  id: string;
  name: string;
  subLabel: string;
  peoples: string;
  x: number;
  y: number;
  align?: 'left' | 'right';
  regionId: string;
  linkedImageId?: string;
  summary: string;
}

export interface EraIndigenousMapLayer {
  caption: string;
  lines: IndigenousOverlayLine[];
  markers: IndigenousMapMarker[];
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
    fileName: 'dutch-1640-formosa-map.jpg',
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
    fileName: 'dapper-1670-formosa-natives.jpg',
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
    fileName: 'blaeu-tayouan-zeelandia.jpg',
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
    fileName: 'kangxi-taiwan-map-detail.jpg',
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
    fileName: 'sinkan-manuscript-1754.jpg',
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
    fileName: 'han-indigenous-contract-1860.jpg',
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
    fileName: 'rover-expedition-1867.jpg',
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
    fileName: 'mudan-incident-1874.jpg',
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
    fileName: 'torii-kaliwan-kavalan.jpg',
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
    fileName: 'torii-atayal-tattooed-woman.jpg',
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
    fileName: 'plains-aborigines-1900.jpg',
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
    fileName: 'yami-tatala-boats.jpg',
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
    fileName: 'bunun-attire-loc.jpg',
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
    fileName: 'rukai-chief-attire.jpg',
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
    fileName: 'thao-sun-moon-lake-pestle.jpg',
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
    fileName: 'mona-rudao-seediq-leaders.jpg',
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

export const ERA_INDIGENOUS_PERSPECTIVES: Record<HistoricalEraId, EraIndigenousPerspective> = {
  austronesian: {
    headline: '從大坌坑到部落聯盟：台灣主體的南島海洋與山林史',
    summary:
      '在 1624 年荷蘭東印度公司船隊抵達大員以前，台灣已經歷數千年的南島文明累積。從西部平原的跨社大聯盟「大肚王國」、嘉南西拉雅祀壺大社，到中央山脈高山族群的獵場祖訓與蘭嶼達悟族的海洋生態曆，各族依循地形建立截然不同卻彼此交換物資的秩序。',
    keyShifts: [
      '考古與語言學證實台灣為南島語族向太平洋島嶼擴散（Out of Taiwan）的重要原鄉。',
      '史前東部「卑南玉器」與北臺「十三行煉鐵」建立起跨海域與跨海拔的物資流通網絡。',
      '平埔族群擅長水陸交易與圍獵梅花鹿；高山族群發展出嚴謹的狩獵輪耕（Gaga/Liska）與石板屋工藝。',
    ],
    regionNotes: {
      'austro-north-plains': {
        peoples: ['凱達格蘭族', '巴賽族', '雷朗族', '噶瑪蘭族', '道卡斯族'],
        summary: '巴賽族居北海岸與淡水河口，以航海採硫與煉鐵貿易扮演北台灣跨族中介樞紐；噶瑪蘭人則在蘭陽潟湖發展舟楫農漁文化。',
        terroirHighlight: '北投硫磺・十三行鐵器・噶瑪蘭香蕉絲與大菁染',
      },
      'austro-north-highlands': {
        peoples: ['泰雅族', '賽夏族', '賽德克族', '太魯閣族'],
        summary: '從雪山、大霸尖山到太魯閣峽谷，泰雅語群以 Gaga/Waya 祖訓守護山林，賽夏族則於五峰與南庄傳承矮靈祭典記憶。',
        terroirHighlight: '苧麻菱形織布・文面成人禮・馬告山胡椒',
      },
      'austro-central-plains': {
        peoples: ['拍瀑拉族', '巴布薩族', '巴宰族', '噶哈巫族', '洪雅族', '道卡斯族'],
        summary: '中部平原形成跨五族群的「大肚王國」（Middag），在荷蘭船隊北上時擁有可與之分庭抗禮的武裝與外交組織。',
        terroirHighlight: '大肚溪梅花鹿獵場・巴宰牽田歌・走鏢成年競跑',
      },
      'austro-central-highlands': {
        peoples: ['布農族', '鄒族', '邵族', '卡那卡那富族', '拉阿魯哇族'],
        summary: '布農族在玉山高地發展出八部合音與木刻畫曆；鄒族以達邦、特富野 Kuba 會所統轄阿里山；邵族守護日月潭祖靈白鹿聖域。',
        terroirHighlight: '布農八部合音小米祭・日月潭杵音・水沙連野生茶',
      },
      'austro-south-plains': {
        peoples: ['西拉雅族', '大武壠族', '馬卡道族'],
        summary: '南臺平原分布人口動輒數千人的西拉雅與馬卡道大社，以公廨祀壺崇拜阿立祖／太祖，女子祭司尪姨主掌歲時祭儀。',
        terroirHighlight: '吉貝耍米買酒醴・刺竹圍籬大社・鹿肉脯',
      },
      'austro-south-paiwan-rukai': {
        peoples: ['排灣族', '魯凱族', '斯卡羅族'],
        summary: '大武山與恆春半島構築出貴族頭目、石板屋與琉璃珠階層文化，南端更崛起具強大外交主權的「大龜文」與「斯卡羅」聯盟。',
        terroirHighlight: '黑灰石板屋・蜻蜓琉璃珠・台灣紅藜與吉拿富',
      },
      'austro-east-coast-valley': {
        peoples: ['阿美族', '卑南族', '撒奇萊雅族', '噶瑪蘭族'],
        summary: '縱谷與東岸呈現母系與會所年齡階級並盛的活力，卑南大社更憑藉強大少年會所訓練與玉器工藝在東岸具盟主地位。',
        terroirHighlight: '花蓮太巴塱紅糯米・巴拉告生態漁法・台灣玉器',
      },
      'austro-lanyu-tao': {
        peoples: ['達悟族（雅美族）'],
        summary: '台灣唯一與巴丹島互通語言、無獵首習俗的海洋族群，將造船、飛魚祭典、水芋梯田與地下屋完美融合於太平洋季風中。',
        terroirHighlight: 'Tatala 拼板舟・飛魚日曆・水芋梯田工藝',
      },
      'austro-strait-islands': {
        peoples: ['史前南島先民遺跡（亮島人・七美史前社群）'],
        summary: '馬祖「亮島人」古代基因研究與澎湖七美玄武岩打製石器工場，揭示距今 8000 至 4500 年前海峽兩側的跨海遷徙網路。',
        terroirHighlight: '七美玄武岩打製石錛・史前貝塚航海遺物',
      },
    },
  },
  'dutch-spanish': {
    headline: '貿易交鋒、地方會議與大肚王國的抗衡（1624–1662）',
    summary:
      '荷蘭東印度公司與西班牙雖在南北沿海築城，實質統治範圍有限。西拉雅新港社藉由傳教士學得羅馬拼音（孕育《新港文書》）；中部「大肚王國」曾兩度擊退荷軍北征並簽訂對等和約；東部「卑南覓」與高山族群則維持自主貿易交流。',
    keyShifts: [
      '1636 年「麻豆協約」後荷蘭建立南北四路「地方會議（Landdag）」，以藤杖象徵授與部落長老。',
      '贌社制度與漢人獵戶湧入使西部梅花鹿皮年出口最高逾十萬張，急速消耗平原生態資源。',
      '新港社以羅馬字拼寫母語，使西拉雅語成為台灣最早擁有書面文字紀錄的南島語言。',
    ],
    regionNotes: {
      'voc-tayouan': {
        peoples: ['西拉雅族（新港・麻豆・蕭壠・目加溜灣）', '馬卡道族'],
        summary: '新港社最先與荷蘭結盟，習得以拉丁字母拼寫母語的《新港文書》；1652 年郭懷一事件時，部分部落曾協助荷軍平定漢農反抗。',
        terroirHighlight: '《新港文書》羅馬字書寫・贌社梅花鹿皮貿易',
      },
      'midag-plains': {
        peoples: ['拍瀑拉族', '巴布薩族', '巴宰族', '洪雅族（大肚王國）'],
        summary: '「白晝王」甘仔轄・阿拉米率領大肚王國對抗荷軍，1645 年荷蘭被迫承認其內部高度自治權以換取南北陸路通行。',
        terroirHighlight: '中部鹿場保護慣習・跨社交易物資通路',
      },
      'spanish-north': {
        peoples: ['凱達格蘭族', '巴賽族', '噶瑪蘭族', '道卡斯族'],
        summary: '西班牙修道士於雞籠、淡水與三貂角向巴賽族傳教；蘭陽蛤仔難三十六社多次擊退西班牙與荷蘭探勘船隊。',
        terroirHighlight: '北投硫磺漢原巴賽交換・蘭陽海路藤產',
      },
      'east-indigenous': {
        peoples: ['卑南族', '阿美族', '太魯閣族', '布農族'],
        summary: '荷蘭人為尋找立霧溪「多羅滿砂金」，數度繞海遠赴卑南社結盟並曾與太魯閣族群爆發衝突，未曾改變東岸自主格局。',
        terroirHighlight: '立霧溪砂金傳說・東部琉璃珠與貝飾交換',
      },
      'voc-penghu': {
        peoples: ['史前海峽南島過渡遺跡'],
        summary: '17 世紀澎湖已是漢人漁民與福建水師駐防據點，為荷軍與鄭氏船隊往來大員的關鍵跳板。',
        terroirHighlight: '黑水溝航路補給與海漁乾貨',
      },
      'fujian-kinmen-matsu-voc': {
        peoples: ['亮島史前南島源流背景'],
        summary: '金門與馬祖於 17 世紀屬明末閩海海上勢力圈，與台灣原住民文化圈隔海遙望。',
        terroirHighlight: '閩海鹽漁與海洋貿易樞紐',
      },
    },
  },
  'ming-zheng': {
    headline: '軍屯拓墾衝擊與平埔、高山原鄉的北退與守勢（1661–1683）',
    summary:
      '鄭氏政權推行「寓兵於農」軍屯，將水田與蔗園大量推展至嘉南、高屏與中部平原，直接壓縮西拉雅與大肚王國的傳統獵場。1670 年鄭軍北征爆發「沙轆社事件」，拍瀑拉族慘遭屠戮，也促使部分平埔族群開始向淺山與埔里遷移。',
    keyShifts: [
      '「營盤屯田」將漢人定耕農業深入二仁溪以南與曾文溪以北沃野，加速平原鹿場退縮。',
      '1670 年鄭軍劉國軒攻打沙轆社與大肚社，大肚王國勢力遭到重創。',
      '鄭氏曾設「社學」教化歸附平埔聚落，但中央山脈與花東地區仍完全由原住民自主掌控。',
    ],
    regionNotes: {
      'chengtian-fu': {
        peoples: ['西拉雅族（新港・大目降・目加溜灣）'],
        summary: '原新港社周邊被劃入承天府核心墾區，部分西拉雅族人配合漢政權擔任通事或向外遷移至左鎮、大內丘陵。',
        terroirHighlight: '台江內海周邊蔗糖耕作轉型',
      },
      'tianxing-zhou': {
        peoples: ['大肚王國（拍瀑拉・巴布薩）', '道卡斯族', '凱達格蘭族'],
        summary: '天興州軍屯北上觸發 1670 年「沙轆社之役」，沙轆社幾乎遭殲滅；中部平埔族群開始轉向淺山與水利合作。',
        terroirHighlight: '北路稻米試墾與社商鹿皮交易',
      },
      'wannian-zhou': {
        peoples: ['馬卡道族', '排灣族', '斯卡羅族'],
        summary: '萬年州營盤深入鳳山與阿猴（屏東），馬卡道族聚落逐漸與客庄、閩庄比鄰，更南端瑯嶠諸社與水師偶有衝突。',
        terroirHighlight: '高屏溪沃野開墾與烏魚旗稅',
      },
      'ming-east-frontier': {
        peoples: ['邵族（水沙連）', '泰雅族', '阿美族', '卑南族'],
        summary: '鄭氏僅於 1682 年派艦繞行後山探尋砂金，未曾設治；水沙連邵族與花東各族依舊維持主權獨立。',
        terroirHighlight: '後山砂金與山林藤料採集',
      },
      'ming-penghu': {
        peoples: ['史前海峽南島過渡遺跡'],
        summary: '澎湖安撫司為明鄭海防前線，與台灣島內原住民族群並無直接互動。',
        terroirHighlight: '海島漁鹽與海軍糧餉補給',
      },
      'ming-kinmen-matsu': {
        peoples: ['亮島史前南島源流背景'],
        summary: '金門與馬祖在明鄭時期為反清渡海基地，見證鄭氏水師調動與閩台航運。',
        terroirHighlight: '金門造船木材與海鹽課稅',
      },
    },
  },
  'qing-early': {
    headline: '「熟番／生番」劃界治理、土牛紅線與開山撫番前夕（1684–1884）',
    summary:
      '清代前兩百年透過「土牛紅線」區隔漢墾與原鄉，將配合納餉服役的平埔諸族稱「熟番」、山區及東部未歸附者稱「生番」，並設「屯番制」以平埔屯丁駐防界線。隨乾隆嘉慶漢人越界拓墾，平埔族陸續展開「埔里大遷徙」與「東遷花東縱谷」大移動；1874 年牡丹社事件後，政策急轉為「開山撫番」。',
    keyShifts: [
      '1731 年中部「大甲西社抗清事件」集結道卡斯、拍瀑拉、巴宰等社起事，震動清廷治臺格局。',
      '1760 年《乾隆臺灣輿圖》勘定土牛紅線番界，但仍止不住腦丁與漢農滲入近山與水沙連。',
      '19 世紀初平埔諸族大規模遷入南投埔里盆地與宜蘭、花東縱谷，徹底改寫臺灣族群地景。',
      '1867 年羅妹號事件「南岬之盟」與 1874 年「牡丹社事件」，促使沈葆楨開通越嶺古道。',
    ],
    regionNotes: {
      'qing-taiwan-county': {
        peoples: ['西拉雅族（新港・麻豆・蕭壠・卓猴）'],
        summary: '平埔族人在清代仍流傳《新港文書》羅馬字與漢文雙語番契，1788 年後亦編為「南路屯丁」協防地方。',
        terroirHighlight: '《新港文書》雙語地契・白糖與鹿產轉型',
      },
      'qing-zhuluo-north': {
        peoples: ['道卡斯族', '巴宰族', '噶瑪蘭族', '賽夏族', '泰雅族'],
        summary: '1731 年大甲西社抗清起義遭平定後，中部平埔族大量內遷埔里；1812 年設噶瑪蘭廳後，部分噶瑪蘭族亦被迫跨海遷至花蓮。',
        terroirHighlight: '番大租水利開發・大甲與淡水山區腦丁拓墾',
      },
      'qing-fengshan': {
        peoples: ['馬卡道族', '大武壠族', '排灣族', '斯卡羅族'],
        summary: '平埔族向鳳山與屏東沿山退守；1867 年卓杞篤與美方締約「南岬之盟」，1874 年牡丹社石門之役展現排灣族守護祖靈領土的決心。',
        terroirHighlight: '淺山芋頭與瓊麻・瑯嶠十八社山海貿易',
      },
      'qing-boundary-east': {
        peoples: ['邵族', '布農族', '泰雅族', '阿美族', '卑南族'],
        summary: '土牛紅線之外長達近兩百年為漢人禁地；1725 年水沙連「骨宗事件」後清軍曾入山，1875 年吳光亮開通八通關古道貫穿布農傳統領域。',
        terroirHighlight: '水沙連野生山茶・內山天然樟腦熬製',
      },
      'qing-penghu-ting': {
        peoples: ['史前海峽南島過渡遺跡'],
        summary: '清廷獨立設澎湖廳以控扼台灣海峽航道，島上並無清代原住民部落建制。',
        terroirHighlight: '澎湖石滬漁業與落花生旱作',
      },
      'qing-fujian-islands': {
        peoples: ['亮島史前南島源流背景'],
        summary: '清代駐守金門總兵署與連江巡檢，作為閩南與閩東移民渡海赴臺的起點。',
        terroirHighlight: '海鹽與紅磚瓦跨海輸送',
      },
    },
  },
  'qing-province': {
    headline: '劉銘傳「撫墾局」、八通關與加禮宛事件：帝國觸角深入後山（1885–1895）',
    summary:
      '臺灣建省後，首任巡撫劉銘傳設置「全臺撫墾總局」，將樟腦專賣與鐵路稅收建立在對近山原住民領域的推進之上。此舉引發北臺泰雅族（大嵙崁與大豹社抗清）與東部加禮宛噶瑪蘭、撒奇萊雅族的激烈抵抗，東部「臺東直隸州」亦在此脈絡下正式設治。',
    keyShifts: [
      '1878 年「加禮宛事件」後，撤奇萊雅族隱姓埋名併入阿美族生活逾百年。',
      '劉銘傳在大嵙崁（大溪）、三角湧（三峽）、埔里、卑南設立撫墾局，積極招撫並開採山林樟腦。',
      '1887 年成立「臺東直隸州」，清廷官治機構首度實質進駐卑南大社與花蓮水尾。',
    ],
    regionNotes: {
      'taipei-fu': {
        peoples: ['泰雅族（大嵙崁・大豹社・屈尺群）', '凱達格蘭族', '噶瑪蘭族'],
        summary: '北台灣烏龍茶與樟腦熱潮推動山林拓墾，大嵙崁與三角湧一帶泰雅族群與撫墾局爆發多次武裝衝突與和談。',
        terroirHighlight: '大溪・三峽樟腦熬製・北部山林藍染',
      },
      'taiwan-fu-central': {
        peoples: ['泰雅族', '賽德克族', '布農族', '邵族', '巴宰族'],
        summary: '埔里社廳成為漢人、平埔移民（巴宰・洪雅等）與高山族群交會重鎮；出磺坑石油與霧社山林開始面臨清軍撫墾推進。',
        terroirHighlight: '埔里茭白筍與甘蔗萌芽・苗栗賽夏與泰雅山產',
      },
      'tainan-fu': {
        peoples: ['西拉雅族', '大武壠族', '鄒族', '排灣族'],
        summary: '崑崙坳與浸水營古道串聯屏東平原與台東卑南，沿途原住民部落與清軍屯兵形成複雜的交涉與徵糧關係。',
        terroirHighlight: '阿里山早年林木與山區愛玉、竹筍',
      },
      'taitung-zhou': {
        peoples: ['阿美族', '卑南族', '噶瑪蘭族', '撒奇萊雅族', '排灣族'],
        summary: '清廷設臺東直隸州後，積極聯合卑南社大頭目治理後山；花蓮地區仍在 1878 年加禮宛戰火後處於劇烈人口重組期。',
        terroirHighlight: '卑南與奇萊水圳農作・花東藤編',
      },
      'qing-prov-fujian': {
        peoples: ['亮島史前南島源流背景'],
        summary: '1885 年閩台分省後金門、馬祖留隸福建省，未受臺灣撫墾局制度影響。',
        terroirHighlight: '閩海漁業與金門早期旱作',
      },
    },
  },
  'japanese-era': {
    headline: '理蕃隘勇線、集團移住與霧社事件的悲壯抗爭（1895–1945）',
    summary:
      '日本總督府以現代警察與軍火推進「理蕃事業」：1910–1915 年佐久間左馬太發動「五年理蕃計畫」架設通電鐵絲網隘勇線，爆發太魯閣戰役（1914）與布農大分事件（1915）；1930 年霧社事件震撼總督府，促使全面加速「集團移住」政策，同時也由鳥居龍藏、森丑之助與伊能嘉矩奠定台灣最早的系統性原住民人類學紀錄。',
    keyShifts: [
      '「五年理蕃計畫」強行收繳部落獵槍並架設隘勇線，奪取全臺樟腦與紅檜森林專賣權。',
      '1914 年太魯閣戰役、1915 年布農拉庫拉庫溪大分事件、1930 年賽德克族「霧社事件」相繼爆發。',
      '總督府推行「集團移住」，強迫深山部落遷往淺山定耕水稻（如清流部落），同時禁絕文面與傳統祭儀。',
      '鳥居龍藏、森丑之助、鹿野忠雄等學者留下數千張珍貴百年原住民影像與民族誌調查。',
    ],
    regionNotes: {
      'taiheki-shu': {
        peoples: ['泰雅族（烏來・南澳・大同）', '凱達格蘭族'],
        summary: '臺北州透過烏來與羅東太平山林業鐵道推進，將泰雅傳統獵場改劃為官營紅檜林區，並禁止族人傳統文面與出草。',
        terroirHighlight: '太平山林業・烏來溫泉與桂竹筍轉型',
      },
      'shinchiku-shu': {
        peoples: ['泰雅族（大豹社・尖石・泰安）', '賽夏族（五峰・南庄）'],
        summary: '角板山與三峽大豹社（1900–1907）為北台最慘烈隘勇線抗爭戰場；戰後桃園角板山一帶成為總督府推行「樟腦與梯田定耕」示範區。',
        terroirHighlight: '角板山香菇與水蜜桃前身・北台隘勇線樟腦',
      },
      'taichu-shu': {
        peoples: ['賽德克族', '泰雅族', '布農族', '邵族'],
        summary: '1930 年莫那・魯道領導「霧社事件」抗暴；1934 年日月潭水電廠築壩蓄水淹沒邵族祖居地，迫使族人遷居德化社（伊達邵）。',
        terroirHighlight: '霧社清流部落川中島稻作・水沙連湖畔杵音記憶',
      },
      'tainan-shu': {
        peoples: ['鄒族（阿里山達邦・特富野）', '西拉雅族'],
        summary: '1912 年阿里山森林鐵路通車後，鄒族傳統獵場轉為巨大紅檜伐木場；平埔族人則普遍在戶口調查中被註記為「熟番」。',
        terroirHighlight: '阿里山林業・鄒族高山茶與咖啡早期試種',
      },
      'takao-shu': {
        peoples: ['排灣族', '魯凱族', '布農族', '卡那卡那富族', '拉阿魯哇族'],
        summary: '總督府沿六龜、旗山與潮州、恆春設置山地警備線，將部分茂林與霧臺部落集中移住並試辦山地定耕。',
        terroirHighlight: '高屏山區愛玉、山蘇與排灣古琉璃珠保存',
      },
      'karenko-cho': {
        peoples: ['太魯閣族', '阿美族', '布農族', '撒奇萊雅族', '噶瑪蘭族'],
        summary: '1914 年總督府動員近兩萬軍警攻打太魯閣各社（太魯閣戰役），並於 1915 年在卓溪大分與布農族拉荷・阿雷爆發長期衝突。',
        terroirHighlight: '花蓮太魯閣採礦林產・太巴塱濕地稻作',
      },
      'taito-cho': {
        peoples: ['阿美族', '卑南族', '布農族', '排灣族', '達悟族（蘭嶼）'],
        summary: '1914 年南迴「浸水營」與台東內本鹿駐在所陸續設立；紅頭嶼（蘭嶼）被總督府列為人類學學術保留區，少受商業開發干擾。',
        terroirHighlight: '蘭嶼拼板舟與飛魚文化完整留存・池上縱谷農耕',
      },
      'hoko-cho': {
        peoples: ['史前海峽南島過渡遺跡'],
        summary: '澎湖廳於日治時期維持水產要港建制，考古學者開始於七美與馬公周邊發掘史前石器遺跡。',
        terroirHighlight: '七美玄武岩考古與馬公水產加工',
      },
      'roc-fujian-islands': {
        peoples: ['亮島史前南島源流背景'],
        summary: '金門與馬祖屬中華民國福建省，未在臺灣總督府五州三廳理蕃體制之內。',
        terroirHighlight: '金門高粱早期旱作與閩東漁村',
      },
    },
  },
};

export const INDIGENOUS_MAP_LAYERS: Record<HistoricalEraId, EraIndigenousMapLayer> = {
  austronesian: {
    caption: '南島文化圈傳統領袖聚落與跨海台灣玉航線',
    lines: [],
    markers: [],
  },
  'dutch-spanish': {
    caption: '原民地標：新港／麻豆／大肚王國／崇爻採金道（1624–1662）',
    lines: [
      {
        d: 'M 377 231 Q 366 160 356 208 Q 375 110 393 29',
        stroke: '#5B6948',
        strokeWidth: 1.4,
        dashArray: '3 3',
        label: '多羅滿砂金海陸連通線',
      },
    ],
    markers: [
      {
        id: 'voc-sinkan',
        name: '新港社（Sinkan）',
        subLabel: '《新港文書》羅馬字發源',
        peoples: '西拉雅族',
        x: 166,
        y: 390,
        align: 'right',
        regionId: 'voc-tayouan',
        linkedImageId: 'sinkan-manuscript-1754',
        summary: '荷蘭最先結盟之西拉雅大社，習得拉丁字母拼寫母語，留下珍貴《新港文書》番契。',
      },
      {
        id: 'voc-madou',
        name: '麻豆社（Mattau）',
        subLabel: '1635 麻豆協約',
        peoples: '西拉雅族',
        x: 158,
        y: 373,
        align: 'left',
        regionId: 'voc-tayouan',
        linkedImageId: 'dapper-1670-formosa-natives',
        summary: '台江內海北岸最具軍事勢力的西拉雅大社，1635 年後與荷軍締約並參與地方會議。',
      },
      {
        id: 'voc-middag',
        name: '大肚王國核心社',
        subLabel: '1644–1645 與荷軍議和',
        peoples: '拍瀑拉族等五族聯盟',
        x: 209,
        y: 205,
        align: 'left',
        regionId: 'midag-plains',
        linkedImageId: 'dutch-1640-formosa-map',
        summary: '「白晝王」甘仔轄・阿拉米領銜之跨族群部落王國，對等抵禦荷蘭東印度公司北擴。',
      },
      {
        id: 'voc-pimaba',
        name: '卑南覓大社（Pimaba）',
        subLabel: '1638 東岸地方會議',
        peoples: '卑南族・阿美族',
        x: 298,
        y: 448,
        align: 'right',
        regionId: 'east-indigenous',
        summary: '控制花東縱谷南段與東海岸交通要衝的強大部落，荷蘭探金隊多次仰賴其引導。',
      },
    ],
  },
  'ming-zheng': {
    caption: '原民地標：1670 沙轆社戰場・水沙連・瑯嶠諸社',
    lines: [
      {
        d: 'M 152 393 Q 178 300 213 179',
        stroke: '#8B3E2F',
        strokeWidth: 1.4,
        dashArray: '4 3',
        label: '北路軍屯推進與沙轆社之役路線',
      },
    ],
    markers: [
      {
        id: 'mz-salu',
        name: '沙轆社（Salach）',
        subLabel: '1670 抗鄭軍之役',
        peoples: '拍瀑拉族（大肚王國）',
        x: 213,
        y: 179,
        align: 'left',
        regionId: 'tianxing-zhou',
        summary: '1670 年鄭氏將領劉國軒率軍北征大肚王國，於沙轆社爆發慘烈衝突，重創中部平埔聯盟。',
      },
      {
        id: 'mz-shashalian',
        name: '水沙連自主原鄉',
        subLabel: '1682 內山未設治區',
        peoples: '邵族・布農族',
        x: 268,
        y: 252,
        align: 'right',
        regionId: 'ming-east-frontier',
        linkedImageId: 'kangxi-taiwan-map-detail',
        summary: '明鄭軍屯未及中央山脈內山，日月潭周邊仍由邵族與布農族完全自主生活。',
      },
      {
        id: 'mz-lonkjouw',
        name: '瑯嶠十八社',
        subLabel: '南疆自主部落聯盟',
        peoples: '排灣族・斯卡羅族',
        x: 242,
        y: 582,
        align: 'left',
        regionId: 'wannian-zhou',
        summary: '位於二仁溪屯田南緣之外的恆春半島山海要塞，維持排灣與斯卡羅領袖自治。',
      },
    ],
  },
  'qing-early': {
    caption: '原民地標：1731 大甲西社抗清・1867 羅妹號・1874 牡丹社',
    lines: [
      {
        d: 'M 213 179 Q 252 215 268 252',
        stroke: '#6B4E2B',
        strokeWidth: 1.4,
        dashArray: '3 3',
        label: '19 世紀平埔內遷埔里路線',
      },
      {
        d: 'M 248 560 L 298 448 L 359 302 L 377 231',
        stroke: '#41655B',
        strokeWidth: 1.35,
        dashArray: '2 3',
        label: '平埔族群東遷花東廊道',
      },
    ],
    markers: [
      {
        id: 'qe-dajiaxi',
        name: '大甲西社（1731 起義）',
        subLabel: '跨社平埔抗清事件',
        peoples: '道卡斯・拍瀑拉・巴宰族',
        x: 213,
        y: 179,
        align: 'left',
        regionId: 'qing-zhuluo-north',
        linkedImageId: 'han-indigenous-contract-1860',
        summary: '雍正九年因勞役過重引發中部最大規模平埔抗清起義，其後岸裡社協助平定並影響中部番大租格局。',
      },
      {
        id: 'qe-puli',
        name: '水沙連・骨宗事件',
        subLabel: '1725 入山與平埔遷入',
        peoples: '邵族・巴宰・埔里平埔',
        x: 268,
        y: 252,
        align: 'right',
        regionId: 'qing-boundary-east',
        linkedImageId: 'thao-sun-moon-lake-pestle',
        summary: '1725 年水沙連各社抗租與清軍入山後，19 世紀初西部平埔族群更集體獲邀入墾埔里盆地。',
      },
      {
        id: 'qe-mudan',
        name: '牡丹社石門戰場（1874）',
        subLabel: '南岬之盟與開山撫番轉折',
        peoples: '排灣族・斯卡羅族',
        x: 250,
        y: 552,
        align: 'right',
        regionId: 'qing-fengshan',
        linkedImageId: 'mudan-incident-1874',
        summary: '1867 年卓杞篤締結「南岬之盟」後，1874 年牡丹社頭目阿祿古父子浴血抵抗日軍，徹底改寫清廷治臺政策。',
      },
      {
        id: 'qe-rover',
        name: '龜仔角・南岬之盟',
        subLabel: '1867 羅妹號事件',
        peoples: '斯卡羅族（瑯嶠十八社）',
        x: 255,
        y: 571,
        align: 'right',
        regionId: 'qing-fengshan',
        linkedImageId: 'rover-expedition-1867',
        summary: '瑯嶠大頭目卓杞篤以對等姿態與美國駐廈門領事李仙得締結海難救援協議。',
      },
    ],
  },
  'qing-province': {
    caption: '原民地標：1875 八通關／浸水營古道・1878 加禮宛・大豹社前線',
    lines: [
      {
        d: 'M 252 292 L 283 290 L 309 337 L 349 292',
        stroke: '#9E482A',
        strokeWidth: 1.75,
        dashArray: '4 2',
        label: '八通關越嶺古道（中路開山撫番）',
      },
      {
        d: 'M 229 492 L 253 512 L 298 448',
        stroke: '#2B6156',
        strokeWidth: 1.6,
        dashArray: '4 2',
        label: '浸水營・崑崙坳南路越嶺道',
      },
    ],
    markers: [
      {
        id: 'qp-dabao',
        name: '大嵙崁・大豹社撫墾前線',
        subLabel: '樟腦拓墾與泰雅抗清',
        peoples: '泰雅族',
        x: 346,
        y: 76,
        align: 'left',
        regionId: 'taipei-fu',
        linkedImageId: 'torii-atayal-tattooed-woman',
        summary: '劉銘傳設立大嵙崁撫墾局強拓山區樟腦與林地，與泰雅族爆發激烈山林攻防。',
      },
      {
        id: 'qp-kaliwan',
        name: '加禮宛事件（1878）',
        subLabel: '達固部灣撒奇萊雅抗清',
        peoples: '噶瑪蘭族・撒奇萊雅族',
        x: 377,
        y: 231,
        align: 'right',
        regionId: 'taitung-zhou',
        linkedImageId: 'torii-kaliwan-kavalan',
        summary: '清軍駐紮奇萊平原引發衝突，加禮宛噶瑪蘭族與達固部灣撒奇萊雅族聯手抗清，戰後撒奇萊雅族隱身百年。',
      },
      {
        id: 'qp-batongguan',
        name: '八通關中路撫墾道',
        subLabel: '橫貫玉山北麓・布農領域',
        peoples: '布農族・鄒族',
        x: 283,
        y: 290,
        align: 'left',
        regionId: 'taiwan-fu-central',
        linkedImageId: 'bunun-attire-loc',
        summary: '總兵吳光亮於 1875 年開鑿貫穿竹山、東埔至玉里之八通關古道，布農族首度面對帝國常駐兵勇。',
      },
    ],
  },
  'japanese-era': {
    caption: '原民地標：北臺隘勇線・1914 太魯閣・1915 大分・1930 霧社事件',
    lines: [
      {
        d: 'M 366 92 L 339 103 L 325 126 L 283 131 L 303 225',
        stroke: '#A8422B',
        strokeWidth: 1.8,
        dashArray: '2 2',
        label: '北台灣通電鐵絲網隘勇線推進帶',
      },
    ],
    markers: [
      {
        id: 'jp-wulai-fuxing',
        name: '大豹社・角板山隘勇線',
        subLabel: '1900–1907 北路理蕃攻防',
        peoples: '泰雅族',
        x: 339,
        y: 103,
        align: 'left',
        regionId: 'shinchiku-shu',
        linkedImageId: 'torii-atayal-tattooed-woman',
        summary: '泰雅大豹社總頭目瓦旦・燮促率眾對抗總督府隘勇線推進達七年，是北台灣最壯烈的原民抗日戰役之一。',
      },
      {
        id: 'jp-wushe',
        name: '霧社事件（1930）',
        subLabel: '莫那・魯道・馬赫坡社',
        peoples: '賽德克族德克達亞群',
        x: 303,
        y: 225,
        align: 'left',
        regionId: 'taichu-shu',
        linkedImageId: 'mona-rudao-seediq-leaders',
        summary: '1930 年 10 月賽德克族六社起義抗暴震驚東亞，戰後餘生族人被強迫集體移住至清流（川中島）部落。',
      },
      {
        id: 'jp-truku',
        name: '太魯閣戰役（1914）',
        subLabel: '佐久間左馬太五年理蕃最終戰',
        peoples: '太魯閣族',
        x: 356,
        y: 208,
        align: 'right',
        regionId: 'karenko-cho',
        summary: '總督府動員陸軍與警察近兩萬人分東西兩路進擊立霧溪峽谷，強勢結束太魯閣族長期山林自主。',
      },
      {
        id: 'jp-dafen',
        name: '大分事件（1915）',
        subLabel: '拉荷・阿雷玉山游擊戰',
        peoples: '布農族',
        x: 309,
        y: 337,
        align: 'right',
        regionId: 'karenko-cho',
        linkedImageId: 'bunun-attire-loc',
        summary: '布農族拉荷・阿雷兄弟於拉庫拉庫溪發起大分駐在所襲擊，並以游擊戰對抗總督府直到 1933 年始和解下山。',
      },
      {
        id: 'jp-lanyu',
        name: '紅頭嶼人類學保留區',
        subLabel: '達悟族海洋生活完整存續',
        peoples: '達悟族（雅美族）',
        x: 369,
        y: 571,
        align: 'left',
        regionId: 'taito-cho',
        linkedImageId: 'yami-tatala-boats',
        summary: '日治時期劃設為禁止移入開發的研究保留區，使達悟族地下屋、拼板舟與飛魚祭典得以完整保留。',
      },
    ],
  },
};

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
