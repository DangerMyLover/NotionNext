import { parsePrice, readPrices } from '@/lib/tok12/prices'
import { siteConfig } from '@/lib/config'

jest.mock('@/lib/config', () => ({ siteConfig: jest.fn() }))

it.each([
  [900, 900], ['900', 900], ['1,200', 1200], ['¥12,000', 12000], ['￥１２００', 1200],
  ['1200 元', 1200], ['人民币 800', 800]
])('接受 %p', (input, expected) => expect(parsePrice(input)).toBe(expected))

it.each([null, undefined, '', '0', '-5', '面议', '700-900', '1.2万', {}, true])(
  '拒绝 %p', input => expect(parsePrice(input)).toBeNull())

it('只替换 Notion 里填对的价格，其余用默认值', () => {
  const config = { 价格_家庭教育咨询: 900, 价格_密集跟进: '面议' }
  siteConfig.mockImplementation(key => config[key] ?? null)
  expect(readPrices()).toEqual({ consultation: 900, plan: 12000, one: 700, two: 1200, six: 3000 })
})
