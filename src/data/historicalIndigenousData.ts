import type { HistoricalEraId } from './historicalMeta';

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
