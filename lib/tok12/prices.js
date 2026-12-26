import { siteConfig } from '@/lib/config'

// 各项服务的价格，单位为人民币元。
// 在 Notion 配置表里新增同名的一行（启用 = Yes，配置值 = 数字）即可修改，不用改代码。
// 填 0 显示“暂时免费”。没有这一行、没有启用，或填的不是数字时，使用这里的默认值。
const PRICES = {
  consultation: ['价格_家庭教育咨询', 800],
  plan: ['价格_整体教育规划', 12000],
  one: ['价格_学期回顾', 700],
  two: ['价格_常规跟进', 1200],
  six: ['价格_密集跟进', 3000]
}

export const FREE = '暂时免费'
export const QUOTE = '单独报价'
export const money = n => '¥' + n.toLocaleString('zh-CN', { maximumFractionDigits: 0 })
export const priceText = n => n === 0 ? FREE : money(n)

// 接受 0、1200、1,200、¥1200、1200元、１２００、免费、暂时免费 这类写法，其他一律返回 null。
export function parsePrice (value) {
  const text = String(value ?? '').normalize('NFKC').replace(/[\s,，¥]|人民币|RMB|CNY|元/gi, '')
  if (text === '免费' || text === FREE) return 0
  if (!/^\d+(\.\d+)?$/.test(text)) return null
  const amount = Math.round(Number(text))
  return amount < 1e7 ? amount : null
}

// 专项服务对应“价格_专项_…”各行。0 为暂时免费，数字是起价，“单独报价”等文字返回 null。
// 没有启用的行不返回，页面就不显示。一行都读不到时全部按单独报价显示，避免页面变空。
export function readSpecials (names) {
  const rows = names.map(name => [name, siteConfig('价格_专项_' + name)])
    .filter(([, value]) => value !== null && value !== undefined)
  return Object.fromEntries(rows.length
    ? rows.map(([name, value]) => [name, parsePrice(value)])
    : names.map(name => [name, null]))
}

export function readPrices () {
  return Object.fromEntries(Object.entries(PRICES).map(([id, [key, fallback]]) =>
    [id, parsePrice(siteConfig(key)) ?? fallback]))
}

// 单次咨询免费期间，把正文里“另行收费”之类的说法换成不涉及收费的写法。
export function withoutCharge (text, free) {
  if (!free) return text
  return text
    .replace('按单次咨询另行收费', '可以另约单次咨询')
    .replace('先通过单次咨询讨论', '先另约一次咨询讨论')
    .replace('单次付费咨询', '单次咨询')
}
