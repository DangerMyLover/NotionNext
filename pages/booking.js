import { useEffect } from 'react'
import Head from 'next/head'
import { mountBooking } from '../lib/tok12/booking'

// NotionNext can leave a second theme tree in #__next. Give this route a
// single host outside both trees, without moving or deleting React nodes.
let active = null

function openCalendar () {
  const wrapper = document.createElement('div')
  wrapper.id = 'tok12-booking-page'
  wrapper.lang = 'zh-CN'
  const host = document.createElement('div')
  const style = document.createElement('style')
  // This style is present only while the booking page is mounted.
  style.textContent = [
    'body > #__next { display: none !important; }',
    'body { margin: 0; background: #f6f4ed; overflow-y: auto !important; }',
    '#tok12-booking-page { width: 100%; min-height: 100vh; }'
  ].join('\n')
  wrapper.append(style, host)
  document.body.appendChild(wrapper)
  const previousTitle = document.title
  const title = '和 Tedious Bee 聊聊 · TOK12'
  document.title = title
  let dispose
  try {
    dispose = mountBooking(host)
  } catch {
    // Keep the error actionable even if a browser cannot initialise the UI.
    const link = document.createElement('a')
    link.href = 'mailto:hello@tok12.com'
    link.textContent = 'hello@tok12.com'
    const retry = document.createElement('a')
    retry.href = '/booking'
    retry.textContent = '重新打开'
    const message = document.createElement('p')
    message.style.cssText = 'margin:0 auto;padding:15vh 6vw;max-width:640px;color:#164b39'
    message.append('预约日历未能启动。请', retry, '，或发邮件到 ', link, '。')
    wrapper.replaceChildren(style, message)
    console.error('[TOK12] BOOKING_UI_INIT_FAILED')
  }
  return {
    users: 0,
    close () {
      try {
        if (dispose) dispose()
      } finally {
        wrapper.remove()
        if (document.title === title) document.title = previousTitle
      }
    }
  }
}

function attachCalendar () {
  if (!active) active = openCalendar()
  const calendar = active
  calendar.users++
  return () => {
    calendar.users--
    if (calendar.users === 0) {
      active = null
      calendar.close()
    }
  }
}

export default function BookingPage () {
  useEffect(attachCalendar, [])
  return (
    <>
      <Head>
        <title>和 Tedious Bee 聊聊 · TOK12</title>
        <meta name='robots' content='noindex' />
      </Head>
      <p lang='zh-CN'>
        预约咨询 · 如未显示日历，请开启 JavaScript 或发邮件至{' '}
        <a href='mailto:hello@tok12.com'>hello@tok12.com</a>。
      </p>
    </>
  )
}
