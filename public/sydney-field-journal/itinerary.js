(() => {
  'use strict';

  function leg(number, departureDate, departureTime, from, arrivalDate, arrivalTime, to) {
    return { number, departureDate, departureTime, from, arrivalDate, arrivalTime, to };
  }
  const flights = {
    you: {
      title: '你的去程',
      icon: 'solo',
      legs: [
        leg('CZ3538', '12.05', '14:50', '上海虹桥 T2', '12.05', '17:20', '广州'),
        leg('CZ8091', '12.06', '00:50', '广州 T2', '12.06', '13:20', '悉尼'),
      ],
    },
    partner: {
      title: '她的去程',
      icon: 'solo',
      legs: [
        leg('CZ3832', '12.06', '22:30', '上海浦东 T2', '12.07', '01:15', '广州'),
        leg('CZ301', '12.07', '08:00', '广州 T2', '12.07', '20:25', '悉尼'),
      ],
    },
    together: {
      title: '一起返程',
      icon: 'duo',
      legs: [
        leg('CZ302', '12.12', '22:05', '悉尼 T1', '12.13', '05:05', '广州'),
        leg('CZ3523', '12.13', '08:00', '广州 T2', '12.13', '10:10', '上海'),
      ],
    },
  };
  const yourArrival = flights.you.legs[1];
  const herArrival = flights.partner.legs[1];
  const returnFlight = flights.together.legs[0];

  const walks = window.JOURNAL_WALKS;
  const places = {
    airport: { zh: '悉尼机场 T1', en: 'Sydney Airport · T1 International', ll: [-33.93406, 151.16578] },
    hotel: { zh: '万豪酒店', en: 'Marriott · 按预订单地址' },
    expo: {
      zh: 'ICC 会议中心',
      en: 'ICC Sydney Convention Centre',
      ll: [-33.872, 151.19904],
      photo: 'icc',
    },
    hall: {
      zh: 'ICC 展览中心',
      en: 'ICC Sydney Exhibition Centre',
      ll: [-33.87506, 151.19945],
      photo: 'exhibition',
    },
    quay: { zh: '环形码头', en: 'Circular Quay', ll: [-33.86132, 151.2105], photo: 'quay' },
    quayStation: { zh: '环形码头火车站', en: 'Circular Quay Station', ll: [-33.8614, 151.21025], photo: 'quay' },
    rocks: { zh: '岩石区', en: 'The Rocks · George Street', ll: [-33.85844, 151.20879], photo: 'rocks' },
    dawes: {
      zh: 'Dawes Point 桥下',
      en: 'Dawes Point Park · Tar-ra',
      ll: [-33.854, 151.2095],
      photo: 'dawes',
    },
    darling: {
      zh: '达令港',
      en: 'Darling Harbour · Pyrmont Bridge',
      ll: [-33.87, 151.20165],
      photo: 'darling',
    },
    barangaroo: {
      zh: 'Barangaroo 滨水区',
      en: 'Barangaroo · Wulugul Walk',
      ll: [-33.86269, 151.20073],
      photo: 'barangaroo',
    },
    opera: { zh: '悉尼歌剧院', en: 'Sydney Opera House', ll: [-33.85719, 151.2152], photo: 'opera' },
    garden: {
      zh: '皇家植物园',
      en: 'Royal Botanic Garden Sydney',
      ll: [-33.86366, 151.21672],
      photo: 'botanic',
    },
    point: {
      zh: '麦考利夫人岬角',
      en: 'Mrs Macquarie’s Point',
      ll: [-33.85946, 151.22162],
      photo: 'garden',
    },
    iceberg: {
      zh: 'Bondi Icebergs',
      en: 'Bondi Icebergs Pool',
      ll: [-33.89584, 151.2744],
      photo: 'iceberg',
    },
    tamarama: {
      zh: 'Tamarama 海滩',
      en: 'Tamarama Beach',
      ll: [-33.9007, 151.26988],
      photo: 'tamarama',
    },
    bronte: { zh: 'Bronte 海滩', en: 'Bronte Beach', ll: [-33.90382, 151.26836], photo: 'bronte' },
    clovelly: {
      zh: 'Clovelly 海湾',
      en: 'Clovelly Beach',
      ll: [-33.91408, 151.26457],
      photo: 'clovelly',
    },
    coogee: { zh: 'Coogee 海滩', en: 'Coogee Beach', ll: [-33.92091, 151.25783], photo: 'coogee' },
    martin: { zh: 'Martin Place 火车站', en: 'Martin Place · Elizabeth Street', ll: [-33.8678, 151.21121] },
    central: { zh: '悉尼中央车站', en: 'Central Station', ll: [-33.883, 151.2061] },
    martinMetro: { zh: 'Martin Place 地铁站', en: 'Martin Place Metro · Hunter Street', ll: [-33.86640, 151.21014] },
    gadigal: { zh: 'Gadigal 地铁站', en: 'Gadigal · Park Street', ll: [-33.87272, 151.20879], photo: 'gadigal' },
    tarongaWharf: { zh: 'Taronga Zoo 码头', en: 'Taronga Zoo Wharf', ll: [-33.84585, 151.23966] },
    taronga: { zh: '塔龙加动物园 · 下入口', en: 'Taronga Zoo Sydney · Lower Entrance', ll: [-33.84509, 151.24197] },
    koala: { zh: '澳洲动物区与考拉', en: 'Nura Diya Australia · Koala', ll: [-33.84271, 151.24131], photo: 'koala', park: true },
    giraffe: { zh: '非洲草原 · 长颈鹿', en: 'African Savannah · Giraffes', ll: [-33.84323, 151.24026], photo: 'zoo', park: true },
    birds: { zh: '海港飞鸟展示场', en: 'Free Flight Bird Presentation', ll: [-33.84397, 151.23919], photo: 'birdView', park: true },
    blowhole: {
      zh: 'Kiama 灯塔与喷水洞',
      en: 'Kiama Blowhole · Blowhole Point',
      ll: [-34.67199, 150.86295],
      photo: 'kiama',
    },
    monkey: { zh: 'The Hungry Monkey', en: '5/32 Collins Street, Kiama', ll: [-34.66823, 150.85397] },
    gerringong: {
      zh: 'Gerringong 镇中心',
      en: 'Fern Street, Gerringong',
      ll: [-34.74638, 150.82761],
    },
    headland: {
      zh: 'Tasman Drive 岬角',
      en: 'Gerringong Headland',
      ll: [-34.74629, 150.8328],
      photo: 'headland',
    },
    werri: {
      zh: 'Werri Beach 南端',
      en: 'Ourie Rock Pool · South Werri',
      ll: [-34.74402, 150.83615],
      photo: 'werri',
    },
    watsons: {
      zh: 'Watsons Bay 码头',
      en: 'Watsons Bay Wharf',
      ll: [-33.84322, 151.2808],
      photo: 'watsons',
    },
    gap: { zh: 'The Gap 观景台', en: 'Gap Park Lookout', ll: [-33.84326, 151.28459], photo: 'gap' },
    camp: { zh: 'Camp Cove 沙滩', en: 'Camp Cove Beach', ll: [-33.83969, 151.27903], photo: 'camp' },
    hornby: { zh: 'Hornby 灯塔', en: 'Hornby Lighthouse', ll: [-33.83357, 151.28099], photo: 'hornby' },
    centennial: { zh: '百年公园', en: 'Centennial Park', ll: [-33.89785, 151.23331] },
    market: { zh: '岩石区圣诞夜市', en: 'The Rocks · First Fleet Park', ll: [-33.86079, 151.20907] },
    nurses: { zh: '岩石区 · 护士巷', en: 'Nurses Walk', ll: [-33.86050, 151.20816], photo: 'rocks' },
    playfair: { zh: '普莱费尔街', en: 'Playfair Street', ll: [-33.85829, 151.20836], photo: 'playfair' },
    cove: { zh: '坎贝尔湾', en: 'Campbell’s Cove', ll: [-33.85655, 151.20923], photo: 'cove' },
    hickson: { zh: '海港大桥旁的草坪', en: 'Hickson Road Reserve', ll: [-33.85553, 151.21048], photo: 'hickson' },
    strand: { zh: '斯特兰德拱廊', en: 'The Strand Arcade · Pitt Street', ll: [-33.86944, 151.20819], photo: 'strand' },
    qvb: {
      zh: '维多利亚女王大厦',
      en: 'Queen Victoria Building',
      ll: [-33.87178, 151.20672],
      photo: 'qvb',
    },
  };

  function trip(label, from, to, date, time) {
    return [label, 'https://transportnsw.info/trip-planner/plan?from=' + from + '&to=' + to +
      '&departureDateTime=202612' + date + time];
  }
  const sources = {
    onsite: ['会场与海报领取', 'https://neurips.cc/Conferences/2026/Sydney-AtTheConference'],
    board: ['主会海报上墙规定', 'https://neurips.cc/Conferences/2026/PosterInstructions'],
    rocks: ['岩石区历史街巷', 'https://therocks.com/see-do-stay/the-rocks-walking-tours'],
    bondiBus: ['333 公交线路', 'https://transportnsw.info/routes/details/sydney-buses-network/333/30333'],
    pool: ['Icebergs 泳池开放情况', 'https://icebergs.com.au/pool-conditions/'],
    marks: ['Marks Park 观景点', 'https://www.waverley.nsw.gov.au/recreation/parks_and_reserves/marks_park'],
    flags: ['海滩旗帜与标志', 'https://www.beachsafe.org.au/surf-safety/flags-and-signs'],
    busUpdate: ['378 与 373 公交调整', 'https://transportnsw.info/news/2026/2026-bus-service-changes'],
    gordons: ['Gordons Bay 海湾', 'https://www.randwick.nsw.gov.au/facilities-and-recreation/beaches-and-coast/beaches/gordons-bay'],
    gardenGate: ['植物园入口 J', 'https://www.botanicgardens.org.au/gate/j-queen-elizabeth-ii'],
    hotelWalk: ['步行到 Martin Place', 'https://maps.apple.com/?daddr=Martin+Place+Station,+Sydney+NSW+2000&dirflg=w'],
    thuMorning: ['10 日上午场与展板号', 'https://neurips.cc/Conferences/2026/Schedule?showParentSession=137649'],
    thuEvening: ['10 日晚场与展板号', 'https://neurips.cc/Conferences/2026/Schedule?showParentSession=137650'],
    lunchHours: ['厨房营业时间', 'https://www.thehungrymonkey.com.au/opening-hours'],
    town: ['Gerringong 小镇', 'https://kiama.com.au/explore/towns-villages/gerringong'],
    werri: ['Ourie 海水岩池', 'https://kiama.com.au/listings/things-to-do/south-werri-ourie-ocean-pool-gerringong'],
    kiamaStation: ['步行回 Kiama 站', 'https://maps.apple.com/?daddr=Kiama+Station,+Kiama,+NSW&dirflg=w'],
    gerringongStation: ['步行回 Gerringong 站', 'https://maps.apple.com/?daddr=Gerringong+Station,+Gerringong,+NSW&dirflg=w'],
    ferry: ['F9 渡轮线路', 'https://transportnsw.info/routes/details/sydney-ferries-network/f9/090f9'],
    pay: ['公共交通刷卡指南', 'https://transportnsw.info/tickets-fares/contactless-payments'],
    gadigal: ['车站建筑与壁画', 'https://www.sydneymetro.info/article/sydney-metro-marvel-gadigal-station-wins-worlds-most-beautiful-interior'],
    gadigalMap: ['Gadigal 出入口地图', 'https://transportnsw.info/document/7279/gadigal-local-area-station-guide-20261115.pdf'],
    fromMartin: trip('Martin Place → Gadigal', 200030, 10101514, '11', '1500'),
    earlyM1: trip('8 日 M1 地铁', 200030, 10101514, '08', '0930'),
    earlyBus: trip('8 日 333 去 Bondi', 2000167, 202620, '08', '1010'),
    hydeBus: ['步行到 333 的 A 站', 'https://maps.apple.com/?daddr=-33.87292,151.21007&dirflg=w'],
    zooInfo: ['开园与设施', 'https://www.taronga.org.au/sydney-zoo/plan/visitor-information'],
    zooTickets: ['动物园门票', 'https://www.taronga.org.au/buy-tickets'],
    zooMap: ['园区地图', 'https://www.taronga.org.au/siteassets/tzs/map/tz-map-online.pdf'],
    zooAnimals: ['澳洲动物路线', 'https://www.taronga.org.au/sydney-zoo/plan/get-the-most-out-of-your-visit/iconic-australia'],
    zooAccess: ['码头与入园交通', 'https://www.taronga.org.au/sydney-zoo/plan/visitor-information/getting-here'],
    zooBirds: ['飞鸟展示时间', 'https://www.taronga.org.au/sydney-zoo/whats-on/keeper-talks/free-flight-birds'],
    zooOut: trip('F2 去程', 10101103, 10102022, '12', '0900'),
    zooBack: trip('F2 返程', 10102022, 10101103, '12', '1245'),
    airportSat: trip('周六去机场', 10101103, 10101332, '12', '1750'),
    doyles: ['Doyles 外带菜单', 'https://www.doyles.com.au/doyles-on-the-wharf-takeaway/take-away-bistro-menu/'],
    camp: ['Camp Cove 沙滩', 'https://www.woollahra.nsw.gov.au/Recreation/List-of-Parks-Reserves-and-Playgrounds/Camp-Cove-Beach'],
    hornbyAlert: ['South Head 通行提示', 'https://www.nationalparks.nsw.gov.au/things-to-do/walking-tracks/south-head-heritage-trail/local-alerts'],
    park: ['百年公园地图', 'https://www.centennialparklands.com.au/getattachment/Visit/Plan-your-visit/Getting-to-the-Parklands/CP-map-only-v1-web.pdf.aspx'],
    shows: ['今晚的免费演出', 'https://jollymarket.com.au/shows/'],
    qvb: ['QVB 建筑与历史', 'https://www.nsw.gov.au/visiting-and-exploring-nsw/locations-and-attractions/queen-victoria-building'],
    iccWalk: ['ICC 交通与步行说明', 'https://iccsydney.com.au/visitors/getting-here/'],
    centralWalk: ['步行去 Central', 'https://maps.apple.com/?daddr=Central+Station,+Eddy+Avenue,+Sydney,+NSW&dirflg=w'],
    posterTrain: trip('核对去程', 10101100, 10101386, '10', '1000'),
    posterTransfer: trip('两镇之间', 10101386, 10101387, '10', '1330'),
    posterReturn: trip('回悉尼', 10101387, 10101100, '10', '1710'),
    lateTrain: trip('核对去程', 10101100, 10101386, '10', '1100'),
    lateTransfer: trip('午后去 Gerringong', 10101386, 10101387, '10', '1530'),
    lateReturn: trip('傍晚回悉尼', 10101387, 10101100, '10', '1800'),
    fridayTrain: trip('周五去 Gerringong', 10101100, 10101387, '11', '0700'),
    fridayTransfer: trip('中午回 Kiama', 10101387, 10101386, '11', '1130'),
    fridayReturn: trip('Kiama 回悉尼', 10101386, 10101100, '11', '1355'),
    bus737: ['737 巴士乘车信息', 'https://transportnsw.info/routes/details/kennedy%27s-bus-and-coach/737/58737?date=2026-12-11'],
    ferryThu: trip('周四去程', 10101103, 10102005, '10', '1200'),
    ferryThuBack: trip('周四返航', 10102005, 10101103, '10', '1540'),
    ferryFri: trip('周五去程', 10101103, 10102005, '11', '0945'),
    ferryFriBack: trip('周五返航', 10102005, 10101103, '11', '1330'),
    dawes: ['Dawes Point 滨水公园', 'https://www.cityofsydney.nsw.gov.au/parks/dawes-point-park'],
    barangaroo: [
      'Barangaroo 滨水步道',
      'https://www.barangaroo.com/getting-here/related-pages/getting-to-barangaroo-reserve',
    ],
    photoSpot: [
      '植物园官方取景指南',
      'https://www.botanicgardens.org.au/best-photo-locations-botanic-gardens-sydney',
    ],
    meeting: ['NeurIPS 悉尼日程', 'https://neurips.cc/Conferences/2026/Dates'],
    expo: [
      'Expo 讲座日程',
      'https://neurips.cc/Expo/Conferences/2026/Schedule_overview?presentation_type=Talks',
    ],
    poster: ['PolyVision 展示场次', 'https://neurips.cc/Conferences/2026/Schedule?showEvent=151361'],
    venue: [
      'ICC 场馆入口',
      'https://iccsydney.com.au/about/venue-information/entrance-and-venue-levels/',
    ],
    garden: ['皇家植物园访客指南', 'https://www.botanicgardens.org.au/royal-botanic-garden-sydney'],
    bondi: [
      'Bondi 海岸步道',
      'https://www.nsw.gov.au/visiting-and-exploring-nsw/locations-and-attractions/bondi-to-coogee-coastal-walk',
    ],
    bronte: ['Bronte 步道工程', 'https://haveyoursay.waverley.nsw.gov.au/nth-bronte-cliff-remediation'],
    rail: ['NSW 铁路施工通告', 'https://transportnsw.info/alerts/details/ems-82230'],
    planner: ['NSW 公交行程规划', 'https://transportnsw.info/trip#/trip'],
    coast: ['Kiama 步道地图', 'https://kiama.com.au/experience/nature-walks-wildlife/kiama-coast-walk'],
    blowhole: ['喷水洞观赏条件', 'https://kiama.com.au/explore/plan/ask-a-local'],
    headland: [
      'Gerringong 岬角',
      'https://www.kiama.nsw.gov.au/Facilities/Parks-playgrounds-and-reserves/Gerringong-Headland',
    ],
    lunch: ['The Hungry Monkey', 'https://www.thehungrymonkey.com.au/kiama-landing'],
    gap: [
      'The Gap 观景步道',
      'https://www.woollahra.nsw.gov.au/Recreation/List-of-Parks-Reserves-and-Playgrounds/Gap-Park',
    ],
    hornby: [
      'South Head 环线',
      'https://www.nationalparks.nsw.gov.au/things-to-do/walking-tracks/south-head-heritage-trail',
    ],
    operaSlots: ['中文场次与余票', 'https://www.sydneyoperahouse.com/tours/book-now/271371/0'],
    strand: ['拱廊与店铺', 'https://www.strandarcade.com.au/'],
    cove: ['坎贝尔湾步道', 'https://www.therocks.com/venues/campbells-cove'],
    hickson: ['桥边草坪与港景', 'https://therocks.com/venues/hickson-road-reserve'],
    sunset: ['悉尼日落时间', 'https://whatsonthisdate.com/app/sun/sydney/december-2026'],
    market: ['圣诞夜市日程', 'https://therocks.com/whats-on/campaigns/jolly'],
    opera: ['歌剧院中文导览', 'https://www.sydneyoperahouse.com/tours/mandarin-tour'],
    airport: ['悉尼机场出发指南', 'https://www.sydneyairport.com.au/info-sheet/prepare'],
    airportTrain: ['T8 机场火车', 'https://transportnsw.info/travel-info/airport-travel/getting-to-from-sydney-airport'],
    airportTimetable: ['机场线时刻表', 'https://airportlink.com.au/timetables/'],
    airportArrivals: ['查 CZ301 到达动态', 'https://www.sydneyairport.com.au/flights/?flightType=arrival&query=CZ301&terminalType=international'],
    airportMeeting: ['T1 官方会合点', 'https://www.sydneyairport.com.au/info-sheet/T1-facilities-and-services'],
    airportFloor: ['看 T1 到达层平面图', 'https://assets.ctfassets.net/v228i5y5k0x4/7IXvGhtEZtwqmPAWSdk55G/01381100b227bf5d692eeff1fefd7891/T1_Arrivals_Oct26.pdf'],
    airportTaxi: ['机场出租车与定价范围', 'https://www.sydneyairport.com.au/info-sheet/by-taxi-and-rideshare'],
    mondayRail: ['7 日夜间环线调整', 'https://transportnsw.info/alerts/details/ems-82276'],
  };

  function stop(place, when, body, options = {}) {
    return { place, when, body, ...options };
  }
  function note(title, body, links = []) {
    return { title, body, links };
  }

  const cbdRoute = [
    'expo',
    [-33.8692, 151.20012],
    [-33.86902, 151.20586],
    [-33.866, 151.207],
    [-33.86438, 151.20846],
    'quay',
    'rocks',
  ];
  const ferryEast = [
    'quay',
    [-33.8539, 151.2117],
    [-33.8516, 151.2201],
    [-33.8544, 151.2409],
    [-33.8575, 151.253],
    [-33.8492, 151.2668],
    'watsons',
  ];
  const posterStop = stop(
    'hall',
    '16:00 到场 · 16:30 起上墙',
    '到 Exhibition Centre 的 Hall 1–4 找 #S4718。贴好后，和接手 17:00–20:00 展示、收海报的人当面交接，再离开。若还没约好人，今晚由你留场。',
    { guide: 'poster', title: 'PolyVision 布展与交接', fixed: true },
  );
  const posterTicket = {
    icon: 'pin',
    label: '展示场次',
    time: '17:00–20:00',
    title: 'PolyVision · 贴好后交接',
    text: '16:00 到场 · 16:30 起上墙 · Hall 1–4 · #S4718',
  };

  const arrival = {
    kit: 'arrival',
    short: '初抵悉尼',
    title: '一个人，先去码头走走',
    intro: `${yourArrival.arrivalTime} 落地，放好行李后优先去 Expo。会后在万豪附近的环形码头看看渡轮，去岩石区吃晚饭，远远望一眼歌剧院。`,
    region: '悉尼市中心',
    focus: ['expo', 'quay', 'rocks', 'dawes'],
    focusName: '市区',
    zoomCap: 15,
    photos: ['quay', 'rocks', 'dawes', 'hero', 'icc'],
    stops: [
      stop(
        'airport',
        `${yourArrival.arrivalTime} 落地`,
        `${yourArrival.number} 从广州抵达悉尼。入境、取行李，再进城去酒店。`,
        { guide: 'land' },
      ),
      stop('hotel', '进城后', '按预订单地址前往万豪放行李，随后优先去 ICC 参加 Expo。', {
        guide: 'hotelDrop', title: '万豪酒店放行李',
      }),
      stop('expo', '下午', '到达令港参加 NeurIPS Expo，按到场时间挑一场想听的活动。', {
        guide: 'expoDay', title: 'NeurIPS Expo',
      }),
      stop(
        'quay',
        '会后',
        '在码头西侧看渡轮靠岸，隔着水看见歌剧院的帆尖就好。傍晚或入夜到这里，都有风景。',
        { guide: 'quayNight' },
      ),
      stop(
        'rocks',
        '晚餐',
        '沿 George Street 找家店坐下，记下门牌。按推荐行程，11 日 17:00 你们会一起走进岩石区的老巷。吃完累了就直接回酒店。',
      ),
      stop(
        'dawes',
        '还有精神',
        '沿 Campbell’s Cove 和 Hickson Road 走到大桥南端桥下，抬头看钢梁，低头看来往的船，随时折返。',
        { optional: true },
      ),
    ],
    routes: [cbdRoute, walks.dawes],
    notes: [
      note(
        '一个人先认路',
        '今晚找一个喜欢的码头位置，记下一家想再吃的店。歌剧院可以远眺，第一次走到帆顶下面留给两个人。',
      ),
      note(
        '饭后随心折返',
        '最短走法是环形码头看夜景、岩石区吃饭，然后回酒店。想再走一会儿，才沿水去 Dawes Point。',
      ),
    ],
    links: ['expo', 'dawes', 'venue', 'planner'],
  };

  const airportPickupStops = [
    stop(
      'airport',
      '19:45–20:00 到大厅',
      `从 International Airport 站上楼，跟着 Arrivals 到公共到达大厅，在 A、B 两个出口之间的 Meeting Point 等她。她的 ${herArrival.number} 票面落地时间是 ${herArrival.arrivalTime}，取完行李、过海关后再来这里会合。`,
      { guide: 'pickup', title: 'T1 到达大厅，等她出来' },
    ),
    stop(
      'hotel',
      '约 22:00 到店',
      '接到她后，跟着 Taxi 标志去到达层外的出租车候车区，把万豪预订单上的地址给司机。到店时间随出关、排队和路况浮动，晚餐留到见面后决定。',
      { guide: 'hotelMeet', title: '两个人，一起回万豪' },
    ),
  ];
  const airportPickupNotes = [
    note(
      '给她留一句话',
      '「我在悉尼 T1 到达大厅，A、B 两个出口中间的 Meeting Point 等你。你拿好行李、过完海关，走到那里就能看见我。」',
      ['airportArrivals', 'airportFloor'],
    ),
    note(
      '带着行李回城',
      '先看万豪预订单上的地址。若在指定 CBD 范围，从机场候车区坐普通出租车为 A$60／车，刷卡可能另收手续费。若改坐火车回城，21:50 起市中心环线单向运行。',
      ['airportTaxi', 'mondayRail'],
    ),
  ];
  const cityWalk = {
    kit: 'pickup',
    short: '沿港与接机',
    party: '白天独行 · 晚上接机',
    title: '散会沿港走，晚上去接她',
    intro: `从达令港沿水散步，18:45 左右在岩石区收步，19:00 到环形码头站坐机场火车。今晚最想见的人，搭 ${herArrival.number} 于 ${herArrival.arrivalTime} 抵达悉尼。`,
    region: '达令港、环形码头与机场 T1',
    focus: ['expo', 'darling', 'barangaroo', 'rocks', 'quayStation'],
    focusName: '沿港',
    defaultScope: 'all',
    overviewStops: ['quayStation', 'airport'],
    photos: ['barangaroo', 'darling', 'rocks', 'quay', 'icc'],
    ticket: {
      icon: 'plane',
      label: '去机场接她',
      time: herArrival.arrivalTime,
      group: 'partner',
      title: `${herArrival.number} 抵达悉尼 T1`,
      text: '19:45–20:00 到大厅等她 · 预计 22:00 左右到酒店',
    },
    stops: [
      stop(
        'expo',
        '白天参会',
        '按 NeurIPS Tutorial Day 的日程听会。散会早就沿港走。想多留一会儿，可以选「酒会后直达」。',
        { title: 'NeurIPS 会议' },
      ),
      stop(
        'darling',
        '散会后',
        '从 ICC 走到 Pyrmont Bridge 看港景。散步开始前看一眼 CZ301 的预计抵达时间，若航班提早，就早些去机场。',
      ),
      stop(
        'barangaroo',
        '沿港往北',
        '过桥后沿 King Street Wharf 向北接 Wulugul Walk。在水边找间咖啡馆，喜欢的座位下次再带她来坐。',
      ),
      stop(
        'rocks',
        '18:45 左右收步',
        '时间宽裕就沿 Barangaroo Reserve 绕向 Walsh Bay，再穿回岩石区。可以先吃点东西，然后往环形码头站走。',
        { guide: 'rocksPickup', optional: true },
      ),
      stop(
        'quayStation',
        '19:00 左右到站',
        '从 Circular Quay 站乘经机场的 T8，在 International Airport 下车。车程约 20 分钟，另外留出候车和上楼找会合点的时间。',
        { title: '环形码头上车，去国际航站楼' },
      ),
      ...airportPickupStops,
    ],
    routes: [walks.harbour, walks.rocksToStation, walks.quayToCentralRail, walks.airportRail],
    notes: airportPickupNotes,
    links: ['airportMeeting', 'airportTrain', 'airportTimetable', 'planner', 'meeting', 'barangaroo'],
  };
  const receptionPickup = {
    ...cityWalk,
    title: '酒会后，从 Central 去接她',
    intro: `白天参会，傍晚留在 ICC 参加酒会。18:50 左右离场，步行到 Central 再坐机场火车。19:45–20:00 到 T1，等她的 ${herArrival.number} 落地。`,
    region: 'ICC、Central 与机场 T1',
    focus: ['expo', 'central'],
    focusName: '市区',
    overviewStops: ['central', 'airport'],
    photos: ['icc', 'darling'],
    stops: [
      stop('expo', '18:50 左右离场', '白天听会，傍晚参加酒会。离场前看一眼 CZ301 的预计抵达时间，再从 ICC 往 Central 站走。', { title: '从 ICC 开幕酒会出发' }),
      stop('central', '约 19:10–19:20 到站', '从 ICC 步行到 Central 约 20–30 分钟，按所在展厅预留时间。看站内屏幕选经机场的 T8，坐到 International Airport。', { guide: 'centralAirport' }),
      ...airportPickupStops,
    ],
    routes: [walks.iccToCentral, walks.airportRail],
    links: ['airportMeeting', 'airportTrain', 'airportTimetable', 'planner', 'meeting'],
  };
  const monday = {
    ...cityWalk,
    defaultVariant: '沿港再出发',
    alternatives: { reception: { label: '酒会后直达', day: receptionPickup } },
  };

  const bondi = {
    kit: 'bondi',
    short: 'Bondi 海岸',
    title: '沿着海岸，走到 Coogee',
    intro:
      '睡饱再出发，第一次一起看悉尼的海。从 Bondi 到 Coogee 约 6 公里，散步约 2–3 小时。想下沙滩、拍照和吃饭，留半天。想轻松些，就在 Bronte 收程。',
    region: '悉尼东部海岸',
    focus: ['iceberg', 'tamarama', 'bronte', 'clovelly', 'coogee'],
    photos: ['iceberg', 'tamarama', 'bronte', 'clovelly', 'coogee'],
    stops: [
      stop(
        'iceberg',
        '睡饱后出发',
        '在 Bondi 海滩南端找 Icebergs 泳池，从上方步道看海浪拍上池边，再沿海岸向南走。',
      ),
      stop(
        'tamarama',
        '沿海向南',
        '越过第一个岬角，到小海湾停一停。回望身后的砂岩和海岸线，是与起点不同的角度。',
      ),
      stop('bronte', '途中休息', '在海滩边休息。北侧临崖路段有修复工程，跟着现场围挡和绕行指示走。'),
      stop(
        'clovelly',
        '午前或午后',
        '沿海岸绕过 Waverley Cemetery 一带，到狭长的 Clovelly 海湾。后段经过 Gordons Bay。',
      ),
      stop(
        'coogee',
        '抵达后午餐',
        '在沙滩附近选一家店慢慢吃，再从 Coogee 搭公交回城。可以把整天都留给海岸。',
      ),
    ],
    routes: [walks.bondiNorth, walks.bondiSouth],
    notes: [
      note(
        '让海一直在左手边',
        '从北往南走，Bondi、Tamarama、Bronte、Clovelly、Coogee 自然串成一线。带水，沿途台阶和无遮阴的岬角都不少。',
      ),
      note(
        '留意 Bronte 的绕行牌',
        '北 Bronte 临崖步道的部分路段因落石整修。经过海滩时按现场标识衔接步道，出发前可以再看市议会公告。',
      ),
    ],
    links: ['bondi', 'bronte', 'planner'],
  };

  const bronteFinish = stop(
    'bronte',
    '午餐、返程',
    '到了 Bronte 就收程。找个能看海的地方吃午饭，再上 NSW Trip Planner 查从 Bronte 回市区的公交。北侧临崖路段请按现场标识绕行。',
  );
  const shortBeach = {
    ...bondi,
    short: 'Bondi 到 Bronte',
    title: '走到 Bronte，就在海边坐坐',
    intro:
      '晚一点出门也来得及。两个人从 Icebergs 走过 Tamarama，在 Bronte 吃午饭、看海，然后乘公交回城。',
    region: 'Bondi、Tamarama 与 Bronte',
    focus: ['iceberg', 'tamarama', 'bronte'],
    photos: ['iceberg', 'tamarama', 'bronte'],
    stops: [...bondi.stops.slice(0, 2), bronteFinish],
    routes: [walks.bondiNorth],
    notes: [
      note(
        '第一天一起出门，慢慢来',
        '把 Bronte 当作今天的终点，时间由你们的早餐和海边午餐来定。两段岬角和三个海湾，都在这一小段路上。',
      ),
      bondi.notes[1],
    ],
  };
  const posterMorning = {
    kit: 'poster',
    short: '歌剧院与海报',
    title: '一起走进帆顶，再到港边合影',
    intro: '上午按 09:45 中文导览来排，沿 Farm Cove 去拍桥与帆。午饭后回房歇约一小时，14:15 出门穿过两座老商场。15:20 你从 QVB 去 ICC。',
    region: '歌剧院、皇家植物园、市区与 ICC',
    focus: ['opera', 'garden', 'point'],
    focusName: '上午',
    areas: { 午后: ['strand', 'qvb', 'hall'] },
    photos: ['opera', 'botanic', 'garden', 'strand', 'qvb', 'exhibition'],
    ticket: posterTicket,
    stops: [
      stop('opera', '09:30 签到 · 09:45–10:45',
        '建议 09:00 左右从万豪出发，沿环形码头东岸走到歌剧院下层的 Welcome Centre。两人参加 1 小时中文导览，场次以购票页为准。',
        { title: '歌剧院 · 中文导览', guide: 'operaTour' }),
      stop('garden', '10:45–11:30',
        '从歌剧院东侧进皇家植物园，沿 Farm Cove 的水边绕向对岸。在长椅上歇一会儿，回头看大桥怎样一点点进入画面。'),
      stop('point', '11:30 合影 · 11:45 折返',
        '在岬角临 Farm Cove 的西侧，让帆顶和桥拱一同入镜。拍好就往环形码头走，给回到酒店附近留 45 分钟。'),
      stop('hotel', '12:30 午餐 · 14:15 离店',
        '在万豪附近吃简餐，约 13:00–13:10 回房。扣掉取海报和整理东西，能躺下休息约 50–65 分钟。',
        { guide: 'hotelPoster', title: '午休，再取海报' }),
      stop('strand', '约 14:35–14:45',
        '从 Pitt Street 走进 Strand Arcade，抬头看玻璃顶和两侧回廊，在 George Street 出来。上午走久了就略过这站，直接去 QVB。'),
      stop('qvb', '约 14:50–15:20',
        '把这半小时留给中央穹顶、彩窗和悬钟。15:20 你带上海报直接走向 ICC 展览中心，她可以留下继续逛。',
        { guide: 'qvbPoster', title: 'QVB · 彩窗与穹顶' }),
      posterStop,
    ],
    routes: [walks.garden, walks.arcades],
    notes: [
      note('先看中文场次', '目标 09:45，提前购成人 A$50／人，两人 A$100，按官网余票安排。约不到早场就看外侧台阶和帆顶，沿水进植物园。', ['operaSlots', 'opera']),
      note('上午走久了，午休照留', '先省去圣玛丽大教堂和海德公园。若回房晚半小时，14:45 左右再出门，只逛 QVB。若还要排队取印件，就从酒店直接去 ICC。', ['strand', 'qvb']),
      note('贴好就走，先约好交接', '提前确定谁在现场讲解、谁在 20:00 收海报。16:30 用会场胶条上墙，确认接手的人到场后再走。', ['board', 'poster']),
    ],
    links: ['operaSlots', 'photoSpot', 'garden', 'strand', 'qvb', 'poster', 'board', 'venue'],
  };

  const kiamaStation = [-34.67258, 150.85453];
  const gerringongStation = [-34.74472, 150.81768];
  const harbourWalk = [
    'monkey', [-34.66925, 150.85485], [-34.67045, 150.85534], [-34.67156, 150.85545],
    [-34.67198, 150.85942], [-34.67179, 150.86163], 'blowhole',
  ];
  const southRail = ['central', [-34.035, 151.058], [-34.2158, 150.9991], [-34.4258, 150.8874], [-34.5654, 150.8167], kiamaStation];
  const twoTowns = [kiamaStation, [-34.7043, 150.8319], gerringongStation, 'gerringong', 'headland', 'werri'];
  const seaWalk = stop('headland', '在草坡停一停', '沿 Tasman Drive 去岬角，先在高处看海湾，再决定要不要下坡。');
  const headBack = (when, body) => stop('werri', when, body, { optional: true });
  const coast = {
    kit: 'coast',
    short: '南海岸小镇',
    title: '去南海岸，吹一整天的风',
    intro: '两人 08:45 从酒店出发，步行去 Martin Place。先看 Kiama 的灯塔和喷水洞，下午到 Gerringong 的草坡和海滩。',
    region: 'Kiama 与 Gerringong',
    focus: ['blowhole', 'monkey', 'gerringong', 'headland', 'werri'],
    focusName: '两镇',
    overviewStops: ['martin', 'central', 'blowhole', 'gerringong'],
    areas: { Kiama: ['blowhole', 'monkey'], Gerringong: ['gerringong', 'headland', 'werri'] },
    stations: { Kiama: kiamaStation, Gerringong: gerringongStation },
    photos: ['kiama', 'werri', 'headland'],
    links: ['coast', 'blowhole', 'lunch', 'headland', 'planner'],
  };

  function hotelToCoast(date) {
    const out = 'coast' + date + 'Out', hop = 'coast' + date + 'Hop', back = 'coast' + date + 'Back';
    sources[out] = trip('去 Kiama', 200030, 10101386, date, '0910');
    sources[hop] = trip('去 Gerringong', 10101386, 10101387, date, '1330');
    sources[back] = trip('回悉尼', 10101387, 10101100, date, '1630');
    return {
      ...coast,
      ticket: {
        icon: 'train', label: '从酒店出发', time: '08:45', title: 'Martin Place → Kiama',
        text: '09:21 发车 · 11:39 到 Kiama · 建议 17:33 从 Gerringong 回城',
      },
      stops: [
        stop('martin', '09:21 发车', '两人从酒店步行到 Martin Place。坐南海岸线直达 Kiama，途经 Central 时留在车上。'),
        stop('blowhole', '11:39 到 Kiama', '先去灯塔看喷水洞。大约 12:30 从港边向 Collins Street 走，给午餐和回站留时间。'),
        stop('monkey', '约 12:35 午饭', '吃午餐、逛老排屋，争取 13:35 回到 Kiama 站。坐 13:50 往 Bomaderry 的火车，一站到 Gerringong。'),
        stop('gerringong', '13:58 到站', '步行上坡到 Fern Street，挑一间小店，再往海边走。'),
        seaWalk,
        headBack('约 16:35 从海边折返', '走回 Gerringong 站，17:33 发车，经 Kiama 换乘，20:07 到悉尼 Central。'),
      ],
      routes: [['martin', ...southRail, ...[...harbourWalk].reverse(), kiamaStation], twoTowns],
      notes: [
        note('先存下三段车程', '在 Kiama 有 2 小时 11 分钟。Gerringong 留得更久，适合在草坡慢慢坐。想早回可选 16:31 → 19:04，想多走一会儿可选 18:35 → 21:02。', [out, hop, back]),
        date === '10'
          ? note('如果上午要帮人贴海报', '选上方「先贴海报」。建议 09:45 离开展板，10:05 在 Central 中央大厅会合，坐 10:23 的直达车。错过可切到 11:23 的走法。若要留到 13:00 撤展，选「两天对调」。', ['board'])
          : note('睡醒后再决定走多远', '她昨晚刚到。累了可以只逛 Kiama，午饭后在港边坐一会儿，查直达 Central 的回程。', ['planner']),
      ],
    };
  }

  // Join the waterfront path outside the exhibition halls rather than at the convention centre.
  const hallWalk = ['hall', [-33.87506, 151.20082], ...walks.iccToCentral.slice(3), 'central'];
  const posterTrip = {
    ...coast,
    extraKit: ['参会证、对方海报和展板号，约好谁讲解、谁撤展'],
    areas: { 会合: ['hall', 'central'], ...coast.areas },
    defaultScope: '会合',
    region: 'ICC、Central 与南海岸',
  };
  const afterPoster = {
    ...posterTrip,
    title: '贴完海报，在 Central 会合',
    intro: '你先去 ICC 贴海报，把讲解和撤展交给朋友。她从酒店直接去 Central，带上两份简餐。你们在中央大厅会合，下午一起逛 Gerringong 的草坡和海滩。',
    focus: coast.focus.filter(id => id !== 'monkey'),
    areas: { ...posterTrip.areas, Kiama: ['blowhole'] },
    extraKit: [...posterTrip.extraKit, '带两份简餐上车，设 09:45 离开展板的提醒'],
    ticket: {
      time: '10:23', title: 'Central → Kiama',
      boarding: {
        leave: '09:45', meet: '10:05', platformAt: '10:10–10:15', platform: 14, arrive: '12:37',
        next: 'later', switchLabel: '改乘 11:23', source: 'posterTrain',
      },
    },
    stops: [
      stop('hall', '09:15 到场 · 09:45 离开展板', '若朋友是 10:00 开始的主会第 5 场，先找板、领胶条，09:30 起上墙。拍照交接后，步行去 Central。', { title: 'ICC 帮忙贴海报' }),
      stop('central', '10:05 会合 · 10:23 发车', '在中央大厅（Grand Concourse）的列车信息屏前见。看屏幕找 Kiama via Wolli Creek，争取 10:10–10:15 到站台，提前 8–13 分钟候车。', { title: 'Central 中央大厅' }),
      stop('blowhole', '12:37 到 Kiama · 13:35 回站', '从车站沿港走到灯塔和喷水洞。建议 13:10 左右折返，13:35 回车站，坐 13:50 往 Bomaderry 的火车。'),
      stop('gerringong', '13:58 到站', '沿 Belinda Street 上坡到 Fern Street。想加餐就买份点心或咖啡，再去 Tasman Drive 的草坡。'),
      seaWalk,
      headBack('约 16:35 从海边折返', '给上坡回站和候车留近一小时。17:33 从 Gerringong 出发，在 Kiama 换车，20:07 到 Central。'),
    ],
    routes: [hallWalk, [...southRail, ...harbourWalk.slice(3)], twoTowns],
    notes: [
      note('从展板到车厢，留 38 分钟', 'ICC 官网估计从场馆走到 Central 约 10 分钟。09:45 从展板旁动身，给出展厅、过马路和找大厅留出余量。若到 10:00 才离场，先联系她，再决定是否改乘 11:23。', ['iccWalk', 'thuMorning', 'board']),
      note('把午饭带上车', 'Kiama 两班车之间只有 73 分钟。这趟略过 The Hungry Monkey 的堂食，把时间留给灯塔和喷水洞。若列车晚点，就缩短港边散步。', ['posterTransfer']),
      note('回城记得在 Kiama 换车', '17:33 从 Gerringong 出发，20:07 到 Central。想多看一会儿海，可选 18:35 出发，21:02 到 Central。若上午要留在 ICC 撤展到 13:00，建议改选「两天对调」。', ['posterReturn']),
    ],
    links: ['posterTrain', 'posterTransfer', 'posterReturn', 'board', 'coast', 'blowhole', 'headland'],
  };
  const laterPoster = {
    ...posterTrip,
    title: '晚一班出发，先去小镇吃午饭',
    intro: '如果会场耽搁了，发消息改约 11:05 会合。已经在 Central 就在大厅休息，11:10 再去站台。到 Kiama 先吃午饭，再去灯塔。',
    ticket: {
      time: '11:23', title: 'Central → Kiama',
      boarding: {
        leave: '10:40', meet: '11:05', platformAt: '11:10–11:15', platform: 13, arrive: '13:38',
        next: 'poster', switchLabel: '切回 10:23', source: 'lateTrain',
      },
    },
    stops: [
      stop('hall', '上午场建议 09:15 到场', '若是主会第 5 场，先找到展板，09:30 起上墙。10:40 前离开 ICC，给步行、会合和进站留 43 分钟。', { title: 'ICC 帮忙贴海报' }),
      stop('central', '11:05 会合 · 11:23 发车', '在中央大厅（Grand Concourse）的列车信息屏前会合。按屏幕找往 Kiama 的南海岸线，争取 11:10–11:15 到站台。', { title: 'Central 中央大厅' }),
      stop('monkey', '13:38 到 Kiama', '先去 Collins Street 吃饭，赶在厨房午休前点餐。想多看海就选外带。'),
      stop('blowhole', '约 14:30 看灯塔', '饭后沿港去喷水洞，15:25 左右回到 Kiama 站，坐 15:41 往 Bomaderry 的车。'),
      stop('gerringong', '15:49 到站', '从车站经 Fern Street 走向海边，下午把时间多留给岬角。'),
      seaWalk,
      headBack('约 17:35 从海边折返', '18:35 从 Gerringong 出发，经 Kiama 换车，21:02 到 Central。可以在镇上备点回程吃的。'),
    ],
    routes: [hallWalk, [...southRail, ...harbourWalk, kiamaStation], twoTowns],
    notes: [
      note('贴好就走，先约好交接', '若是 10:00 开始的主会第 5 场，09:30 起可贴。约好由朋友讲解和撤展。若要留到 13:00，建议选「两天对调」。', ['thuMorning', 'board', 'iccWalk']),
      note('晚出发，返程也晚一点', '两镇之间坐 15:41 的火车，晚上 21:02 回到 Central。若赶不上 11:23，下一班 12:23 → 14:37，改成只逛 Kiama 更轻松。', ['lateTrain', 'lateTransfer', 'lateReturn']),
    ],
  };
  const thursdayCoast = {
    ...hotelToCoast('10'),
    defaultVariant: '酒店出发',
    alternatives: {
      poster: { label: '先贴海报', day: afterPoster },
      later: { label: '先贴海报 · 晚一班', day: laterPoster },
    },
  };

  const fridayCoast = {
    ...coast,
    title: '先去草坡，再回 Kiama',
    intro: '周五先去 Gerringong，把草坡和海景留给上午。中午回 Kiama 吃饭看灯塔，下午坐 14:55 的火车直达悉尼。',
    ticket: {
      icon: 'train', label: '建议离开酒店', time: '06:35', title: '先去 Gerringong',
      text: '07:23 Central 出发 · 14:55 Kiama 返程 · 17:04 到 Central',
    },
    extraKit: ['早餐，核对 737 的支付方式'],
    stops: [
      stop('central', '07:23 发车', '按环形码头万豪估算，06:35 出门，坐火车去 Central。07:23 坐南海岸线，09:38 抵 Kiama，换 09:52 的车。'),
      stop('gerringong', '10:00 到站', '先逛 Fern Street，再去 Tasman Drive。车站到海边有坡，随时可以在岬角折返。'),
      seaWalk,
      headBack('约 11:25 从海边折返', '12:25 在 Gerringong 站坐 737 巴士，12:45 到 Kiama。出发前向运营方核对付款方式。'),
      stop('monkey', '约 12:45 午饭', '到 Kiama 后先吃饭，再沿港去灯塔。等位时间长就买外带。'),
      stop('blowhole', '14:40 前回车站', '从港边去喷水洞。14:55 从 Kiama 发车，17:04 直达 Central。建议 14:15 左右从灯塔折返。'),
    ],
    routes: [southRail, twoTowns, [kiamaStation, ...harbourWalk, kiamaStation]],
    notes: [
      note('三段车程，先记好返程', '737 线路标注不接受 Opal。想全程坐火车，就在 Gerringong 吃午饭，13:35 乘车回 Kiama，剩约一小时看灯塔，14:55 回悉尼。', ['fridayTrain', 'fridayTransfer', 'bus737', 'fridayReturn']),
      note('如果错过 14:55 那班车', '北行就是从小镇往悉尼回。周五 15:50 起，北行列车在 Bomaderry 至 Wollongong 这一段由巴士接替，途经 Gerringong 和 Kiama。若傍晚才走，要先坐替代巴士到 Wollongong，再换火车去悉尼。15:50 是整段线路开始调整的时间，各站末班火车要单查。反方向从 14:50 起调整。', ['rail', 'planner']),
    ],
  };

  const watsonsStops = [
    stop(
      'quay',
      '上午',
      '在环形码头搭 F9 出发，抵达 Watsons Bay 后步行游览。上船前顺手看一眼返程班次。',
    ),
    stop('watsons', '抵达后', '上岸后穿过 Robertson Park，朝 Military Road 和 The Gap 方向走。'),
    stop('gap', '先看外海', '先到临太平洋的观景台看砂岩海崖，再折回港湾一侧。'),
    stop('camp', '沿岸步行', '穿过 Watsons Bay 的街巷到 Camp Cove，从沙滩北端接入 South Head 步道。'),
    stop(
      'hornby',
      '午前后',
      '沿 South Head Heritage Trail 看红白相间的灯塔，走回码头，吃一份炸鱼薯条再搭船。',
    ),
  ];
  const rocksEvening = [
    stop('nurses', '17:00–17:20',
      '这次一起走。沿 Nurses Walk 向北，在 Captain Tench Arcade 的巷口停一停。第一晚若有喜欢的店，这次就在门前合个影。'),
    stop('playfair', '17:20–17:45',
      '过 Argyle Street，沿 Playfair Street 看老排屋、阳台和路边小店。天还亮着，挑一面有光的石墙，轮流拍张街景。'),
    stop('market', '17:45 起 · 晚餐',
      '沿 George Street 往环形码头方向走，去 First Fleet Park 一带逛 Jolly 圣诞夜市。各选一份小吃分着尝，累了就从这里回万豪。'),
    stop('cove', '19:15 从夜市出发',
      '想再看一会儿海，就沿港往北走到坎贝尔湾。绕过旧仓库，在木栈道看大桥和来往的船。', { optional: true }),
    stop('hickson', '约 19:35–19:50',
      '沿水走到 Hickson Road Reserve，在草坪边隔水拍歌剧院，转身再看大桥。19:59 左右日落，想看天色变化就多坐一会儿。', { optional: true }),
  ];
  const rocksArea = rocksEvening.map(s => s.place);
  const rocksRoutes = [walks.lanes, walks.waterfront];
  const watsons = {
    kit: 'ferry',
    short: '海湾与岩石区',
    title: '上午看灯塔，傍晚一起逛岩石区',
    intro: '上午坐船去 Watsons Bay，午后回万豪歇一会儿。17:00 趁天亮，两个人重走第一晚的老巷，吃过夜市小吃，再看要不要去港边。',
    region: 'Watsons Bay 与岩石区',
    zoomCap: 17,
    areas: { 岩石区: rocksArea },
    overviewStops: ['quay', 'watsons', 'hornby', 'centennial'],
    ticket: { rocks: true, rest: true },
    focus: ['watsons', 'gap', 'camp', 'hornby'],
    focusName: '海岬',
    photos: ['hornby', 'camp', 'gap', 'rocks', 'playfair', 'cove', 'hickson'],
    stops: [
      {...watsonsStops[0], when: '10:15 出发 · 10:38 靠岸'},
      ...watsonsStops.slice(1),
      stop('hotel', '约 15:00–16:40',
        '参考 14:15 的 F9，14:38 回到环形码头。步行回万豪，约有 1 小时 40 分钟休息和换衣服。16:40 再出门，慢慢走去护士巷。',
        { title: '回万豪午休', guide: 'hotelRocks' }),
      stop('centennial', '替换午休时',
        '百年公园另需乘车。更推荐把这段时间留给午休，两个人傍晚还有力气走老街。', { optional: true }),
      ...rocksEvening,
    ],
    routes: [ferryEast, walks.hornby, ...rocksRoutes],
    notes: [
      note(
        '半日散步的两个方向',
        'The Gap 朝外海，Camp Cove 朝港内。从 Camp Cove 接 South Head 环线，这一小段约 1 公里，留 30–60 分钟。',
      ),
      note(
        '把晚饭留给夜市',
        'Jolly Christmas Night Markets 横跨 The Rocks 和 Circular Quay。12 月 10–20 日每日 16:00–22:30 开放。',
      ),
      note('两班船之间留半天', '可以坐 10:15 的 F9，10:38 到 Watsons Bay。返程参考 14:15 开船，14:38 回到环形码头。两头都提前 10–15 分钟到码头。', ['ferryFri', 'ferryFriBack']),
    ],
    links: ['planner', 'gap', 'hornby', 'market', 'hickson', 'sunset'],
  };

  const fridayBay = {
    ...watsons,
    short: '海湾与地铁站',
    title: '从红白灯塔，走进 Gadigal',
    intro: '上午在 Watsons Bay 看海。14:38 回到环形码头，午后坐一站地铁去看 Gadigal 的壁画和弧形通道。晚饭留给岩石区夜市。',
    region: 'Watsons Bay 与 Gadigal',
    ticket: { rocks: true },
    overviewStops: [...watsons.overviewStops, 'gadigal'],
    areas: { 地铁站: ['quay', 'gadigal'], 岩石区: rocksArea },
    photos: ['hornby', 'gadigal', 'gadigalHall', 'camp', 'gap', 'rocks'],
    stops: [
      ...watsonsStops,
      stop('gadigal', '约 15:10–15:40', '从环形码头步行到 Martin Place，跟 Metro 标志搭 M1 往 Bankstown，一站到 Gadigal。由站台往上走，从 Park Street 出站。'),
      stop('centennial', '想换成公园散步时', '百年公园另需乘车。想看水鸟和树荫，可用它替换下午的地铁站散步，傍晚回岩石区。', { optional: true }),
      ...rocksEvening,
    ],
    routes: [ferryEast, walks.hornby, ['quay', [-33.8672, 151.21036], 'gadigal'], ...rocksRoutes],
    notes: [
      ...watsons.notes,
      note('从海边回城，看一站地铁', 'F9 靠岸后，往 Martin Place 地铁站走，步行和进站留 20–30 分钟。到 Gadigal 看完扶梯壁画，沿 Park Street 往 George Street 走，可顺路进 QVB，再回酒店休息。', ['fromMartin', 'gadigalMap', 'qvb']),
    ],
    links: [...watsons.links, 'gadigal', 'fromMartin'],
  };

  const thursdayBay = {
    ...watsons,
    ticket: null,
    photos: ['hornby', 'camp', 'gap', 'rocks', 'playfair'],
    links: ['planner', 'gap', 'hornby', 'market'],
    overviewStops: ['quay', 'watsons', 'hornby', 'hall'],
    areas: { 岩石区: rocksArea.slice(0, 3) },
    short: '海湾与夜市',
    title: '散会后，坐船去看灯塔',
    intro: '你上午去 ICC，两人中午在环形码头会合。下午去 Watsons Bay。若 16:38 回到环形码头，17:00 起一起逛岩石区和夜市。船晚了就少走一条街，今晚早点休息。',
    extraKit: ['参会证、对方的展板号、场次与海报'],
    stops: [
      stop('hall', '按对方场次', '先确认能上墙的时间。贴好后发消息给她，在环形码头的 F9 登船口会合。', { title: 'ICC 帮忙贴海报' }),
      stop('quay', '12:45 或 13:15 开船', '从 ICC 到码头、会合和找船预留 45–60 分钟。到 Watsons Bay 先吃炸鱼薯条，再出发去海崖。'),
      ...watsonsStops.slice(1, 4),
      stop('hornby', '约 15:15 折返', '回到 Camp Cove 后再走回码头，争取 16:00 前到。出发晚就留在沙滩，省下灯塔环线。', { optional: true }),
      ...rocksEvening.slice(0, 3),
    ],
    routes: [['hall', 'quay'], ferryEast, walks.hornby, walks.lanes],
    notes: [
      note('下午有多长', '去程参考 12:45 → 13:08 或 13:15 → 13:38，返程参考 16:15 → 16:38。若在 ICC 留到 13:00 撤展，就查 14:00 以后的船，只逛 The Gap 和 Camp Cove，吃过饭再回城。', ['ferryThu', 'ferryThuBack']),
      watsons.notes[1],
      note('明早的车比较早', '周五回程有铁路施工，建议 06:35 从酒店出发。回酒店前买好早餐，核对第二天的三段车程。', ['rail']),
    ],
  };

  const checkoutStop = stop('hotel', '14:30 回房 · 16:00 退房',
    '14:30 回房，冲澡和整理行李留 20–30 分钟，约有 45–55 分钟能躺下休息。15:45 带齐东西到前台，16:00 办完退房，寄存箱子和海报筒。附近喝杯咖啡或吃点东西，17:30 回来取行李。',
    { title: '回万豪休息、退房', guide: 'hotelCheckout', fixed: true });
  const terminalStop = stop('airport', '17:45–18:00 离店 · 19:00 到 T1',
    `从酒店出发，坐车到国际航站楼，或从 Circular Quay 乘 T8 经 Airport 到 International Airport。你们一起搭 ${returnFlight.number}，${returnFlight.departureTime} 起飞去广州。`,
    { guide: 'flyHome', fixed: true });
  const flightTicket = {
    icon: 'plane', label: '一起返程', time: returnFlight.departureTime,
    group: 'together', title: `${returnFlight.number} · 悉尼 T1`,
    text: '16:00 退房 · 17:45–18:00 离店 · 目标 19:00 到 T1',
  };
  const checkoutNote = note('先和前台约好 16:00 退房',
    '提前确认延迟退房和行李寄存。若酒店给的时间较早，就在早上出门前退房寄存，下午在港边吃饭休息。两种走法都在 17:30 取回行李。', ['airportSat', 'airport']);
  const cityDeparture = {
    kit: 'departure',
    extraKit: ['歌剧院中文导览电子票和平底鞋'],
    short: '市区与返程',
    title: '走进歌剧院，再道别',
    intro: '这是留在市区的备选。若 9 日错过中文导览，上午可按余票补上。已经看过就睡晚点，直接去岩石区吃午餐。下午回酒店休息，16:00 退房。',
    region: '市中心与国际航站楼',
    focus: ['opera', 'rocks', 'qvb'],
    focusName: '市区',
    photos: ['opera', 'qvb', 'rocks', 'garden'],
    ticket: flightTicket,
    stops: [
      stop('opera', '上午按余票安排', '中文导览约 1 小时。按已订场次提前 15 分钟到 Lower Concourse 的 Welcome Centre 签到。', { guide: 'operaTour', title: '歌剧院中文导览' }),
      stop('rocks', '午餐', '一起去岩石区吃午餐，带她重走第一晚记下的小巷。', { guide: 'rocksLunch' }),
      stop('qvb', '午后备选', '沿中庭看拱廊、彩窗和悬钟。喝杯咖啡，再回酒店休息。', { optional: true }),
      checkoutStop, terminalStop,
    ],
    routes: [
      ['opera', [-33.85978, 151.21242], 'quay', 'rocks'],
      ['rocks', [-33.8632, 151.2082], [-33.86798, 151.20665], 'qvb'],
    ],
    notes: [
      note('留在市区的半天', '如果天气不适合游园，可选这条路线。导览提前看中文场次和余票，若已购动物园门票，先核对改期条款。', ['opera', 'zooTickets']),
      checkoutNote,
    ],
    links: ['opera', 'qvb', 'airportSat', 'airport', 'planner'],
  };
  const zooStops = ['tarongaWharf', 'taronga', 'koala', 'giraffe', 'birds'];
  const departure = {
    kit: 'departure',
    extraKit: ['Taronga Zoo Sydney 门票和园区图截图', '水、防晒霜、帽子和好走坡道的鞋', '设 12:30 下山去码头的提醒'],
    short: '动物园与返程',
    title: '和长颈鹿一起看海港',
    intro: '上午在塔龙加动物园（Taronga Zoo Sydney）看考拉、长颈鹿和海港飞鸟。午后坐船回城吃饭，14:30 回酒店休息，16:00 退房。',
    region: '悉尼港、塔龙加动物园与 T1',
    defaultVariant: '动物园',
    alternatives: { city: { label: '市区备选', day: cityDeparture } },
    focus: ['quay', ...zooStops],
    focusName: '渡轮',
    areas: { 园内: zooStops },
    overviewStops: ['quay', 'tarongaWharf', 'airport'],
    zoomCap: 17,
    photos: ['zoo', 'koala', 'birdView', 'quay'],
    ticket: { ...flightTicket, zoo: true },
    stops: [
      stop('quay', '08:40 离店 · 09:12 开船', '先吃早餐，大件行李留在房间。建议 08:55 到环形码头，找开往 Taronga Zoo 的公共渡轮 F2。当前排在 4 号码头，以电子屏为准。', { guide: 'zooFerry' }),
      stop('taronga', '09:24 下船 · 09:30 入园', '在 Taronga Zoo Wharf 下船，跟 Lower Entrance 标志步行约 3 分钟。刷门票入园，留意当天步道和展示安排。'),
      stop('koala', '09:40–10:50', '沿园内主路往上逛 Nura Diya Australia，找袋鼠和考拉。图钉标的是考拉区，早上把时间多留给澳洲动物。'),
      stop('giraffe', '约 11:00–11:30', '走向 African Savannah，找长颈鹿观景处。挑个能把长颈鹿、蓝色海面和对岸城市一起拍进去的位置。'),
      stop('birds', '11:45 入座 · 12:00 开始', '天气合适就看 Free Flight Birds。若取消或座满，改在海港观景处歇一会儿。12:30 左右往下入口走。', { optional: true }),
      stop('tarongaWharf', '13:14 返航 · 13:26 靠岸', '经下入口出园，争取 13:00 前到码头。F2 回到环形码头后就近午餐，14:30 左右回酒店。'),
      checkoutStop, terminalStop,
    ],
    routes: [
      ['quay', [-33.8539, 151.2117], [-33.8516, 151.2166], [-33.855, 151.2285], 'tarongaWharf'],
      ['tarongaWharf', 'taronga', 'koala', 'giraffe', 'birds', 'taronga', 'tarongaWharf'],
      [...walks.quayToCentralRail, ...walks.airportRail, 'airport'],
    ],
    notes: [
      note('半天就走这一圈', '9:30 开园。园区依山而建，下入口进出，先上坡看澳洲动物，再往港湾方向走。地图上的虚线表示顺序，实际走法跟园内路标。', ['zooTickets', 'zooMap', 'zooBirds']),
      note('回船留一班余量', '12:30 往码头走。F2 早一班 12:54 → 13:06，建议 13:14 → 13:26，晚一班 13:34 → 13:46。若渡轮停航，从主入口查 100 路公交回市区或乘出租车。', ['zooOut', 'zooBack', 'zooAccess']),
      checkoutNote,
    ],
    links: ['zooTickets', 'zooMap', 'zooOut', 'zooBack', 'zooBirds', 'airportSat', 'airport'],
  };

  const conferenceThursday = {
    kit: 'meeting',
    short: '全天参会',
    title: '留在达令港，听会',
    intro: '今天留给 NeurIPS。南海岸已挪到 8 日，Bondi 海岸步道留到 11 日。',
    region: '达令港',
    focus: ['expo', 'hall'],
    photos: ['icc', 'exhibition'],
    stops: [
      stop(
        'expo',
        '按会议日程',
        '按想听的报告选择场次，入场前核对房间和楼层。午餐可就近安排在达令港。',
        { title: 'NeurIPS 悉尼会议' },
      ),
      stop(
        'hall',
        '按所选场次',
        '若选了展览中心的场次，从会议中心沿场馆指引过去。以官网当日会场为准。',
        { optional: true },
      ),
    ],
    routes: [['expo', 'hall']],
    notes: [
      note(
        '看清场馆名字',
        'ICC 的 Convention Centre 与 Exhibition Centre 相邻。先选场次，再看对应建筑和楼层。',
      ),
    ],
    links: ['meeting', 'venue'],
  };
  function withMarket(day) {
    return {
      ...day,
      short: '海岸与岩石区',
      ticket: { rocks: true },
      zoomCap: 17,
      overviewStops: ['gadigal', 'iceberg', 'coogee', 'bronte', 'playfair'],
      intro: day.intro + ' 回城顺路逛 Gadigal 地铁站，17:00 一起走岩石区老巷，再逛夜市。',
      stops: [...day.stops, stop('gadigal', '午后回城', '从海滩回市中心，步行去 Gadigal 的 Park Street 入口。沿扶梯下到站台，坐 M1 往 Tallawong，一站到 Martin Place，再走回环形码头。'), ...rocksEvening],
      focusName: '海岸',
      areas: { 地铁站: ['gadigal', 'nurses'], 岩石区: rocksArea },
      routes: [...day.routes, ['gadigal', [-33.8672, 151.21036], 'nurses'], ...rocksRoutes],
      photos: [...day.photos, 'gadigal', 'gadigalHall', 'rocks'],
      notes: [...day.notes, watsons.notes[1]],
      links: [...day.links, 'gadigal', 'market'],
    };
  }
  const hydeStand = [-33.87292, 151.21007];
  function metroBeforeBeach(day, shortWalk) {
    const coastIntro = shortWalk
      ? '从 Icebergs 经 Tamarama 走到 Bronte 吃午饭，下午可以早点回城。'
      : '从 Icebergs 沿海走到 Coogee，约 6 公里。想少走一点就切到 Bronte 短线。';
    return {
      ...day,
      short: '地铁站与海岸',
      title: shortWalk ? '逛完 Gadigal，走到 Bronte' : '先看 Gadigal，再去看海',
      intro: '两个人的第一个上午，从酒店附近的 Martin Place 坐一站地铁，看完扶梯壁画，出站就能转 333 去 Bondi。' + coastIntro,
      region: '市中心与邦迪海岸',
      focusName: '海岸',
      defaultScope: '地铁站',
      areas: { 地铁站: ['martinMetro', 'gadigal'] },
      busStand: hydeStand,
      overviewStops: ['gadigal', 'iceberg', shortWalk ? 'bronte' : 'coogee'],
      photos: ['gadigal', 'gadigalHall', ...day.photos],
      ticket: {
        icon: 'train', label: '建议出门', time: '09:10', title: 'Martin Place → Gadigal',
        text: '09:34 到 Gadigal · 10:12 转 333 · 10:48 到 Bondi',
      },
      stops: [
        stop('martinMetro', '09:10 离店 · 09:33 乘车', '步行到 Martin Place 的 Hunter Street 入口，跟 Metro 标志下楼。搭 M1 往 Bankstown，一站到 Gadigal。'),
        stop('gadigal', '09:34–10:00', '从银色通道走向 Park Street 的扶梯壁画。出站沿 Park Street 向东，过 Elizabeth Street，在海德公园一侧的 A 站乘 333 往 North Bondi。'),
        { ...day.stops[0], when: '10:48 下车 · 约 11:00 开始走' },
        ...day.stops.slice(1),
      ],
      routes: [
        ['martinMetro', 'gadigal', hydeStand, [-33.87635, 151.21021], [-33.88884, 151.23121],
          [-33.89153, 151.24862], [-33.89434, 151.27308], 'iceberg'],
        ...day.routes,
      ],
      notes: [
        note('三段路，睡醒再定出发时间', '按环形码头附近的万豪估算，步行 10–15 分钟到 Martin Place 地铁站。参考 09:33 → 09:34，逛站留 20–30 分钟。昨晚她刚落地，晚起就整段顺延。', ['earlyM1', 'gadigalMap']),
        note('Park Street 出站，转 333 去海边', '步行几分钟到 Hyde Park, Elizabeth St, Stand A。可坐 10:12 → 10:48，也可坐 10:18 → 10:54。在 Campbell Pde opp South Bondi Beach 下车，沿海往南走到 Icebergs。', ['hydeBus', 'earlyBus']),
        ...day.notes,
      ],
      links: ['gadigal', 'earlyM1', 'hydeBus', 'earlyBus', ...day.links],
    };
  }
  const mainBeach = {
    ...metroBeforeBeach(bondi, false),
    defaultVariant: '全程 · Coogee',
    alternatives: { bronte: { label: '短程 · Bronte', day: metroBeforeBeach(shortBeach, true) } },
  };
  const fridayBeach = {
    ...withMarket(bondi),
    defaultVariant: 'Bondi 全程',
    alternatives: {
      bronte: { label: '走到 Bronte', day: withMarket(shortBeach) },
      watsons: { label: 'Watsons Bay', day: fridayBay },
    },
  };

  window.JOURNAL = {
    flights,
    places,
    sources,
    plans: {
      main: [arrival, monday, mainBeach, posterMorning, thursdayCoast, watsons, departure],
      swap: [arrival, monday, mainBeach, posterMorning, thursdayBay, fridayCoast, departure],
      meeting: [arrival, monday, hotelToCoast('08'), posterMorning, conferenceThursday, fridayBeach, departure],
    },
    weekdays: ['周日', '周一', '周二', '周三', '周四', '周五', '周六'],
  };
})();
