import { parsePrice, readPrices, readSpecials } from '@/lib/tok12/prices'
import { siteConfig } from '@/lib/config'

jest.mock('@/lib/config', () => ({ siteConfig: jest.fn() }))

it.each([
  [900, 900], ['900', 900], ['1,200', 1200], ['¥12,000', 12000], ['￥１２００', 1200],
  ['1200 元', 1200], ['人民币 800', 800], [0, 0], ['0', 0], ['0 元', 0], ['免费', 0], ['暂时免费', 0]
])('接受 %p', (input, expected) => expect(parsePrice(input)).toBe(expected))

it.each([null, undefined, '', '-5', '单独报价', '面议', '700-900', '1.2万', {}, true])(
  '拒绝 %p', input => expect(parsePrice(input)).toBeNull())

it('只替换 Notion 里填对的价格，其余用默认值', () => {
  const config = { 价格_家庭教育咨询: 900, 价格_密集跟进: '面议', 价格_学期回顾: 0 }
  siteConfig.mockImplementation(key => config[key] ?? null)
  expect(readPrices()).toEqual({ consultation: 900, plan: 12000, one: 0, two: 1200, six: 3000 })
})

it('专项服务：0 为免费，文字为单独报价，停用的不显示，全都读不到时按单独报价显示', () => {
  const config = { 价格_专项_甲: 0, 价格_专项_乙: '2,000', 价格_专项_丙: '面议' }
  siteConfig.mockImplementation(key => config[key] ?? null)
  expect(readSpecials(['甲', '乙', '丙', '丁'])).toEqual({ 甲: 0, 乙: 2000, 丙: null })
  siteConfig.mockReturnValue(null)
  expect(readSpecials(['甲', '乙'])).toEqual({ 甲: null, 乙: null })
})
