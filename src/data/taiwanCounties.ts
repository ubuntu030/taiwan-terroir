export type RegionId = 'north' | 'central' | 'south' | 'east' | 'islands';

export type SpecialtyCategory = '農產' | '美食' | '伴手禮' | '工藝' | '茶飲';

export interface SpecialtyItem {
  name: string;
  category: SpecialtyCategory;
  season: string;
  flavorNote: string;
  description: string;
}

export interface CountyProfile {
  id: string;
  moiName: string;
  displayName: string;
  englishName: string;
  region: RegionId;
  regionLabel: string;
  tagline: string;
  stampText: string;
  accentColor: string;
  mapFill: string;
  mapHoverFill: string;
  overview: string;
  landmarks: string[];
  specialties: SpecialtyItem[];
}

export const REGION_TABS: { id: 'all' | RegionId; label: string; en: string }[] = [
  { id: 'all', label: '全臺二十二縣市', en: 'ALL' },
  { id: 'north', label: '北部', en: 'NORTH' },
  { id: 'central', label: '中部', en: 'CENTRAL' },
  { id: 'south', label: '南部', en: 'SOUTH' },
  { id: 'east', label: '東部', en: 'EAST' },
  { id: 'islands', label: '離島', en: 'ISLANDS' },
];

export function normalizeTwText(input: string): string {
  return input.trim().toLowerCase().replace(/台/g, '臺');
}

