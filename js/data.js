/* ============================================================
   作品数据 —— 你只需要修改这个文件就能换上自己的作品
   ============================================================
   每幅画一个对象，字段说明：
   image      封面图（列表卡片 + 详情默认大图）
   images     【可选】多角度照片数组，最多 9 张，路径放 images/ 或填完整网址。
              第 1 张为默认大图；不填则详情只显示 image 一张，无缩略图栏。
              例："images": ["images/a-1.jpg", "images/a-2.jpg", "images/a-3.jpg"]
   titleZh    中文标题
   titleEn    英文标题
   year       创作年份
   medium     材质，如 "布面油画 / Oil on canvas"
   sizeCm     厘米尺寸，如 "60 × 80 cm"
   sizeIn     英寸尺寸，如 "24 × 32 in"
   price      标价（美元数字），留空则不显示价格
   （图片显示：占位固定为正方形，图片按自身比例等比缩放居中，留白填背景色，无需任何配置）
   category   分类：abstract / landscape / stilllife / portrait
   descZh     中文介绍（一两句话讲灵感或故事）
   descEn     英文介绍
   ============================================================ */

const SITE = {
  artistNameZh: '大卫和维纳斯',
  artistNameEn: 'David and Venus',
  taglineZh: '原创布面油画 · 手工绘制',
  taglineEn: 'Original oil paintings, hand-painted on canvas',
  bioZh: '画家近年专注布面油画创作，作品题材横跨静物花卉、宠物肖像、人物与风景写生。其作品以写实造型为根基，注重光影与色彩的经营；笔触克制而富有温度，在写生的鲜活与静物的凝练之间取得平衡。画面不追求强烈的戏剧冲突，而以安静、明亮、带生活气息的氛围见长，适合悬挂于家居空间，也适合作为原创油画的早期收藏。本站作品均为布面油画原作，创作于 2017 至 2025年间，题材多样、面貌完整，可按空间与喜好单件收藏，亦可成组购藏，呈现一位画家持续观察生活、记录光影的成长脉络。',
  bioEn: 'The artist works in oil on canvas, his subjects ranging from floral still lifes, pets and figures to landscapes. Rooted in realist draftsmanship, his painting attends to light and colour—warm and endearing in fruit and fur, quiet and deep in night scenes and mountains—with restrained brushwork and a calm, bright, lived-in mood. All works are original, painted between 2017 and 2025; they may be collected individually or as a group, tracing his ongoing record of light and daily life.',
  email: 'davidandvenus@hotmail.com',
  siteUrl: 'https://art.b22k.cn', // 部署后改成你的真实网址（canonical / OG / sitemap 用）
  // 表单后端：去 https://web3forms.com 用邮箱免费注册，拿到 Access Key 后粘贴到这里（250 封/月免费）
  // 留空时表单会自动退回 mailto 方式，网站不会坏
  web3formsKey: 'db1dcfd9-29bf-4488-ab88-643d8464e4c2',
  // PayPal 收款：大陆账户通常无法开通 PayPal.me，留空会自动隐藏付款入口，全程走邮件询价。
  // 若将来开通了 PayPal 商业按钮，把按钮链接粘到这里即可重新显示。
  paypalMe: '',
  whatsapp: '',
  instagram: '',
  locationZh: '中国',
  locationEn: 'China',
  shippingZh: '作品从中国直接寄出，通过 DHL 艺术品专线运输，运费按目的地另计。带框作品使用木箱包装并附熏蒸证明。',
  shippingEn: 'Works ship directly from China via DHL art logistics. Shipping is quoted by destination. Framed works are crated with ISPM-15 certification.'
};

