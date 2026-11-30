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
    central: { zh: '悉尼中央车站', en: 'Central Station', ll: [-33.883, 151.2061] },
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
    qvb: {
      zh: '维多利亚女王大厦',
      en: 'Queen Victoria Building',
      ll: [-33.87178, 151.20672],
      photo: 'qvb',
    },
  };

  const sources = {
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
  const marketStop = stop(
    'market',
    '晚上',
    '到岩石区和环形码头逛圣诞摊位。First Fleet Park 有夜间节目，晚餐也可以留在这里。',
  );
  const hotelRest = stop(
    'hotel',
    '午后',
    '回酒店休息、取海报和参会证。把去达令港的交通时间算进 16:00 到场的计划。',
    { title: '回酒店，取海报' },
  );
  const posterStop = stop(
    'hall',
    '16:00 到场',
    '前往 Exhibition Centre 的 Hall 1–4，找到 #S4718。17:00–20:00 展示 PolyVision，结束后就近吃饭休息。',
    { title: '布展与 PolyVision 展示', fixed: true },
  );
  const posterTicket = {
    icon: 'pin',
    label: '海报时间',
    time: '17:00–20:00',
    title: 'PolyVision',
    text: '16:00 到 ICC 准备　·　Hall 1–4　·　#S4718',
  };

  const arrival = {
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
      ),
      stop('hotel', '进城后', '按预订单地址前往万豪放行李，随后优先去 ICC 参加 Expo。', {
        title: '万豪酒店放行李',
      }),
      stop('expo', '下午', '到达令港参加 NeurIPS Expo，按到场时间挑一场想听的活动。', {
        title: 'NeurIPS Expo',
      }),
      stop(
        'quay',
        '会后',
        '在码头西侧看渡轮靠岸，隔着水看见歌剧院的帆尖就好。傍晚或入夜到这里，都有风景。',
      ),
      stop(
        'rocks',
        '晚餐',
        '沿 George Street 找家店坐下，好吃的记下来，之后可以带她再来。吃完累了就直接回酒店。',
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
      { title: 'T1 到达大厅，等她出来' },
    ),
    stop(
      'hotel',
      '约 22:00 到店',
      '接到她后，跟着 Taxi 标志去到达层外的出租车候车区，把万豪预订单上的地址给司机。到店时间随出关、排队和路况浮动，晚餐留到见面后决定。',
      { title: '两个人，一起回万豪' },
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
        { optional: true },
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
      stop('central', '约 19:10–19:20 到站', '从 ICC 步行到 Central 约 20–30 分钟，按所在展厅预留时间。看站内屏幕选经机场的 T8，坐到 International Airport。'),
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
    short: 'Bondi 海岸',
    title: '沿着海岸，走到 Coogee',
    intro:
      '睡饱再出发，第一次一起看悉尼的海。全程从 Bondi 到 Coogee 约 6 公里，边走边拍留 2–3 小时。想轻松些，就在 Bronte 收程。',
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
    short: '合影与海报',
    title: '把桥和帆，拍进合照',
    intro:
      '上午一起第一次走近歌剧院，沿皇家植物园绕到麦考利夫人岬角合影。午后回酒店取海报，16:00 到 ICC 准备。',
    region: '歌剧院、皇家植物园与 ICC',
    focus: ['opera', 'garden', 'point'],
    focusName: '上午',
    photos: ['garden', 'opera', 'botanic', 'exhibition'],
    ticket: posterTicket,
    stops: [
      stop(
        'opera',
        '上午',
        '从环形码头东侧一起走到 Bennelong Point，贴近帆形屋顶，在外侧台阶和海边平台拍照。',
        { title: '第一次一起走近歌剧院' },
      ),
      stop(
        'garden',
        '沿水散步',
        '从歌剧院旁进入皇家植物园，沿 Farm Cove 绕向对岸。朝海的长椅很适合一起坐一会儿。',
      ),
      stop(
        'point',
        '午前合影',
        '走到 Mrs Macquarie’s Point 临 Farm Cove 的西侧，回望歌剧院和海港大桥。让两个人站在前景，把桥与帆一并收入镜头。',
      ),
      hotelRest,
      posterStop,
    ],
    routes: [walks.garden],
    notes: [
      note(
        '合影站在这一侧',
        '站在岬角临 Farm Cove 的一侧，朝西横拍，让完整的桥拱和帆顶进入画面。先找好角度，再请人站在同一位置替你们按下快门。',
      ),
      note(
        '午后留给海报',
        '拍好合照就近午餐、回酒店休息。出门前带上海报和参会证，16:00 到 Exhibition Centre 找 Hall 1–4 的 #S4718。',
      ),
    ],
    links: ['photoSpot', 'garden', 'poster', 'venue'],
  };

  const coast = {
    short: '南海岸小镇',
    title: '去南海岸，吹一整天的风',
    intro:
      '上午在 Kiama 看灯塔和喷水洞，下午到 Gerringong。把时间留给 Tasman Drive 上的草坡和 Werri Beach 南端。',
    region: 'Kiama 与 Gerringong',
    focus: ['blowhole', 'monkey', 'gerringong', 'headland', 'werri'],
    focusName: '南海岸',
    photos: ['kiama', 'werri', 'headland'],
    stops: [
      stop(
        'central',
        '早上出发',
        '两个人从 Central 搭 South Coast Line 去 Kiama。出发前查当天班次、站台和回程衔接。',
      ),
      stop(
        'blowhole',
        '上午',
        '从 Kiama 站步行约 10 分钟到 Blowhole Point，先看白色灯塔，再到围栏内的观景台等一阵海浪。',
      ),
      stop(
        'monkey',
        '午饭',
        '回镇上到 Collins Street 吃午饭。饭后到 Kiama 站，搭往 Gerringong 的南行列车。',
      ),
      stop('gerringong', '下午', '车站在镇中心西侧。先走到 Fern Street，留足步行和傍晚返回车站的时间。'),
      stop(
        'headland',
        '午后散步',
        '从镇中心走到 Tasman Drive，沿开阔的草坡到岬角，看 Werri Beach 的弧线。',
      ),
      stop(
        'werri',
        '折返前',
        '下到 Werri Beach 南端的 Ourie Rock Pool 一带，再返回 Gerringong 站，经 Kiama 回悉尼。',
      ),
    ],
    routes: [
      [
        'central',
        [-34.035, 151.058],
        [-34.2158, 150.9991],
        [-34.4258, 150.8874],
        [-34.5654, 150.8167],
        [-34.67258, 150.85453],
        'blowhole',
      ],
      [
        'blowhole',
        'monkey',
        [-34.67258, 150.85453],
        [-34.7043, 150.8319],
        [-34.74472, 150.81768],
        'gerringong',
        'headland',
        'werri',
      ],
    ],
    notes: [
      note(
        '为何把南海岸放在周五之前',
        '12 月 11 日 14:50 起，Wollongong 往 Bomaderry 改接驳巴士。15:50 起反方向也改巴士。Kiama 与 Gerringong 都在这段线路上。',
      ),
      note(
        '喷水洞听海况',
        '东南来风和涌浪更容易让大喷水洞喷起水柱。浪小时，岬角、灯塔和草坡也值得慢慢走。',
      ),
    ],
    links: ['planner', 'rail', 'coast', 'blowhole', 'lunch', 'headland'],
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
  const watsons = {
    short: 'Watsons Bay',
    title: '坐船去看红白灯塔',
    intro: '用半天绕过海崖、沙滩和红白灯塔。午后搭渡轮回城休息，晚上再到岩石区逛圣诞夜市。',
    region: 'Watsons Bay 与 South Head',
    focus: ['watsons', 'gap', 'camp', 'hornby'],
    focusName: '海岬',
    photos: ['hornby', 'camp', 'gap', 'rocks'],
    stops: [
      ...watsonsStops,
      stop(
        'centennial',
        '午后备选',
        '若还想多走，再绕到百年公园。首选是回酒店歇一会儿，晚些出门逛夜市。',
        { optional: true },
      ),
      marketStop,
    ],
    routes: [ferryEast, walks.hornby, ['quay', 'market']],
    notes: [
      note(
        '半日散步的两个方向',
        'The Gap 朝外海，Camp Cove 朝港内。从 Camp Cove 接 South Head 环线，这一小段约 1 公里，留 30–60 分钟。',
      ),
      note(
        '把晚饭留给夜市',
        'Jolly Christmas Night Markets 横跨 The Rocks 和 Circular Quay。12 月 10–20 日每日 16:00–22:30 开放。',
      ),
    ],
    links: ['planner', 'gap', 'hornby', 'market'],
  };

  const departure = {
    short: '歌剧院与返程',
    title: '走进歌剧院，再道别',
    intro: '11:00 前退房寄存行李。把最后一个白天留在市中心，按余票参加中文导览，在岩石区吃一顿午餐。',
    region: '市中心与国际航站楼',
    focus: ['opera', 'rocks', 'qvb'],
    focusName: '市区',
    photos: ['opera', 'qvb', 'rocks', 'garden'],
    ticket: {
      icon: 'plane',
      label: '一起返程',
      time: returnFlight.departureTime,
      group: 'together',
      title: `${returnFlight.number} · 悉尼 T1`,
      text: '17:45–18:00 从酒店出发　·　目标 19:00 左右到 T1',
    },
    stops: [
      stop('hotel', '11:00 前', '办好退房，把行李寄存在酒店。下午取行李和离店的时间先记下来。', {
        title: '退房，寄存行李',
        fixed: true,
      }),
      stop(
        'opera',
        '按余票安排',
        '中文导览约 1 小时，出发时间按实际预订。提前 15 分钟到 Lower Concourse 的 Welcome Centre 签到，导览中有台阶。',
        { title: '歌剧院中文导览' },
      ),
      stop(
        'rocks',
        '午餐',
        '一起在岩石区吃午餐、看看老街。可以带她回到头两晚自己逛过、觉得值得再去的那一家。',
      ),
      stop('qvb', '时间宽裕', '喜欢建筑的话，进 QVB 看中庭、拱廊和彩窗。根据导览和去机场的时间取舍。', {
        optional: true,
      }),
      stop(
        'airport',
        '19:00 抵达目标',
        `先回酒店取行李，17:45–18:00 出发去 T1，目标 19:00 左右到达。你们在 ${returnFlight.departureTime} 一起搭 ${returnFlight.number} 前往广州。`,
        { fixed: true },
      ),
    ],
    routes: [
      ['opera', [-33.85978, 151.21242], 'quay', 'rocks'],
      ['rocks', [-33.8632, 151.2082], [-33.86798, 151.20665], 'qvb'],
    ],
    notes: [
      note(
        '先看中文场次',
        '歌剧院中文导览每日开设，约 60 分钟。9 日一起在海湾看过帆顶，今天可以走进建筑内部。先选有余票的场次，再排午餐与 QVB。',
      ),
      note(
        '离开前的三行时间',
        '11:00 前退房，17:45–18:00 从酒店出发，目标 19:00 左右到 T1。机场建议国际航班提前 3 小时抵达。',
      ),
    ],
    links: ['opera', 'airport', 'planner'],
  };

  const conferenceThursday = {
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
      short: '海岸与夜市',
      intro: day.intro + ' 晚上回岩石区逛圣诞夜市。',
      stops: [...day.stops, marketStop],
      focusName: '海岸',
      photos: [...day.photos, 'rocks'],
      notes: [...day.notes, watsons.notes[1]],
      links: [...day.links, 'market'],
    };
  }
  const mainBeach = {
    ...bondi,
    defaultVariant: '全程 · Coogee',
    alternatives: { bronte: { label: '短程 · Bronte', day: shortBeach } },
  };
  const fridayBeach = {
    ...withMarket(bondi),
    defaultVariant: 'Bondi 全程',
    alternatives: {
      bronte: { label: '走到 Bronte', day: withMarket(shortBeach) },
      watsons: { label: 'Watsons Bay', day: watsons },
    },
  };

  window.JOURNAL = {
    flights,
    places,
    sources,
    plans: {
      main: [arrival, monday, mainBeach, posterMorning, coast, watsons, departure],
      meeting: [arrival, monday, coast, posterMorning, conferenceThursday, fridayBeach, departure],
    },
    weekdays: ['周日', '周一', '周二', '周三', '周四', '周五', '周六'],
  };
})();