export const TAIWAN_COUNTIES: CountyProfile[] = [
  {
    id: 'keelung',
    moiName: '基隆市',
    displayName: '基隆市',
    englishName: 'Keelung City',
    region: 'north',
    regionLabel: '北部・山海雨港',
    tagline: '山城階梯與海霧交會，鑲著炭火海味的百年港埠',
    stampText: '雨港',
    accentColor: '#2B5B6C',
    mapFill: '#DCE3E1',
    mapHoverFill: '#C85A32',
    overview:
      '三面環山、一面迎向東海的天然深水良港。終年豐沛的雨霧塑造出依山而建的階梯巷弄與防空洞記憶，漁船入港帶來現流海味，也讓廟口與港邊成為北台灣最富煙火氣的庶民食堂。',
    landmarks: ['正濱漁港色彩屋', '和平島地質公園', '基隆廟口夜市'],
    specialties: [
      {
        name: '手工天婦羅與吉古拉',
        category: '美食',
        season: '四季皆宜',
        flavorNote: '鮮魚漿香・彈韌炭焙',
        description:
          '以現撈鯊魚與旗魚漿拍打成型，碳烤成管狀的「吉古拉」與油炸天婦羅是正濱漁港最具代表性的港味。',
      },
      {
        name: '鼎邊趖',
        category: '美食',
        season: '四季皆宜',
        flavorNote: '米漿滑韌・乾貨高湯',
        description:
          '在來米漿沿熱鍋邊緣澆淋成薄片，搭佐肉羹、蝦仁羹、金針與香菇熬煮清湯，濃縮山海乾貨精華。',
      },
      {
        name: '咖哩酥與鳳梨酥老餅',
        category: '伴手禮',
        season: '節慶熱銷',
        flavorNote: '鹹甜層次・酥皮醇香',
        description:
          '百年餅舖揉合日式咖哩辛香與傳統綠豆沙油皮，外酥內潤，見證基隆港貿易往來的味覺融合。',
      },
      {
        name: '鎖管（小卷）漁貨',
        category: '農產',
        season: '夏季 6–9 月',
        flavorNote: '清甜脆彈・海潮鮮韻',
        description:
          '夏夜海面漁火點點，船凍現撈的鎖管肉質厚實甘甜，川燙或做成小卷醬皆是港都夏日餐桌主角。',
      },
    ],
  },
  {
    id: 'taipei',
    moiName: '臺北市',
    displayName: '臺北市',
    englishName: 'Taipei City',
    region: 'north',
    regionLabel: '北部・盆地城廓',
    tagline: '大稻埕茶香與山林湯泉共築的都會生活美學',
    stampText: '城中',
    accentColor: '#234E3F',
    mapFill: '#D8E0D8',
    mapHoverFill: '#C85A32',
    overview:
      '台北盆地四周環繞大屯火山群與雪山尾稜，淡水河與基隆河在此交會。從清代大稻埕的茶葉南北貨集散，到現代街區的獨立書店與咖啡烘焙，展現老城肌理與當代策展並行的節奏。',
    landmarks: ['大稻埕迪化街', '北投溫泉博物館', '貓空茶山'],
    specialties: [
      {
        name: '木柵鐵觀音',
        category: '茶飲',
        season: '春冬兩季',
        flavorNote: '重焙火韻・熟果喉甘',
        description:
          '貓空丘陵以紅心歪尾桃茶樹精製，歷經反覆布包揉捻與中重度烘焙，茶湯琥珀透亮、底蘊溫潤。',
      },
      {
        name: '大稻埕南北乾貨與烏魚子',
        category: '伴手禮',
        season: '冬春節慶',
        flavorNote: '綿密濃郁・海洋旨味',
        description:
          '迪化街百年商行嚴選日曬烏魚子、香菇與漢方藥膳香料包，延續台北最講究的歲時年禮傳統。',
      },
      {
        name: '永康牛肉麵與滷肉飯',
        category: '美食',
        season: '四季皆宜',
        flavorNote: '醬香膠質・紅燒辛芳',
        description:
          '融合眷村紅燒湯頭與台式手切帶皮滷肉，呈現台北盆地多元移民匯聚而成的經典城市滋味。',
      },
      {
        name: '北投窯燒與生活陶器',
        category: '工藝',
        season: '全年展售',
        flavorNote: '樸實釉色・火山土韻',
        description:
          '承襲北投貴子坑高嶺土與早年製陶工藝，結合當代茶席器皿設計，手感溫潤沉靜。',
      },
    ],
  },
  {
    id: 'new-taipei',
    moiName: '新北市',
    displayName: '新北市',
    englishName: 'New Taipei City',
    region: 'north',
    regionLabel: '北部・山海環抱',
    tagline: '從坪林茶霧、鶯歌窯火到北海岸浪花的大地畫卷',
    stampText: '山海',
    accentColor: '#3A6351',
    mapFill: '#E1E5DA',
    mapHoverFill: '#C85A32',
    overview:
      '環繞台北盆地的廣闊山海地帶，兼具東北角奇岩岬灣、坪林翡翠水庫集水區與鶯歌陶瓷重鎮。城鄉之間距離短促，清晨還能在山谷品茗，午後便能抵達海岸線吹風看潮。',
    landmarks: ['九份山城', '坪林茶業博物館', '鶯歌陶瓷老街'],
    specialties: [
      {
        name: '坪林文山包種茶',
        category: '茶飲',
        season: '春季 4–5 月',
        flavorNote: '蘭桂清香・甘鮮爽口',
        description:
          '翡翠水庫上游雲霧滋養的青心烏龍，採輕發酵工藝保留天然幽雅花香，有「南烏龍、北包種」美譽。',
      },
      {
        name: '三峽碧螺春綠茶',
        category: '茶飲',
        season: '春夏採收',
        flavorNote: '鮮爽豆香・碧綠澄澈',
        description:
          '以青心柑仔品種嫩芽不發酵炒菁而成，茶湯清翠甘甜，帶著獨特綠豆與蔬菜清香。',
      },
      {
        name: '鶯歌陶瓷茶器',
        category: '工藝',
        season: '全年展售',
        flavorNote: '溫潤胎土・柴燒自然',
        description:
          '台灣陶瓷文化搖籃，從手拉坯茶壺、冰裂釉杯到現代生活餐具，凝結百年窯業職人技藝。',
      },
      {
        name: '九份芋圓與金山地瓜',
        category: '美食',
        season: '秋冬盛產',
        flavorNote: 'Q彈蜜甜・火山紅土香',
        description:
          '北海岸火山灰紅土孕育的台農 66 號紅心甘藷，綿密香甜；搭配山城手工搓製芋圓，暖心耐嚼。',
      },
    ],
  },
  {
    id: 'taoyuan',
    moiName: '桃園市',
    displayName: '桃園市',
    englishName: 'Taoyuan City',
    region: 'north',
    regionLabel: '北部・埤塘台地',
    tagline: '千塘映天光，客家米食與大溪木藝交織的台地風景',
    stampText: '桃源',
    accentColor: '#8B6542',
    mapFill: '#E7DFD2',
    mapHoverFill: '#C85A32',
    overview:
      '昔日「千塘之鄉」以卵石埤塘灌溉出豐饒台地，也匯聚閩南、客家、原住民族與眷村文化。大漢溪畔的大溪老街保有巴洛克山牆與傳統木器行，復興山區則盛產高山蜜桃與茶葉。',
    landmarks: ['大溪老街木藝館', '拉拉山巨木群', '新屋永安漁港'],
    specialties: [
      {
        name: '大溪黑豆干與豆類滷味',
        category: '美食',
        season: '四季皆宜',
        flavorNote: '焦糖滷香・紮實豆韻',
        description:
          '使用大漢溪純淨水質製坯，經焦糖上色與中藥老滷反覆慢燉，咬下緊實彈牙、豆香濃厚。',
      },
      {
        name: '拉拉山水蜜桃',
        category: '農產',
        season: '夏季 6–8 月',
        flavorNote: '多汁蜜甜・柔嫩細緻',
        description:
          '栽植於海拔一千四百公尺以上雲霧帶，日夜溫差造就果肉飽滿細綿、香氣濃郁的高山珍果。',
      },
      {
        name: '龍潭東方美人與龍泉茶',
        category: '茶飲',
        season: '夏季 6–7 月',
        flavorNote: '蜜果熟香・絲滑回甘',
        description:
          '桃園丘陵紅土孕育的特色茶區，夏季經小綠葉蟬著涎後茶湯泛著天然蜂蜜與熟果甜香。',
      },
      {
        name: '大溪傳統木器與神桌工藝',
        category: '工藝',
        season: '全年展售',
        flavorNote: '榫卯精巧・檜木清芬',
        description:
          '沿大漢溪林木集散發展出的細木作與漆器工藝，現今延伸至居家食器、文具與溫潤木托盤。',
      },
    ],
  },
  {
    id: 'hsinchu-city',
    moiName: '新竹市',
    displayName: '新竹市',
    englishName: 'Hsinchu City',
    region: 'north',
    regionLabel: '北部・九降風城',
    tagline: '九降風吹乾了米粉與柿餅，也吹響百年竹塹古城鐘聲',
    stampText: '風城',
    accentColor: '#5B6E7D',
    mapFill: '#DFDFE2',
    mapHoverFill: '#C85A32',
    overview:
      '舊稱竹塹的北台灣最早開發城市之一，每年秋冬強勁乾燥的「九降風」掠過頭前溪口，成為天然風乾室，成就米粉與玻璃兩大名產，與城隍廟周邊的古早小吃共同守護老城韻味。',
    landmarks: ['新竹都城隍廟', '新竹玻璃工藝博物館', '南寮十七公里海岸'],
    specialties: [
      {
        name: '新竹純米米粉',
        category: '農產',
        season: '秋冬九降風季',
        flavorNote: '米香柔韌・清爽彈牙',
        description:
          '以在來米歷經十七道工序壓絲日曬，借九降風自然風乾，無論炒米粉或湯米粉皆能飽吸湯汁不斷裂。',
      },
      {
        name: '海瑞槓丸（新竹貢丸）',
        category: '美食',
        season: '四季皆宜',
        flavorNote: '鮮肉脆彈・肉汁飽滿',
        description:
          '嚴選溫體豬後腿肉以木棒捶打（槓）成膠黏肉漿，手工捏製下鍋，脆口彈牙毫無粉感。',
      },
      {
        name: '竹塹餅',
        category: '伴手禮',
        season: '四季皆宜',
        flavorNote: '蔥油鹹香・冬瓜甜潤',
        description:
          '將紅蔥酥、五花肉丁、白芝麻與糖漬冬瓜包入酥脆餅皮，鹹甜交錯不膩口，是老竹塹代表喜餅。',
      },
      {
        name: '新竹吹製玻璃工藝',
        category: '工藝',
        season: '全年展售',
        flavorNote: '晶透流光・手工塑形',
        description:
          '因天然氣與矽砂資源興起的玻璃產業，轉化為實心雕塑與吹製杯皿，折射風城的清透光影。',
      },
    ],
  },
  {
    id: 'hsinchu-county',
    moiName: '新竹縣',
    displayName: '新竹縣',
    englishName: 'Hsinchu County',
    region: 'north',
    regionLabel: '北部・客庄丘陵',
    tagline: '曬柿金盤、膨風茶韻與尖石雲海裡的客家族群智慧',
    stampText: '客庄',
    accentColor: '#B55B34',
    mapFill: '#EAE0D0',
    mapHoverFill: '#C85A32',
    overview:
      '從新埔、北埔的客家紅磚聚落一路攀升至雪霸山脈前緣的尖石與五峰部落。秋季新埔旱坑里滿院金黃曬柿架，與北埔、峨眉茶廠飄出的蜜香紅茶味，構成最具季節儀式感的丘陵地景。',
    landmarks: ['新埔味衛佳柿餅園區', '北埔老街聚落', '內灣與司馬庫斯'],
    specialties: [
      {
        name: '東方美人茶（膨風茶）',
        category: '茶飲',
        season: '夏季 6–8 月',
        flavorNote: '熟果蜜香・琥珀甘醇',
        description:
          '北埔與峨眉名產，茶芽經小綠葉蟬吸食後產生獨特芳香物質，白毫顯露、沖泡出天然蜜糖果韻。',
      },
      {
        name: '新埔日曬柿餅',
        category: '伴手禮',
        season: '秋季 9–12 月',
        flavorNote: '軟糯Q甜・日照果霜',
        description:
          '乘著九降風在竹篩上反覆日曬與手工捏壓，石柿與牛心柿外皮結出細白柿霜、內心流露琥珀果蜜。',
      },
      {
        name: '客家擂茶與板條',
        category: '美食',
        season: '四季皆宜',
        flavorNote: '穀豆焙香・米皮滑嫩',
        description:
          '以陶缽擂棒現磨茶葉、芝麻、花生與多種豆穀沖泡熱飲，配上一碗油蔥香噴噴的新埔手切粄條。',
      },
      {
        name: '關西仙草',
        category: '農產',
        season: '秋冬採收',
        flavorNote: '草本甘涼・膠質濃滑',
        description:
          '關西丘陵氣候溫濕產出高品質仙草乾，經數小時慢火熬煉膠質，製成燒仙草、仙草茶或仙草雞湯。',
      },
    ],
  },
  {
    id: 'yilan',
    moiName: '宜蘭縣',
    displayName: '宜蘭縣',
    englishName: 'Yilan County',
    region: 'north',
    regionLabel: '北部・蘭陽平原',
    tagline: '龜山島守望的沖積扇平原，冬雨滋養出蔥香與溫泉煙嵐',
    stampText: '蘭陽',
    accentColor: '#2E6254',
    mapFill: '#D4E1D9',
    mapHoverFill: '#C85A32',
    overview:
      '雪山山脈與中央山脈合抱的三角平原，面對太平洋與龜山島。東北季風帶來的充沛冬雨與地下湧泉，讓蘭陽平原水田連綿、蔬菜鮮嫩，同時保有傳統歌仔戲與木偶工藝的人文溫度。',
    landmarks: ['龜山島與烏石港', '礁溪溫泉公園', '國立傳統藝術中心'],
    specialties: [
      {
        name: '三星青蔥與上將梨',
        category: '農產',
        season: '蔥全年・梨夏秋',
        flavorNote: '蔥白甜脆・果肉雪梨汁多',
        description:
          '蘭陽溪上游清泉與礫質土壤孕育的三星蔥，蔥白長達十五公分以上，清甜不嗆，做成蔥油餅香氣四溢。',
      },
      {
        name: '宜蘭鴨賞與膽肝',
        category: '伴手禮',
        season: '秋冬傳統製作',
        flavorNote: '甘蔗煙燻・鹹香醇厚',
        description:
          '先醃漬風乾再以甘蔗與木炭燻烤入味，切片拌蒜苗或白醋是蘭陽辦桌最具代表性的下酒冷盤。',
      },
      {
        name: '蜜餞金棗與牛舌餅',
        category: '伴手禮',
        season: '冬季金棗盛產',
        flavorNote: '柑橘酸甜・薄脆奶香',
        description:
          '礁溪與員山盛產金棗，連皮糖漬後酸甜潤喉；極薄烘烤的宜蘭牛舌餅酥脆輕盈，老少咸宜。',
      },
      {
        name: '糕渣與卜肉',
        category: '美食',
        season: '四季皆宜',
        flavorNote: '外酥內燙・雞豚高湯凍',
        description:
          '「外冷內熱」的蘭陽手路菜代表：高湯熬成凍後裹粉油炸，入口瞬間化為燙口濃郁鮮湯。',
      },
    ],
  },
  {
    id: 'miaoli',
    moiName: '苗栗縣',
    displayName: '苗栗縣',
    englishName: 'Miaoli County',
    region: 'central',
    regionLabel: '中部・山林桐花',
    tagline: '紅磚窯煙、五月桐雪與南庄桂花釀的慢活山城',
    stampText: '山城',
    accentColor: '#7A5440',
    mapFill: '#E5DBD0',
    mapHoverFill: '#C85A32',
    overview:
      '八成以上為丘陵山地的苗栗，舊山線鐵道穿越勝興隧道與魚藤坪斷橋，記錄山林拓墾史。客家庄的醃漬發酵智慧與藺草編織工藝，在春雪油桐花與冬日草莓紅果間流轉。',
    landmarks: ['勝興車站與龍騰斷橋', '南庄老街', '苑裡藺草文化館'],
    specialties: [
      {
        name: '大湖草莓',
        category: '農產',
        season: '冬春 12–4 月',
        flavorNote: '鮮紅馥郁・酸甜平衡',
        description:
          '大湖盆地冷涼日照充足，每年冬末結出飽滿艷紅的香水與豐香草莓，從鮮果到果醬皆迷人。',
      },
      {
        name: '苑裡藺草編織工藝',
        category: '工藝',
        season: '全年展售',
        flavorNote: '天然草香・透氣細密',
        description:
          '大安溪口三角藺草經曝曬捶軟後純手工編織成草帽與草蓆，吸濕透氣並散發淡淡清香。',
      },
      {
        name: '客家桔醬與福菜',
        category: '伴手禮',
        season: '秋冬釀製',
        flavorNote: '酸香開胃・日曬陳韻',
        description:
          '酸桔熬煮的金色沾醬配白斬雞堪稱絕配；公館芥菜經日曬醃漬成福菜，熬煮排骨湯甘醇深厚。',
      },
      {
        name: '南庄桂花釀與三義木雕',
        category: '工藝',
        season: '全年展售',
        flavorNote: '幽雅花蜜・樟木雕韻',
        description:
          '三義木雕藝術深厚，南庄則以新鮮桂花搭配麥芽冰糖慢熬成金黃桂花釀，佐冰品或熱茶皆宜。',
      },
    ],
  },
  {
    id: 'taichung',
    moiName: '臺中市',
    displayName: '臺中市',
    englishName: 'Taichung City',
    region: 'central',
    regionLabel: '中部・糕餅文化都',
    tagline: '從太陽餅酥皮到大甲芋香，橫跨海線至梨山雪峰的從容生活',
    stampText: '中都',
    accentColor: '#9E5834',
    mapFill: '#EBE1CE',
    mapHoverFill: '#C85A32',
    overview:
      '氣候溫和朗爽的中台灣核心，西臨大甲與清水海線濕地，東達海拔兩千公尺以上的梨山武陵高山。深厚的漢餅烘焙工藝與現代文創街區並存，塑造出台灣最具代表性的糕餅之都與飲茶風景。',
    landmarks: ['台中國家歌劇院', '高美濕地', '宮原眼科與舊城區'],
    specialties: [
      {
        name: '傳統太陽餅與奶油酥餅',
        category: '伴手禮',
        season: '四季皆宜',
        flavorNote: '百層酥皮・麥芽清甜',
        description:
          '師傅手工桿出多層油酥，包裹純正麥芽糖心低溫烘烤，入口酥鬆化開、甜而不黏牙。',
      },
      {
        name: '大甲檳榔心芋',
        category: '農產',
        season: '秋末至春',
        flavorNote: '粉糯綿密・芋香撲鼻',
        description:
          '大安溪與大甲溪沖積黑砂土孕育，切開可見細密紫色紋理，製作芋頭酥、芋泥或佛跳牆皆為首選。',
      },
      {
        name: '梨山高山烏龍茶',
        category: '茶飲',
        season: '春冬兩季',
        flavorNote: '冷冽山頭氣・花果清甜',
        description:
          '種植於兩千公尺高海拔雲霧山坡，葉肉肥厚、茶膠質豐富，茶湯澄黃清透且耐沖泡。',
      },
      {
        name: '大麵羹與東泉辣椒醬料理',
        category: '美食',
        season: '四季皆宜',
        flavorNote: '鹹香滑溜・甜辣提鮮',
        description:
          '台中舊城特有的鹼味粗麵條配油蔥蝦米與菜脯，再淋上一匙在地甜辣醬，是中部人最熟悉的早餐儀式。',
      },
    ],
  },
  {
    id: 'changhua',
    moiName: '彰化縣',
    displayName: '彰化縣',
    englishName: 'Changhua County',
    region: 'central',
    regionLabel: '中部・半線古郡',
    tagline: '三百年鹿港匠師與濁水溪稻浪寫就的中台灣農業工藝史',
    stampText: '半線',
    accentColor: '#8C6239',
    mapFill: '#E6DEC9',
    mapHoverFill: '#C85A32',
    overview:
      '古名半線的彰化擁有全台首屈一指的農業產值與古蹟密度。鹿港街屋保留「一府二鹿三艋舺」時期的茶點與木雕、錫藝匠魂；南彰化田尾花海與濁水溪沖積平原，則供應全台豐美蔬果與稻米。',
    landmarks: ['鹿港天后宮與老街', '八卦山大佛', '扇形車庫'],
    specialties: [
      {
        name: '彰化肉圓',
        category: '美食',
        season: '四季皆宜',
        flavorNote: 'Q彈地瓜粉皮・筍丁肉香',
        description:
          '以低溫油泡至透明軟Q的蕃薯粉外皮，包入後腿肉塊、香菇與脆筍，淋上米醬與蒜蓉甜辣醬滋味迷人。',
      },
      {
        name: '鹿港鳳眼糕與牛舌餅',
        category: '伴手禮',
        season: '四季皆宜',
        flavorNote: '入口即化・綿軟餅心',
        description:
          '早年文人雅士品茗配茶的精緻米糕點「鳳眼糕」細雪般化於舌尖；厚實軟Q的鹿港牛舌餅則飽含麥芽香。',
      },
      {
        name: '鹿港傳統錫藝與燈籠',
        category: '工藝',
        season: '全年展售',
        flavorNote: '鍛敲溫潤・竹篾彩繪',
        description:
          '傳承數代的鹿港錫器祭具與手繪竹編燈籠，工藝極其精細，至今仍是台灣廟宇與茶席的珍貴收藏。',
      },
      {
        name: '溪湖葡萄與社頭芭樂',
        category: '農產',
        season: '夏冬兩季',
        flavorNote: '果粉飽滿・清脆清甜',
        description:
          '巨峰葡萄皮薄多汁帶著濃郁葡萄酒香，社頭珍珠芭樂則果肉厚脆清甜，展現彰化平原豐饒果實。',
      },
    ],
  },
  {
    id: 'nantou',
    moiName: '南投縣',
    displayName: '南投縣',
    englishName: 'Nantou County',
    region: 'central',
    regionLabel: '中部・高山水沙連',
    tagline: '不靠海的島嶼心臟，蘊藏日月潭紅茶與群峰茶霧',
    stampText: '水沙',
    accentColor: '#1E5242',
    mapFill: '#CFDCD3',
    mapHoverFill: '#C85A32',
    overview:
      '台灣唯一不臨海的內陸縣份，玉山、合歡山與日月潭坐落於此。豐沛高山雨霧與溫差孕育台灣最重要的茶區——從魚池台茶十八號紅玉紅茶到鹿谷凍頂烏龍、杉林溪高山茶，皆出自這片山林心臟。',
    landmarks: ['日月潭水社與向山', '清境與合歡山', '竹山與集集線'],
    specialties: [
      {
        name: '日月潭紅玉紅茶（台茶18號）',
        category: '茶飲',
        season: '夏秋採製',
        flavorNote: '天然肉桂香・薄荷清涼韻',
        description:
          '台灣山茶與緬甸大葉種配種育成，茶湯紅豔明亮，散發獨特薄荷清涼與淡雅肉桂甜香，享譽國際。',
      },
      {
        name: '鹿谷凍頂烏龍茶',
        category: '茶飲',
        season: '春冬兩季',
        flavorNote: '焙火熟韻・喉韻醇厚',
        description:
          '中發酵結合傳統炭焙技法，將青心烏龍轉化出焦糖與炒米溫潤香氣，是台灣經典烏龍代表。',
      },
      {
        name: '埔里紹興酒香與百香果',
        category: '農產',
        season: '夏秋百香果季',
        flavorNote: '酸甜熱帶果香・甘泉酒韻',
        description:
          '埔里愛蘭甘泉造就全台品質最佳的「大坪頂百香果」與陳年紹興酒香腸、紹興米糕等酒鄉風味。',
      },
      {
        name: '竹山竹編工藝與水里蛇窯',
        category: '工藝',
        season: '全年展售',
        flavorNote: '天然孟宗竹韌・柴燒落灰釉',
        description:
          '竹山百年竹藝能編出細如髮絲的茶籠與燈飾，水里蛇窯則保留傳統柴燒工藝，展現山林自然器度。',
      },
    ],
  },
  {
    id: 'yunlin',
    moiName: '雲林縣',
    displayName: '雲林縣',
    englishName: 'Yunlin County',
    region: 'central',
    regionLabel: '中部・大平原糧倉',
    tagline: '濁水溪畔醬油甕底的黑豆香，與布袋戲偶裡的江湖氣魄',
    stampText: '糧倉',
    accentColor: '#7E5D3B',
    mapFill: '#E9DFC9',
    mapHoverFill: '#C85A32',
    overview:
      '台灣最重要的農業大縣，從古坑咖啡山區一路延展至口湖烏魚子養殖漁港。北港朝天宮香火鼎盛帶動麻油與大餅工藝，西螺延平老街則林立百年黑豆純釀醬油廠，空氣裡總飄著日光曬豆的濃郁鹹香。',
    landmarks: ['西螺大橋與延平老街', '北港朝天宮', '古坑華山咖啡園區'],
    specialties: [
      {
        name: '西螺黑豆純釀醬油',
        category: '伴手禮',
        season: '全年陶甕日曬',
        flavorNote: '天然甘醇・甕底豆香',
        description:
          '嚴選台灣黑豆入陶甕日曝 120 至 180 天發酵，無化學速成，呈現深沉圓潤的壺底蔭油甘味。',
      },
      {
        name: '北港冷壓黑麻油與狀元餅',
        category: '美食',
        season: '四季皆宜',
        flavorNote: '麻香濃厚・傳統滷肉豆沙',
        description:
          '百年油車間遵循炭火焙炒壓榨芝麻油，與北港大餅的鹹香蛋黃滷肉綠豆沙同為朝聖必備年禮。',
      },
      {
        name: '古坑台灣精品咖啡',
        category: '茶飲',
        season: '秋冬採收烘焙',
        flavorNote: '堅果可可・溫潤柑橘調',
        description:
          '台灣咖啡文化原鄉，中低海拔山坡日照充足，焙出厚實滑順且帶著焦糖堅果尾韻的本土咖啡豆。',
      },
      {
        name: '虎尾毛巾與布袋戲偶工藝',
        category: '工藝',
        season: '全年展售',
        flavorNote: '細膩刺繡・精雕戲偶',
        description:
          '台灣偶戲重鎮與紡織基地，將純棉毛巾結合創意摺疊造型，並延續精緻木雕戲偶與繡服手藝。',
      },
    ],
  },
  {
    id: 'chiayi-city',
    moiName: '嘉義市',
    displayName: '嘉義市',
    englishName: 'Chiayi City',
    region: 'south',
    regionLabel: '南部・阿里山木都',
    tagline: '檜木香浮動的慢步調街區，一碗油蔥雞肉飯與沙鍋魚頭的溫柔',
    stampText: '木都',
    accentColor: '#9C5435',
    mapFill: '#E6DDD0',
    mapHoverFill: '#C85A32',
    overview:
      '阿里山林業鐵路的起點，早年大量檜木在此集散加工，留下全台最密集的日式木構建築群「檜意森活村」。這座小巧卻性格鮮明的城市，咖啡館與老木屋比鄰，宵夜文化更是深植人心。',
    landmarks: ['檜意森活村', '北門驛森鐵起點', '文化路夜市'],
    specialties: [
      {
        name: '嘉義火雞肉飯',
        category: '美食',
        season: '四季皆宜',
        flavorNote: '火雞油蔥香・粒粒米飯分明',
        description:
          '手撕嫩滑火雞胸與腿肉鋪於晶瑩白飯，澆淋黃金比例雞油、油蔥酥與醬汁，簡單卻直擊靈魂。',
      },
      {
        name: '林聰明沙鍋魚頭',
        category: '美食',
        season: '秋冬尤佳',
        flavorNote: '大骨沙茶醇厚・大白菜甘甜',
        description:
          '大骨熬湯十數小時融入大白菜、扁魚、木耳與酥炸鰱魚頭，沙茶微辣帶甜、濃郁卻不膩口。',
      },
      {
        name: '老楊與福義軒方塊酥・蛋捲',
        category: '伴手禮',
        season: '四季皆宜',
        flavorNote: '千層麥香・厚實蛋香',
        description:
          '源自嘉義眷村燒餅的方塊酥千層鬆脆，搭配芝麻與手工厚實蛋捲，是南台灣最具人氣的排隊茶點。',
      },
      {
        name: '檜木生活器物與交趾陶',
        category: '工藝',
        season: '全年展售',
        flavorNote: '天然芬多精・低溫寶石釉',
        description:
          '嘉義為交趾陶與木都重鎮，利用舊料紅檜車製茶盤與香座，並承襲色彩斑斕的廟宇交趾陶工藝。',
      },
    ],
  },
  {
    id: 'chiayi-county',
    moiName: '嘉義縣',
    displayName: '嘉義縣',
    englishName: 'Chiayi County',
    region: 'south',
    regionLabel: '南部・山海縱貫',
    tagline: '從東石蚵田踏浪而上，穿過北回歸線直達阿里山雲海咖啡莊園',
    stampText: '諸羅',
    accentColor: '#2C5C4F',
    mapFill: '#D4E0D8',
    mapHoverFill: '#C85A32',
    overview:
      '同時坐擁玉山山脈西麓與台灣海峽濕地的縣份，北回歸線穿過水上鄉。西岸東石與布袋盛產肥美牡蠣與海鹽，東側梅山、阿里山與竹崎則以雲霧高山茶及屢奪國際冠軍的鄒族精品咖啡聞名。',
    landmarks: ['阿里山森林遊樂區', '故宮南院', '東石漁人碼頭與太平雲梯'],
    specialties: [
      {
        name: '阿里山高山烏龍與金萱茶',
        category: '茶飲',
        season: '春冬兩季',
        flavorNote: '山嵐甜水・淡雅奶韻',
        description:
          '海拔一千至一千六百公尺日夜雲霧覆蓋，青心烏龍清揚高雅，台茶 12 號金萱則帶著天然溫潤乳香。',
      },
      {
        name: '阿里山鄒族精品咖啡',
        category: '茶飲',
        season: '冬春採收',
        flavorNote: '花蜜柑橘・茶感乾淨明亮',
        description:
          '栽植於阿里山鄉海拔千公尺以上山坡，水洗與蜜處理展現出媲美國際名莊的茶韻甜感與花香。',
      },
      {
        name: '東石鮮蚵與布袋海鹽',
        category: '農產',
        season: '夏秋肥美',
        flavorNote: '乳白爆漿・大海甘鮮',
        description:
          '外傘頂洲屏障形成的平靜潟湖潮間帶，讓東石牡蠣顆顆飽滿鮮甜，炭烤或蚵仔煎皆令人難忘。',
      },
      {
        name: '奮起湖鐵路便當與民雄鳳梨',
        category: '美食',
        season: '春夏鳳梨盛產',
        flavorNote: '滷排木盒香・金鑽微酸甘',
        description:
          '沿山鐵路停靠站流傳的雙主菜古早鐵路便當，與民雄紅土種植的金鑽鳳梨共築嘉義山野記憶。',
      },
    ],
  },
  {
    id: 'tainan',
    moiName: '臺南市',
    displayName: '臺南市',
    englishName: 'Tainan City',
    region: 'south',
    regionLabel: '南部・府城古都',
    tagline: '紅磚古巷與鹽田日照之間，四百年歷史熬成的台灣味覺原鄉',
    stampText: '府城',
    accentColor: '#B84B2A',
    mapFill: '#ECDCD1',
    mapHoverFill: '#C85A32',
    overview:
      '台灣建城歷史最悠久的古都，從安平熱蘭遮城、神農街老屋到北門井仔腳瓦盤鹽田。飲食文化講究高湯與時間的堆疊——清晨一碗現沖溫體牛肉湯、午間鮮魚虱目魚粥，到街角百年漢餅，處處是生活講究。',
    landmarks: ['赤崁樓與神農街', '安平古堡與樹屋', '奇美博物館與井仔腳鹽田'],
    specialties: [
      {
        name: '府城溫體牛肉湯',
        category: '美食',
        season: '四季皆宜',
        flavorNote: '甘甜蔬骨湯・粉嫩鮮肉',
        description:
          '每日清晨善化新鮮直送的本土黃牛肉切成薄片，以蔬果牛骨滾湯一沖即熟，入口鮮甜化開。',
      },
      {
        name: '安平蝦餅與百年蜜餞',
        category: '伴手禮',
        season: '四季皆宜',
        flavorNote: '酥脆鮮蝦香・漢方甘草韻',
        description:
          '以火燒蝦與劍蝦漿切片酥炸而成的非油炸／傳統蝦餅，與延平老街古法中藥醃漬蜜餞並列府城首選。',
      },
      {
        name: '玉井愛文芒果與麻豆文旦',
        category: '農產',
        season: '夏芒果・秋文旦',
        flavorNote: '豔紅蜜香・細緻回甘',
        description:
          '南台灣艷陽烘烤的玉井在欉紅愛文芒果香氣濃烈，中秋麻豆老欉文旦則果肉細米多汁、酸甜平衡。',
      },
      {
        name: '虱目魚肚粥與碗粿',
        category: '美食',
        season: '夏秋尤肥美',
        flavorNote: '魚油豐潤・在來米漿Q香',
        description:
          '西南沿海鹹水養殖的無刺虱目魚肚脂香厚實，搭配包滿火燒蝦與鹹蛋黃的黑碗粿，是府城早午餐靈魂。',
      },
    ],
  },
  {
    id: 'kaohsiung',
    moiName: '高雄市',
    displayName: '高雄市',
    englishName: 'Kaohsiung City',
    region: 'south',
    regionLabel: '南部・港都山海',
    tagline: '大港貨輪鳴笛與美濃紙傘相映，熱情奔放的海洋與水果之城',
    stampText: '港都',
    accentColor: '#2B5B73',
    mapFill: '#D7E2E6',
    mapHoverFill: '#C85A32',
    overview:
      '從愛河入海口與駁二藝術特區延伸至美濃客家平原、旗山香蕉園與那瑪夏山林。得天獨厚的南國陽光造就蜜棗、玉荷包荔枝與香蕉王國，海港水產與高雄大樹鳳梨更讓港都味蕾充滿活力。',
    landmarks: ['駁二藝術特區與大港橋', '旗津海岸與蓮池潭', '美濃民俗村'],
    specialties: [
      {
        name: '大樹玉荷包荔枝與金鑽鳳梨',
        category: '農產',
        season: '春夏 4–6 月',
        flavorNote: '果核小汁多・酸甜清香',
        description:
          '高屏溪畔丘陵出產的玉荷包荔枝果肉晶瑩飽滿、甜中帶微酸，與金鑽鳳梨同為高雄傲人夏果。',
      },
      {
        name: '燕巢蜜棗與旗山香蕉',
        category: '農產',
        season: '冬春蜜棗・全年香蕉',
        flavorNote: '清脆如梨・綿密濃香',
        description:
          '燕巢泥火山灰土質種出的雪蜜棗皮薄多汁清脆；旗山北蕉日照充足，香濃Ｑ軟曾風靡日本。',
      },
      {
        name: '美濃油紙傘與客家粄條',
        category: '工藝',
        season: '全年展售',
        flavorNote: '竹骨桐油彩繪・米香滑順',
        description:
          '手工削製孟宗竹骨、糊上棉紙刷塗天然桐油並繪上山水花鳥，承載客家「圓滿多子」祝福。',
      },
      {
        name: '梓官烏魚子與港式／鹽埕老味',
        category: '美食',
        season: '冬季烏魚季',
        flavorNote: '海港炭火炙香・老城古早冰茶',
        description:
          '蚵仔寮魚市場現流海產與冬至烏魚子鮮度極佳，鹽埕區更保留了炭烤三明治、鴨肉珍與冬瓜茶老舖。',
      },
    ],
  },
  {
    id: 'pingtung',
    moiName: '屏東縣',
    displayName: '屏東縣',
    englishName: 'Pingtung County',
    region: 'south',
    regionLabel: '南部・國境之南',
    tagline: '落山風吹熟的洋蔥與可可豆，大武山與巴士海峽交響的熱帶原鄉',
    stampText: '國境',
    accentColor: '#C25E3A',
    mapFill: '#EEDBC8',
    mapHoverFill: '#C85A32',
    overview:
      '台灣最南端的半島土地，擁有恆春半島珊瑚礁海景、排灣與魯凱族文化工藝以及大武山腳下的豐饒沃野。近年屏東更以「Tree-to-Bar」莊園精品巧克力驚豔世界，與東港黑鮪魚齊名。',
    landmarks: ['墾丁鵝鑾鼻燈塔', '勝利星村與屏東總圖', '東港華僑市場'],
    specialties: [
      {
        name: '東港黑鮪魚與櫻花蝦',
        category: '美食',
        season: '春夏 4–7 月',
        flavorNote: '油花入口即化・酥香鮮甲殼素',
        description:
          '黑潮經過巴士海峽帶來的黑鮪魚油脂豐腴如霜降和牛，東港三寶之一的「櫻花蝦」更是日曬清香脆甜。',
      },
      {
        name: '屏東莊園精品巧克力',
        category: '伴手禮',
        season: '全年製果',
        flavorNote: '熱帶果酸・可可脂醇厚',
        description:
          '內埔與萬巒檳榔園轉型栽種可可樹，從發酵、日曬到研磨一條龍完成，屢獲世界巧克力大賽金牌。',
      },
      {
        name: '萬丹紅豆與黑珍珠蓮霧',
        category: '農產',
        season: '冬春盛產',
        flavorNote: '皮薄綿鬆・深紅清甜多汁',
        description:
          '高屏溪沖積沙質土壤種出的萬丹紅豆顆粒飽滿不裂皮；林邊、佳冬黑珍珠蓮霧則清甜爽脆帶海風鹽分甜度。',
      },
      {
        name: '恆春洋蔥與港口茶',
        category: '茶飲',
        season: '春洋蔥・四季海茶',
        flavorNote: '落山風辣甜・海霧微鹹韻',
        description:
          '強烈落山風逼出恆春洋蔥緊實甜脆肉質；滿州港口茶面海生長，帶有全台獨一無二的海風微鹹回甘。',
      },
    ],
  },
  {
    id: 'hualien',
    moiName: '花蓮縣',
    displayName: '花蓮縣',
    englishName: 'Hualien County',
    region: 'east',
    regionLabel: '東部・洄瀾山海',
    tagline: '立霧溪大理石峽谷與太平洋蔚藍之間，稻穗與玉石的純淨詩篇',
    stampText: '洄瀾',
    accentColor: '#2A6068',
    mapFill: '#D4E4E2',
    mapHoverFill: '#C85A32',
    overview:
      '台灣面積最大的縣份，西靠中央山脈大理石壁壘，東望太平洋深藍海溝。花東縱谷清澈無污染的湧泉灌溉出富麗米與無毒農業，海岸線則出產珍貴的台灣墨玉與玫瑰石雕工藝。',
    landmarks: ['太魯閣與清水斷崖', '七星潭海灣', '玉里與六十石山金針花海'],
    specialties: [
      {
        name: '花蓮薯與麻糬手工點心',
        category: '伴手禮',
        season: '四季皆宜',
        flavorNote: '炭烤番薯香・小米Q彈',
        description:
          '遵循百年技法將紫心與黃金番薯蒸搗烘烤製成的花蓮薯綿密古樸；手工小米麻糬皮薄彈牙、芝麻花生飽滿。',
      },
      {
        name: '瑞穗蜜香紅茶與舞鶴茶',
        category: '茶飲',
        season: '夏秋採製',
        flavorNote: '野蜜果芬・花茶清香',
        description:
          '舞鶴台地受北回歸線與秀姑巒溪水氣滋潤，小綠葉蟬著涎造就茶湯濃厚花蜜香氣，冷泡熱飲皆絕佳。',
      },
      {
        name: '富里富麗米與六十石山金針',
        category: '農產',
        season: '金針夏秋 8–9 月',
        flavorNote: '晶瑩黏彈・高山無硫花香',
        description:
          '海岸山脈麥飯石礦泉水灌溉的優質好米；高山日曬「無硫安全金針」保有橘紅本色，燉雞清甜爽脆。',
      },
      {
        name: '花蓮玫瑰石與台灣玉工藝',
        category: '工藝',
        season: '全年展售',
        flavorNote: '天然山水紋・溫潤碧玉',
        description:
          '三棧溪與壽豐豐田地區孕育舉世聞名的台灣玉與玫瑰石，經研磨後如水墨山水畫般細膩溫潤。',
      },
    ],
  },
  {
    id: 'taitung',
    moiName: '臺東縣',
    displayName: '臺東縣',
    englishName: 'Taitung County',
    region: 'east',
    regionLabel: '東部・山海原鄉',
    tagline: '太平洋第一道曙光灑落金黃稻浪，釋迦甜香與洛神紅寶石的慢土',
    stampText: '卑南',
    accentColor: '#3B6E4C',
    mapFill: '#DAE6D5',
    mapHoverFill: '#C85A32',
    overview:
      '被中央山脈與海岸山脈溫柔守護的南島原鄉，擁有長達一七六公里的純淨海岸線以及蘭嶼、綠島兩座火山離島。沒有過多工業喧囂，陽光與焚風淬鍊出全台最甘美的釋迦、池上稻米與紅烏龍。',
    landmarks: ['池上伯朗大道', '鹿野高台', '三仙台與多良海岸'],
    specialties: [
      {
        name: '大目釋迦與鳳梨釋迦',
        category: '農產',
        season: '夏秋至隔年 4 月',
        flavorNote: '乳霜綿甜・熱帶微酸Q彈',
        description:
          '佔全台九成以上產量，得力於乾燥海風與充沛日照，果肉如乳霜般細甜（大目）或帶著鳳梨清酸香氣（鳳梨釋迦）。',
      },
      {
        name: '池上米與關山米',
        category: '農產',
        season: '六月・十一月兩穫',
        flavorNote: '冷飯依然Q甜・米粒飽滿',
        description:
          '新武呂溪純淨水源在大坡池沖積沃土，孕育出連年奪下全國米質冠軍、做便當冷吃仍彈牙甘甜的頂級稻米。',
      },
      {
        name: '鹿野紅烏龍',
        category: '茶飲',
        season: '夏秋製茶',
        flavorNote: '紅茶色澤・烏龍甘醇喉韻',
        description:
          '結合烏龍重發酵與紅茶製法的創新茶種，茶湯澄紅明亮，同時具備紅茶的熟果甜香與烏龍的清潤回甘。',
      },
      {
        name: '洛神花蜜餞與成功鬼頭刀',
        category: '伴手禮',
        season: '秋季 10–12 月洛神季',
        flavorNote: '紅寶石酸脆・鮮魚酥鬆',
        description:
          '金峰與太麻里山坡盛開的「後山紅寶石」洛神花，醃漬後酸甜脆口；成功漁港鏢旗魚與鬼頭刀魚酥更是海味代表。',
      },
    ],
  },
  {
    id: 'penghu',
    moiName: '澎湖縣',
    displayName: '澎湖縣',
    englishName: 'Penghu County',
    region: 'islands',
    regionLabel: '離島・玄武岩菊島',
    tagline: '九十座島嶼在黑水溝上綻放天人菊，鹹風吹出黑糖糕與仙人掌冰',
    stampText: '菊島',
    accentColor: '#1E6B7B',
    mapFill: '#CFE2E7',
    mapHoverFill: '#C85A32',
    overview:
      '台灣海峽中段的火山玄武岩群島，壯觀的柱狀玄武岩海岸與雙心石滬見證先民順應潮汐的生活智慧。強勁東北季風帶來鹹水霧，使此地發展出獨特的風茹草、仙人掌果與重海味干貝醬文化。',
    landmarks: ['七美雙心石滬', '大菓葉柱狀玄武岩', '澎湖跨海大橋與二崁聚落'],
    specialties: [
      {
        name: '澎湖黑糖糕',
        category: '伴手禮',
        season: '四季皆宜',
        flavorNote: 'Q彈濕潤・黑糖焦香芝麻韻',
        description:
          '日治時期發跡於馬公的蒸製糕點，使用純正黑糖與在來米漿蒸發，咬下充滿彈性與暖甜芝麻香。',
      },
      {
        name: 'XO干貝小卷醬',
        category: '伴手禮',
        season: '夏季小卷・全年製作',
        flavorNote: '海味鮮辣・整顆珠貝丁香魚',
        description:
          '將澎湖現撈丁香魚、小卷干與干貝絲以辣椒紅蔥大火炒香，拌麵炒菜一匙即散發濃烈海島鮮韻。',
      },
      {
        name: '仙人掌冰與風茹茶',
        category: '美食',
        season: '夏季清涼必備',
        flavorNote: '豔紅野果微酸・青草甘涼',
        description:
          '採摘珊瑚礁海岸野生的金武扇仙人掌果實製成紫紅冰品，搭配「澎湖青草茶」風茹茶，消暑又帶海風野性。',
      },
      {
        name: '澎湖文石印章與花生酥',
        category: '工藝',
        season: '全年展售',
        flavorNote: '玄武岩孔洞彩紋・海風砂地花生',
        description:
          '僅產於澎湖與義大利的珍稀玄武岩礦物「文石」擁有同心圓彩紋；海風沙地花生製成的鹹甜花生酥更是酥脆迷人。',
      },
    ],
  },
  {
    id: 'kinmen',
    moiName: '金門縣',
    displayName: '金門縣',
    englishName: 'Kinmen County',
    region: 'islands',
    regionLabel: '離島・閩南戰地浯洲',
    tagline: '燕尾古厝與花崗岩坑道守望浯洲，高粱酒香與砲彈鋼刀凝結歲月',
    stampText: '浯洲',
    accentColor: '#9C4233',
    mapFill: '#E9D6CE',
    mapHoverFill: '#C85A32',
    overview:
      '隔海望向廈門的花崗岩島嶼，保有全台最完整的閩南燕尾紅磚古厝群、風獅爺信仰與冷戰時期花崗岩戰地坑道。獨特的旱地高粱農業與鋼鐵鍛造技藝，造就「金門高粱」與「砲彈鋼刀」兩大傳奇。',
    landmarks: ['翟山坑道', '水頭聚落得月樓', '建功嶼與太武山'],
    specialties: [
      {
        name: '金門高粱酒',
        category: '茶飲',
        season: '全年陳釀',
        flavorNote: '花崗岩甜水・清香甘冽',
        description:
          '取金門花崗岩層甘甜泉水與旱地高粱，遵循古法固態純糧發酵蒸餾，清香純正、陳年愈顯醇厚。',
      },
      {
        name: '金門貢糖',
        category: '伴手禮',
        season: '四季皆宜',
        flavorNote: '酥脆千層・花生麥芽醇香',
        description:
          '昔日朝貢聖品，將金門飽滿小粒花生炒香後與麥芽糖反覆「槓」打壓延，入口酥化不黏牙，更有豬腳貢糖等創新口味。',
      },
      {
        name: '金門菜刀（鋼刀工藝）',
        category: '工藝',
        season: '全年展售',
        flavorNote: '高碳鋼韌利・歷史鍛造',
        description:
          '老師傅以早年砲彈殼高強度鋼材高溫鍛打磨製成各式廚刀，鋒利耐用且承載和平轉化的時代故事。',
      },
      {
        name: '金門廣東粥與一條根',
        category: '美食',
        season: '四季皆宜',
        flavorNote: '無米粥糜・草本舒緩溫熱',
        description:
          '熬煮至米粒化盡如雪的「無米粥」搭油條吃是金門人早點經典；紅土孕育的原生藥草「一條根」則製成茶包與舒緩膏。',
      },
    ],
  },
  {
    id: 'lienchiang',
    moiName: '連江縣',
    displayName: '連江縣（馬祖）',
    englishName: 'Lienchiang County',
    region: 'islands',
    regionLabel: '離島・閩東藍眼淚',
    tagline: '花崗岩海岬上的石頭聚落，老酒紅糟香氣與藍眼淚夜光共舞',
    stampText: '馬祖',
    accentColor: '#365173',
    mapFill: '#D4DDE6',
    mapHoverFill: '#C85A32',
    overview:
      '位於閩江口外的馬祖四鄉五島，保留獨特的閩東「封火山牆」花崗岩聚落與福州語系文化。每年春夏夜海閃耀神祕的「藍眼淚」微光，冬日則家家飄出紅麴釀製的老酒與紅糟料理暖香。',
    landmarks: ['北竿芹壁聚落', '南竿北海坑道', '東引島燈塔'],
    specialties: [
      {
        name: '馬祖老酒與紅糟料理',
        category: '美食',
        season: '秋冬釀製',
        flavorNote: '紅麴微甘・酒香暖胃',
        description:
          '糯米與紅麴釀成琥珀色的馬祖老酒，與酒粕紅糟一同入菜做成老酒麵線、紅糟鰻與紅糟肉，是海風裡最暖的滋味。',
      },
      {
        name: '繼光餅（馬祖漢堡）',
        category: '美食',
        season: '四季皆宜',
        flavorNote: '炭爐貼烤・芝麻麵香耐嚼',
        description:
          '相傳戚繼光行軍乾糧演變而來，貼於炭爐壁烘烤出圓餅中孔外脆內韌，夾入煎蛋蔥花即為馬祖人氣早點。',
      },
      {
        name: '馬祖淡菜（貽貝）',
        category: '農產',
        season: '夏秋 6–10 月',
        flavorNote: '肥美爆汁・純淨海潮鮮',
        description:
          '閩江口豐富浮游生物滋養出的馬祖野生與養殖淡菜，貝肉橘白肥厚、鮮度遠勝冷凍進口，清蒸蒜蓉最顯原味。',
      },
      {
        name: '芙蓉酥與東引高粱',
        category: '伴手禮',
        season: '四季皆宜',
        flavorNote: '蜜糖膨鬆・寒島陳釀甘冽',
        description:
          '形似沙琪瑪卻更輕盈脆爽的傳統點心「芙蓉酥」，搭配高緯度海島低溫發酵的東引陳年高粱，送禮極具辨識度。',
      },
    ],
  },
];

export const COUNTY_MAP_BY_MOI: Record<string, CountyProfile> = Object.fromEntries(
  TAIWAN_COUNTIES.map((county) => [county.moiName, county])
);
