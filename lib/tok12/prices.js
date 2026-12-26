import { siteConfig } from '@/lib/config'

// 费用页的价格，单位为人民币元。
// 在 Notion 配置表里新增同名的一行（启用 = Yes，配置值 = 数字）即可修改，不用改代码。
// 没有这一行、没有启用，或填的不是大于 0 的数字时，使用这里的默认值。
const PRICES = {
  consultation: ['价格_家庭教育咨询', 800],
  plan: ['价格_整体教育规划', 12000],
  one: ['价格_学期回顾', 700],
  two: ['价格_常规跟进', 1200],
  six: ['价格_密集跟进', 3000]
}

// 接受 1200、1,200、¥1200、1200元、１２００ 这类写法。
export function parsePrice (value) {
  const text = String(value ?? '').normalize('NFKC').replace(/[\s,，¥]|人民币|RMB|CNY|元/gi, '')
  const amount = /^\d+(\.\d+)?$/.test(text) ? Math.round(Number(text)) : 0
  return amount > 0 && amount < 1e7 ? amount : null
}

export const money = n => '¥' + n.toLocaleString('zh-CN', { maximumFractionDigits: 0 })

// 专项服务对应“价格_专项_…”各行。数字是起价，0 或非数字表示单独报价（null）；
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