const ARTWORKS = [
  {
    "image": "images/peach-still-life-oil-painting.jpg",
    "images": [
      "images/peach-still-life-oil-painting.jpg",
      "images/peach-still-life-detail-1.jpg",
      "images/peach-still-life-detail-2.jpg",
      "images/peach-still-life-detail-3.jpg",
      "images/painting-01-5.jpg",
      "images/painting-01-6.jpg",
      "images/painting-01-7.jpg",
      "images/painting-01-8.jpg",
      "images/painting-01-9.jpg"
    ],
    "titleZh": "红晕初绽",
    "titleEn": "First Blush",
    "year": "2021",
    "medium": "布面油画 / Oil on canvas",
    "sizeCm": "30 × 60 cm",
    "sizeIn": "11.8 × 23.6",
    "price": 680,
    "category": "landscape",
    "descZh": "本幅取竖狭构图，桃枝自左上入画，深紫褐枝干斜贯画面中轴，分出疏密。桃实三两颗错落枝间，近者受光面施胭脂红，背光处转以淡黄月白，最下一颗红尤浓重，稳稳压住下半幅。桃叶狭长，向光处敷黄绿，背光处沉入墨绿，前后层叠，筋脉不事细描而以笔触写出。背景以暖赭色虚化铺陈，光斑斑驳，明暗相生，笔意松散而收放有度。全幅于写实中见写意，设色清丽温润，留住夏日午后的晴光。右下角署款，附 “2021.8” 纪年。",
    "descEn": "Painted in a tall, narrow format, the picture opens with a peach branch entering from the upper left, its deep purple-brown limb cutting diagonally through the central axis and setting the spacing of the whole. A few peaches are set at intervals along the branch: the nearer fruit carries rouge red on its lit side, passing into pale yellow and moon white where the light falls away, while the lowest peach, deepest in tone, anchors the lower half of the canvas. The peach leaves are slender — yellow-green where the sun reaches them, sunk to a dark green in shadow — layered one behind another, their veins laid in with the brush rather than finely delineated. The background dissolves into a warm ochre ground, its dappled light and shadow answering one another, the handling loose yet restrained. Throughout, realism gives way to a painterly ease; the colour is clear and gently warm, holding the bright light of a summer afternoon. Signed lower right and dated \"2021.8\"."
  },
  {
    "image": "images/abstract-colour-study-oil-painting.jpg",
    "images": [
      "images/abstract-colour-study-oil-painting.jpg"
    ],
    "titleZh": "拾色",
    "titleEn": "Gathering Colours",
    "year": "2021",
    "medium": "布面油画 / Oil on canvas",
    "sizeCm": "30 × 40 cm",
    "sizeIn": "11.8 × 15.7 in",
    "price": 320,
    "category": "abstract",
    "descZh": "画面以白色线条将布面分割为大小不一的几何块面，每一块内都作柔和的色彩过渡：粉紫、青绿、赭黄、黛蓝在白底上错落并置，冷暖相衬。这是对色相、明度与冷暖关系的试探；细碎的色块彼此呼应，仿佛把一束光拆分成不同的颜色，也把初学作画的时光一并拾捡进画面。",
    "descEn": "White lines divide the canvas into soft-gradient patches of pink-purple, blue-green, ochre and indigo — an early study of hue, value and temperature, gathering the first moments of learning to paint."
  },
  {
    "image": "images/crimson-rose-still-life-oil-painting.jpg",
    "images": [
      "images/crimson-rose-still-life-oil-painting.jpg"
    ],
    "titleZh": "独芳",
    "titleEn": "A Single Crimson Rose",
    "year": "2022",
    "medium": "布面油画 / Oil on canvas",
    "sizeCm": "30 × 30 cm",
    "sizeIn": "11.8 × 11.8 in",
    "price": 580,
    "category": "stilllife",
    "descZh": "方形画幅中，一枝半开的玫瑰斜出画面，深红花瓣层层翻卷，花心透出粉白。身后的绿叶与光斑被处理成朦胧虚化的背景，红绿相衬，视线自然收拢于花朵本身。笔触含蓄，光影柔和，写一枝独自绽放的沉静，与藏在花瓣里的热烈。",
    "descEn": "A green-toned still life exploring the overlooked quiet moments in ordinary objects."
  },
  {
    "image": "images/woman-evening-portrait-oil-painting.jpg",
    "images": [
      "images/woman-evening-portrait-oil-painting.jpg"
    ],
    "titleZh": "入局",
    "titleEn": "Into the Game",
    "year": "2019",
    "medium": "布面油画 / Oil on canvas",
    "sizeCm": "40 × 50 cm",
    "sizeIn": "15.7 × 19.7in",
    "price": 650,
    "category": "portrait",
    "descZh": "画面以深蓝夜色为底，一位身着白色露背长裙的女子背对观者，缓步走向画面深处。左侧钢琴一角与几何墙面隐在暗处，几道斜光划过空间；白色裙身在冷调背景中格外醒目。背影不语，留下如棋局一般尚未揭晓的悬念。",
    "descEn": "gainst a deep blue night, a woman in a white backless gown walks away into the scene; a piano corner and geometric walls linger in shadow as slanting light cuts across, her silent back leaving an unsolved riddle like a game of chess."
  },
  {
    "image": "images/painting-05-1.jpg",
    "images": [
      "images/painting-05-1.jpg",
      "images/painting-05-2.jpg",
      "images/painting-05-3.jpg",
      "images/painting-05-4.jpg",
      "images/painting-05-5.jpg",
      "images/painting-05-6.jpg",
      "images/painting-05-7.jpg",
      "images/painting-05-8.jpg",
      "images/painting-05-9.jpg"
    ],
    "titleZh": "宝翠之春",
    "titleEn": "Spring Paths in Butchart Gardens",
    "year": "2024",
    "medium": "布面油画 / Oil on canvas",
    "sizeCm": "50W × 40H cm",
    "sizeIn": "19.7W × 15.7H in",
    "price": 620,
    "category": "landscape",
    "descZh": "画面以俯瞰视角展开宝翠花园：大片浓绿草坪之间，白色小径蜿蜒曲折，圆整的灌木与高耸的柏树错落点缀，粉、红、淡紫的花带沿路铺开。色块明快、轮廓概括，把园林的层次与春日的葱郁收入一帧，如从高处望去的一段闲庭信步。",
    "descEn": "A birds-eye view of Butchart Gardens: sweeping green lawns traced by winding white paths, rounded shrubs and tall cypresses dotted between bands of pink, red and pale-purple flowers, bright simplified forms capturing the lushness of spring."
  },
  {
    "image": "images/shennong-stream-landscape-oil-painting.jpg",
    "images": [
      "images/shennong-stream-landscape-oil-painting.jpg"
    ],
    "titleZh": "神农溪",
    "titleEn": "Shennong Stream",
    "year": "2022",
    "medium": "布面油画 / Oil on canvas",
    "sizeCm": "60 × 90 cm",
    "sizeIn": "23.6 × 35.4 in",
    "price": 780,
    "category": "landscape",
    "descZh": "前景一条青碧溪流穿山而来，卵石散落水中，几尾橙红游鱼点缀其间；两岸青山层叠，林木葱郁，白墙民居沿溪岸一字排开。远处峰峦没入云天，天光云影铺在山脊之上，写出神农架峡谷湿润、清幽而生机盎然的气息。",
    "descEn": "A turquoise stream winds out of the mountains into the foreground, pebbles scattered in the water and a few orange-red fish darting among them; layered green hills rise on both banks with white houses along the shore, distant peaks fading into a cloudy sky, capturing the moist, serene vitality of the Shennongjia valley."
  },
  {
    "titleZh": "硕果垂藤",
    "titleEn": "Purple Beads on the Vine",
    "sizeCm": "30 x 60 cm",
    "sizeIn": "12 x 24 in",
    "price": 680,
    "year": "2020",
    "category": "landscape",
    "descZh": "阳光穿过葡萄藤蔓，累累果穗悬于枝头。饱满的葡萄层次丰富，从淡粉、青黄过渡到浓郁深紫，叶片鲜润透亮，蓝天衬出明快鲜活的田园气息，写实细腻，寓意丰收圆满。",
    "descEn": "Sunlight filters through grapevines, with plump clusters hanging from the branches. The grapes show rich tonal shifts, ranging from pale pink and lime yellow to deep violet. Lush green leaves stand out against the bright blue sky. Painted in a delicate realistic style, this work captures a lively pastoral scene, symbolizing abundance and good harvest.",
    "medium": "布面油画 / Oil on canvas",
    "image": "images/painting-07.jpg",
    "images": [
      "images/painting-07.jpg"
    ]
  },
  {
    "titleZh": "红樱满枝",
    "titleEn": "Crimson Beads Amid Green Leaves",
    "sizeCm": "30W x 60H cm",
    "sizeIn": "12W x 24H in",
    "price": 680,
    "year": "2020",
    "category": "landscape",
    "descZh": "浓绿枝叶间，樱桃缀满枝干。果实饱满莹润，深紫透红，高光剔透，鲜活欲滴。写实笔触捕捉自然光感，绿叶层次丰富，生机盎然，寓意珍贵圆满。",
    "descEn": "Clusters of cherries hang heavy among lush foliage. The plump fruits glow with deep purple and crimson hues, with crisp highlights rendering them juicy and inviting. Executed in a realistic style, the work captures natural light and rich layers of green, brimming with vitality, a symbol of preciousness and fulfilment.",
    "medium": "布面油画 / Oil on canvas",
    "image": "images/painting-08-1.jpg",
    "images": [
      "images/painting-08-1.jpg",
      "images/painting-08-2.jpg",
      "images/painting-08-3.jpg",
      "images/painting-08-4.jpg",
      "images/painting-08-5.jpg",
      "images/painting-08-6.jpg",
      "images/painting-08-7.jpg",
      "images/painting-08-8.jpg",
      "images/painting-08-9.jpg"
    ]
  },
  {
    "titleZh": "海棠初绽",
    "titleEn": "Blossoms in Spring Light",
    "sizeCm": "40宽 x50高 cm",
    "sizeIn": "15.7W x 19.7H in",
    "price": 780,
    "year": "2023",
    "category": "landscape",
    "descZh": "画中几枝海棠斜出，粉白花瓣舒展，花苞含红，新叶清润。背景花色朦胧，深浅交叠，似春日晨光穿过繁枝，安静而有生机。",
    "descEn": "Pink-and-white crabapple blossoms stretch along the branches, with tender buds still holding a deeper rose. Fresh green leaves unfold against a soft blur of flowers, as morning light filters through the spring boughs, quiet and full of life.",
    "medium": "布面油画 / Oil on canvas",
    "images": [
      "images/painting-09-1.jpg",
      "images/painting-09-2.jpg",
      "images/painting-09-3.jpg",
      "images/painting-09-4.jpg",
      "images/painting-09-5.jpg",
      "images/painting-09-6.jpg",
      "images/painting-09-7.jpg",
      "images/painting-09-8.jpg",
      "images/painting-09-9.jpg"
    ],
    "image": "images/painting-09-1.jpg"
  },
  {
    "titleZh": "春枝",
    "titleEn": "A Branch of Spring",
    "sizeCm": "60W x 80H cm",
    "sizeIn": "23.6W x 31.4H in",
    "price": 1080,
    "year": "2022",
    "category": "landscape",
    "descZh": "粉白的花簇沿深色枝桠舒展开来，浓绿的叶影在花间闪动。光线穿过枝叶，把春日的轻盈与朦胧留在画布上。",
    "descEn": "Pale pink and white blossoms unfold along dark branches, while deep green leaves shimmer between them. Light filters through the foliage, preserving the lightness and softness of spring on canvas.",
    "medium": "布面油画 / Oil on canvas",
    "images": [
      "images/painting-10-1.jpg",
      "images/painting-10-2.jpg",
      "images/painting-10-3.jpg",
      "images/painting-10-4.jpg",
      "images/painting-10-5.jpg",
      "images/painting-10-6.jpg",
      "images/painting-10-7.jpg",
      "images/painting-10-8.jpg",
      "images/painting-10-9.jpg"
    ],
    "image": "images/painting-10-1.jpg"
  }
];

