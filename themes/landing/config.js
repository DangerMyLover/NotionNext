// TOK12 · Tedious Bee | NotionNext · themes/landing/config.js
// Notion 单页用 / 加 slug。下列路径沿用访问者当前的域名。
const about = '/about'
const philosophy = '/philosophy'
const counselling = '/counselling'
const planning = '/planning'

// 暂无对应 Page 时留空。配套的 index.js 会显示收费弹窗及可展开的回顾说明。
// 日后发布独立页面后再填入实际的 /slug。
const fees = '/fees'
const followUp = '/followUp'

// 选填公开预约页的完整 HTTPS 网址。没有预约页时仅显示服务说明，不收集资料。
const booking = (process.env.NEXT_PUBLIC_TOK12_BOOKING_URL || '').trim()
const canBook = /^https:\/\/[^/\s?#]+(?:[/?#][^\s]*)?$/i.test(booking)
const redirect = (process.env.NEXT_PUBLIC_POST_REDIRECT_URL || '').trim()

const CONFIG = {
  LANDING_COLOR_PRIMARY: '#164B33',

  // 页首品牌，与个人署名分开设置
  LANDING_SITE_NAME: 'TOK12',
  LANDING_SITE_SUBTITLE: '加拿大就学与成长',

  // 页首
  LANDING_HEADER_BUTTON_1_TITLE: '关于我',
  LANDING_HEADER_BUTTON_1_URL: about,
  LANDING_HEADER_BUTTON_2_TITLE: canBook ? '约我聊聊' : '咨询与收费',
  LANDING_HEADER_BUTTON_2_URL: canBook ? booking : fees,

  // 暂不在菜单显示的站内路径，用英文逗号分隔。英文版上线后删掉 /en 即可恢复。
  LANDING_HIDDEN_LINKS: '/en',

  // 首屏直接显示插画，旧视频地址与提示仅为兼容保留。
  LANDING_HERO_TITLE_1: '先听孩子说，再一起做规划。',
  LANDING_HERO_P_1: '你好，我是 Tedious Bee。我在多伦多做 K–12 独立教育咨询，和本地及留学家庭一起，理清选课、课外活动和升学路上的难题。',
  LANDING_HERO_BUTTON_1_TEXT: '看看我怎么做规划',
  LANDING_HERO_BUTTON_1_LINK: planning,
  LANDING_HERO_BUTTON_2_TEXT: '我的教育理念',
  LANDING_HERO_BUTTON_2_LINK: philosophy,
  LANDING_HERO_VIDEO_IMAGE: '/tok12/toronto.webp',
  LANDING_HERO_VIDEO_IFRAME: '',
  LANDING_HERO_VIDEO_TIPS: '图文案例 · 喜欢研究蚂蚁，就要选生物专业吗？',

  // 个人经历与三项服务
  LANDING_FEATURES_HEADER_1: '我为什么做 TOK12',
  LANDING_FEATURES_HEADER_1_P: '我曾在多伦多公校教育局从事国际学生入学工作。谈到一所学校值不值得去，我想先问问孩子，“到了那里，你最期待一天中的哪个时刻？”<br/>也许是一次实验、一场球赛，或是午饭时能和朋友坐在一起。这样的回答，会影响我们怎么选学校、排课程、留出休息的时间。',
  LANDING_FEATURES_HEADER_2: '我能为你们做些什么？',
  LANDING_FEATURES_HEADER_2_P: '可以从一个眼前的难题聊起，也可以一起做一份完整的规划。以后要不要定期回顾，由你们决定。',

  LANDING_FEATURES_CARD_1_TITLE: '家庭教育咨询',
  LANDING_FEATURES_CARD_1_P: '兴趣班还要不要继续？刚转学，怎样跟老师谈孩子遇到的困难？我们一起想出一个回家就能试的办法。',
  LANDING_FEATURES_CARD_2_TITLE: '教育规划',
  LANDING_FEATURES_CARD_2_P: '我会分别听孩子和家长的想法，把课程、活动和升学选择放进同一份计划，写清取舍和备选方案。',
  LANDING_FEATURES_CARD_3_TITLE: '规划追踪与调整',
  LANDING_FEATURES_CARD_3_P: '定期和孩子聊聊，再请家长补充观察。一起决定哪些安排值得保留，哪些可以暂停，下一步怎么改。',

  // 用一个明确标注的假设案例展示判断和调整过程。
  LANDING_FEATURES_BLOCK_HEADER: '喜欢研究蚂蚁，就要选生物专业吗？',
  LANDING_FEATURES_BLOCK_P: '规划示例 · 虚构案例<br/>九年级的小林喜欢观察蚂蚁，还会把发现写成故事。父母担心将来的就业，小林却连自己最喜欢哪一部分都没想清楚。',
  LANDING_FEATURES_BLOCK_1_TITLE: '先问小林',
  LANDING_FEATURES_BLOCK_1_P: '如果周末只剩一个小时，你想观察蚂蚁、画行为图，还是把新发现写给同学看？',
  LANDING_FEATURES_BLOCK_2_TITLE: '也听听父母',
  LANDING_FEATURES_BLOCK_2_P: '父母怕孩子太早把路走窄。我们约好，先看看他喜欢做什么，再讨论专业。',
  LANDING_FEATURES_BLOCK_3_TITLE: '试一件小事',
  LANDING_FEATURES_BLOCK_3_P: '小林想写一篇带插图的短文，请一位同学读完后讲讲，哪一段最有意思，哪里没看懂。',
  LANDING_FEATURES_BLOCK_4_TITLE: '把选择留住',
  LANDING_FEATURES_BLOCK_4_P: '一起翻学校的课程手册，找出科学、写作和媒体课程，列出要向学校核实的先修要求。',
  LANDING_FEATURES_BLOCK_5_TITLE: '给生活留点空白',
  LANDING_FEATURES_BLOCK_5_P: '这学期先不加竞赛。画图、查资料和改稿都需要时间，周末也得有空休息。',
  LANDING_FEATURES_BLOCK_6_TITLE: '六周后再看',
  LANDING_FEATURES_BLOCK_6_P: '小林喜欢改稿，却被每日观察记录压得很累。我们取消固定打卡，保留自选观察和写作。',

  // 顾问署名寄语。
  LANDING_TESTIMONIALS_HEADER: '写给家长',
  LANDING_TESTIMONIALS_P: '选课表交上去以后，真正要按着这张课表过日子的，是孩子。',
  LANDING_TESTIMONIALS_AVATAR: '/tok12/tok12-logo.png',
  LANDING_TESTIMONIALS_NICKNAME: 'Tedious Bee',
  LANDING_TESTIMONIALS_ID: 'TOK12 独立教育顾问',
  LANDING_TESTIMONIALS_SOCIAL_NAME: '读读我的教育理念',
  LANDING_TESTIMONIALS_SOCIAL_URL: philosophy,
  LANDING_TESTIMONIALS_WORD: '“我希望孩子能慢慢说清楚，自己为什么选这门课，遇到困难可以向谁求助，什么时候愿意再试一次，什么时候想换条路。”',

  // 默认不重定向。迁移时同时设置开关 true 和目标站点 URL。
  LANDING_POST_REDIRECT_ENABLE:
    process.env.NEXT_PUBLIC_POST_REDIRECT_ENABLE === 'true' && /^https?:\/\//i.test(redirect),
  LANDING_POST_REDIRECT_URL: redirect,

  // 具体价格确定后替换三个 PRICE。CONTENT 中的英文半角逗号用于分隔列表。
  LANDING_PRICING_TITLE: '咨询与收费',
  LANDING_PRICING_P: '开始前，我会和你们确认服务范围和费用。初始规划可以独立使用，后续回顾按需订阅。',

  LANDING_PRICING_1_TITLE: '家庭教育咨询',
  LANDING_PRICING_1_PRICE: '按次收费',
  LANDING_PRICING_1_CONTENT: '适合幼儿园至十二年级家庭,聚焦一个具体问题,讨论可行的做法和资源,一份简短的行动建议',
  LANDING_PRICING_1_BUTTON: '了解单次咨询',
  LANDING_PRICING_1_URL: counselling,

  LANDING_PRICING_2_TITLE: '初始教育规划',
  LANDING_PRICING_2_PRICE: '一次性收费',
  LANDING_PRICING_2_CONTENT: '建议七至十二年级,学生与家长分别访谈,比较选课与升学路径,安排课外活动与休息,书面规划及备选方案',
  LANDING_PRICING_2_BUTTON: '了解初始规划',
  LANDING_PRICING_2_URL: planning,

  LANDING_PRICING_3_TITLE: '规划追踪与调整',
  LANDING_PRICING_3_PRICE: '按年订阅',
  LANDING_PRICING_3_CONTENT: '适合已完成初始规划的家庭,与学生定期回顾,听取家长的观察,更新计划并注明调整理由,约定下次回顾重点',
  LANDING_PRICING_3_BUTTON: '了解后续回顾',
  LANDING_PRICING_3_URL: followUp,
  LANDING_FOLLOW_UP_TEXT: '每次回顾，先听孩子说说最近哪件事做得顺、哪件事最费力，再请家长补充观察。我们把决定保留、暂停或替换的安排写进计划，约好下次要回看的问题。是否继续订阅，由家庭决定。',
  LANDING_FEES_URL: fees,
  LANDING_ARCHIVE_URL: '/archive',

  // 仅在邮件订阅已配置完成后开启。
  LANDING_NEWSLETTER: process.env.NEXT_PUBLIC_THEME_LANDING_NEWSLETTER === 'true'
}

export default CONFIG
