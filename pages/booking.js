import { useEffect, useRef } from 'react'
import Head from 'next/head'
import { mountBooking } from '../lib/tok12/booking'

export default function BookingPage () {
  const container = useRef(null)
  useEffect(() => mountBooking(container.current), [])
  return (
    <>
      <Head>
        <title>和 Tedious Bee 聊聊 · TOK12</title>
        <meta name='robots' content='noindex' />
      </Head>
      <div ref={container}>
        <p lang='zh-CN'>正在打开预约日历… 如页面未能加载，请联系 hello@tok12.com。</p>
      </div>
    </>
  )
}