const I18N = {
  zh: {
    navWorks: '作品', navAbout: '关于', navContact: '联系',
    heroBadge: '原创油画 · 手工绘制', heroTitle: '把安静留在画布上',
    heroSub: '每一幅都是独一份的手绘原作，带着笔触的温度和时间的痕迹。',
    heroCta: '浏览作品', heroCta2: '了解创作',
    worksTitle: '作品集', worksSub: 'Selected works',
    filterAll: '全部', filterAbstract: '抽象', filterLandscape: '风景', filterStilllife: '静物', filterPortrait: '人物',
    aboutTitle: '关于艺术家', aboutSub: 'About the artist',
    contactTitle: '联系与购买', contactSub: 'Enquiries',
    contactLead: '对某幅作品感兴趣，或想定制一幅专属油画？直接发送邮件或填写下方表单，我通常在 48 小时内回复。',
    formName: '你的名字', formEmail: '电子邮箱', formMessage: '想说的话', formSubmit: '发送询价',
    formNote: '我通常在 48 小时内回复。你的邮箱只用于回信，不会公开。',
    formSending: '正在发送…', formSuccess: '✓ 已收到你的询价，我会尽快回复！', formError: '发送失败，请直接发邮件给我，谢谢。',
    directEmail: '或直接发邮件至', shippingTitle: '运输与付款',
    paypal: '通过 PayPal 付款', paypalNote: '（付款前请先邮件确认作品与运费）',
    currency: '美元', inquire: '咨询这幅作品', viewDetails: '查看详情',
    footerRights: '保留所有权利', backTop: '回到顶部',
    basedIn: '所在地',size: '尺寸', year: '年份', medium: '材质', price: '价格', priced: '价格面议',
    trustSub: '安心收藏', trustTitle: '放心购买每一幅原作',
    trust1Title: '7 天不满意可退', trust1Desc: '收货后 7 天内如有任何不满意，作品完好退回即全额退款。',
    trust2Title: '专业包装 · 全程保险', trust2Desc: '美术馆级防损包装，全程运输保险，途中如有损坏由我负责。',
    trust3Title: '随画附真品证书', trust3Desc: '每幅原作均附亲笔签名的真品证书，独一无二，值得长久珍藏。',
    close: '关闭'
  },
  en: {
    navWorks: 'Works', navAbout: 'About', navContact: 'Contact',
    heroBadge: 'Original oil paintings · Hand-painted', heroTitle: 'Quiet moments, kept on canvas',
    heroSub: 'Every piece is a one-of-a-kind hand-painted original, carrying the warmth of the brush and the trace of time.',
    heroCta: 'View works', heroCta2: 'The artist',
    worksTitle: 'Selected works', worksSub: 'Portfolio',
    filterAll: 'All', filterAbstract: 'Abstract', filterLandscape: 'Landscape', filterStilllife: 'Still life', filterPortrait: 'Portrait',
    aboutTitle: 'About the artist', aboutSub: 'About',
    contactTitle: 'Enquiries & purchase', contactSub: 'Get in touch',
    contactLead: 'Interested in a piece, or want a custom painting made for you? Send an email or use the form below. I usually reply within 48 hours.',
    formName: 'Your name', formEmail: 'Email address', formMessage: 'Your message', formSubmit: 'Send enquiry',
    formNote: 'I usually reply within 48 hours. Your email is only used to reply to you.',
    formSending: 'Sending…', formSuccess: '✓ Thank you — your enquiry has been sent. I will reply soon!', formError: 'Something went wrong. Please email me directly — thank you.',
    directEmail: 'Or email me directly at', shippingTitle: 'Shipping & payment',
    paypal: 'Pay with PayPal', paypalNote: '(confirm the work and shipping with me by email first)',
    currency: 'USD', inquire: 'Enquire about this work', viewDetails: 'View details',
    footerRights: 'All rights reserved', backTop: 'Back to top',
    basedIn: 'Based in',size: 'Size', year: 'Year', medium: 'Medium', price: 'Price', priced: 'Price on request',
    trustSub: 'Collector assurance', trustTitle: 'Buy every original with confidence',
    trust1Title: '7-day returns', trust1Desc: 'Not in love with it? Return the work in original condition within 7 days of delivery for a full refund.',
    trust2Title: 'Safe packing, fully insured', trust2Desc: 'Museum-grade protective packing and full transit insurance — any damage on the way is my responsibility.',
    trust3Title: 'Certificate of authenticity', trust3Desc: 'Every original comes with a hand-signed certificate — a truly one-of-a-kind work, made to be kept.',
    close: 'Close'
  }
};
