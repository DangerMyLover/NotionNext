// TOK12 代码页面的搜索与分享信息。
// Notion 中 summary 填写了正式简介时，以 Notion 为准；
// 留空，或仍是“可用链接 / 可用 /xxx 访问”这类内部备注时，才使用这里的文字。
const DESCRIPTIONS = {
  about: '我们是生活在多伦多的夫妻、父母，也是教育工作者。陪孩子选一条想试的路，一起准备好备选方案。',
  philosophy: '在爱和信任的关系里安心探索世界，有选择前路的自由，也有从容面对改变的底气。',
  counselling: '择校、课外活动、亲子沟通、跨文化成长。从眼前的一件小事开始，和我们聊聊家庭教育。',
  planning: '从初中到职业发展，把孩子的兴趣、选课、升学和未来工作放在一起考虑，形成一份书面教育规划。',
  followUp: '定期回看教育规划，听听孩子和家长的近况，一起决定哪些值得坚持，哪些可以改变。',
  special: '升学申请、择校与转学、专业与职业探索等需要集中投入时间的事，先商量内容和费用，再由您决定。',
  fees: '家庭教育咨询、整体教育规划、学期跟进与留学监护的费用，以及双方各自的责任。'
}

const isInternalNote = text => /^可用(链接)?\s*\//.test(text)

export function tok12Description (post) {
  const summary = String(post?.summary ?? '').trim()
  if (summary && !isInternalNote(summary)) return summary
  const slug = String(post?.slug ?? '').replace(/^\/+|\/+$/g, '')
  return DESCRIPTIONS[slug] || post?.summary
}

export const BOOKING_META = {
  title: '和 Tedious Bee 聊聊 · TOK12',
  description: '预约一次 20 分钟的免费线上交流，聊聊选课、转学，或是孩子最近遇到的一件小事。',
  image: '/tok12/toronto.webp',
  slug: 'booking',
  type: 'website',
  robots: 'noindex'
}
