'use client'

import React, { useEffect, useRef, useState } from 'react'
import dynamic from 'next/dynamic'
import { useRouter } from 'next/router'
import Loading from '@/components/Loading'
import ArticleLock from '@/components/ArticleLock'
import { siteConfig } from '@/lib/config'
import { FREE, readPrices } from '@/lib/tok12/prices'
import CONFIG from './config'
import { Tok12Style } from './style'
import { Tok12PageStyle } from './pageStyle'
import Tok12Story from './components/Tok12Story'
import Tok12Philosophy from './components/Tok12Philosophy'
import Tok12Counselling from './components/Tok12Counselling'
import Tok12Planning from './components/Tok12Planning'
import Tok12FollowUp from './components/Tok12FollowUp'
import Tok12Fees from './components/Tok12Fees'
import Tok12Special from './components/Tok12Special'

// 只有 Notion 文章用得到，主要页面不必下载。在模块顶层声明，服务器仍会正常输出正文。
const NotionPage = dynamic(() => import('@/components/NotionPage'), { ssr: true })
const Newsletter = dynamic(() => import('./components/Newsletter'), { ssr: true })
const ids = [1, 2, 3]
const field = key => siteConfig('LANDING_' + key, null, CONFIG) ?? CONFIG['LANDING_' + key]
const enabled = value => value === true || String(value).trim().toLowerCase() === 'true'
const plain = value => String(value ?? '').replace(/<br\s*\/?>/gi, '\n').replace(/<[^>]*>/g, '')

// 仅接受站内路径或完整的 HTTP(S) 地址。
function safeLink (value, fallback = '/') {
  const s = typeof value === 'string' ? value.trim() : ''
  if (!s || /[\\\u0000-\u001f]/.test(s) || s.startsWith('//')) return fallback
  if (s.startsWith('/') || s.startsWith('#')) return s
  try {
    const url = new URL(s)
    return ['http:', 'https:'].includes(url.protocol) ? url.href : fallback
  } catch {
    return fallback
  }
}

// 兼容早期模板的 /family 默认值，保留自定义服务链接。
function counsellingEnabled () {
  return String(field('COUNSELLING_ENABLE')).trim().toLowerCase() !== 'false'
}

function serviceLink (index) {
  const href = safeLink(field('PRICING_' + index + '_URL'), '')
  if (index === 1 && counsellingEnabled() && /^\/family\/?$/.test(href)) return '/counselling'
  return href
}

// 读取 NotionNext 已为本次请求整理好的导航，不在浏览器里查询 Notion。
function menuHref (item) {
  const value = [item.href, item.to, item.urlPath, item.slug, item.link, item.path]
    .find(v => typeof v === 'string' && v.trim())
  const raw = (value || '').trim().replace(/^\[[^\]]*\]\((https?:\/\/[^)]+)\)$/, '$1')
  if (!raw || /^\/?#0?$/.test(raw)) return ''
  if (/^[\w\p{L}][\w\p{L}./-]*$/u.test(raw)) return safeLink('/' + raw, '')
  return safeLink(raw, '')
}

// 只跳过当前模板的示例链接。改过目标后，仍可使用原来的标题。
// 不改变数据库中的 status，也不改变详情页的访问权限。
function exampleLink (href) {
  if (!href) return false
  const u = new URL(href, 'https://tok12.com')
  return /(^|\.)tangly1024\.com$/i.test(u.hostname) ||
    (u.hostname === 'github.com' && /^\/(tangly1024|notionnext-org)\/NotionNext\/?$/i.test(u.pathname))
}

function menuRow (item) {
  if (!item || item.show === false || item.hidden || (item.status && item.status !== 'Published')) return null
  const title = plain(item.name || item.title || item.label || item.text).trim()
  return title ? { title, href: menuHref(item), children: [] } : null
}

// 只在顶层解析连续的 Menu / SubMenu。已经分组的子项直接并列显示。
function menuRows (source) {
  const rows = []
  let parent = null
  let hasSlug = false
  function appendChild (item) {
    if (!parent) return
    const child = menuRow(item)
    if (!child || !child.href) return
    // 分组用空 slug 时忽略框架自动补出的父链接。
    if (!hasSlug) parent.href = ''
    const exists = parent.children.some(c => c.title === child.title && c.href === child.href)
    if (!exists) parent.children.push(child)
  }
  for (const item of Array.isArray(source) ? source : []) {
    if (item?.type === 'SubMenu') {
      appendChild(item)
      continue
    }
    parent = menuRow(item)
    if (!parent) continue
    hasSlug = item.type !== 'Menu' || Boolean(String(item.slug ?? '').trim())
    rows.push(parent)
    const sub = [item.subMenus, item.subMenu, item.children, item.submenus, item.items, item.menus]
      .find(value => Array.isArray(value) && value.length)
    if (sub) sub.forEach(appendChild)
  }
  return rows
}

// 尚未上线的页面先不放进菜单，避免点开是 404。
function hiddenLink (href) {
  if (!href) return false
  const path = value => value.trim().split(/[?#]/)[0].replace(/\/+$/, '')
  return String(field('HIDDEN_LINKS') ?? '').split(',').map(path).filter(Boolean).includes(path(href))
}

function cleanMenu (items) {
  return items.flatMap(item => {
    const children = cleanMenu(item.children)
    const href = exampleLink(item.href) || (item.title === '关于我' && item.href === '/#about')
      ? (item.title === '关于我' ? safeLink(field('HEADER_BUTTON_1_URL')) : '')
      : item.href
    if (!children.length && (!href || hiddenLink(href) || (href === '/links' && item.title === '友情链接'))) return []
    return [{ title: item.title, href, children }]
  })
}

// 专项服务排在“跟进和调整”后面。日后若在 Notion 菜单里自己添加了 /special，就以 Notion 为准。
const SPECIAL = '/special'
function withSpecial (menu) {
  if (menu.some(row => [row, ...row.children].some(item => item.href === SPECIAL))) return menu
  return menu.map(row => {
    const at = row.children.findIndex(child => child.href === '/followUp')
    if (at < 0) return row
    const children = [...row.children]
    children.splice(at + 1, 0, { title: '专项服务', href: SPECIAL, children: [] })
    return { ...row, children }
  })
}

function navigation ({ customMenu, customNav }) {
  const useMenu = enabled(siteConfig('CUSTOM_MENU') ?? true)
  const fromMenu = useMenu ? cleanMenu(menuRows(customMenu)) : []
  if (fromMenu.length) return fromMenu
  const pages = cleanMenu(menuRows(customNav))
  const result = [{ title: '首页', href: '/', children: [] }, ...pages.filter(item => item.href !== '/')]
  const defaults = [
    [field('HEADER_BUTTON_1_TITLE'), safeLink(field('HEADER_BUTTON_1_URL'))],
    ['我的教育理念', safeLink(field('HERO_BUTTON_2_LINK'))],
    ['家庭教育咨询', serviceLink(1) || '/'],
    ['教育规划', safeLink(field('PRICING_2_URL'))]
  ]
  for (const [title, href] of defaults) {
    if (!result.some(row => row.href === href || row.title === title)) result.push({ title, href, children: [] })
  }
  return result
}

function MenuItem ({ item, close, expanded, toggle }) {
  const trigger = useRef(null)
  if (!item.children.length) return <a href={item.href} onClick={close}>{item.title}</a>
  const separateLink = Boolean(item.href && item.href !== '/' && !item.children.some(c => c.href === item.href))
  return (
    <div className='tb-group' onKeyDown={e => {
      if (e.key !== 'Escape' || !expanded) return
      e.stopPropagation()
      toggle()
      trigger.current?.focus()
    }}>
      {separateLink && <a href={item.href} onClick={close}>{item.title}</a>}
      <button ref={trigger} type='button' aria-expanded={expanded} onClick={toggle}
        aria-label={separateLink ? item.title + '子菜单' : undefined}>
        {!separateLink && item.title}
        <svg aria-hidden='true' width='14' height='14' viewBox='0 0 16 16'
          style={{ display: 'inline-block', marginLeft: 6, verticalAlign: 'middle' }}>
          <path d={expanded ? 'M3 10l5-5 5 5' : 'M3 6l5 5 5-5'}
            fill='none' stroke='currentColor' strokeWidth='1.6' strokeLinecap='round' strokeLinejoin='round' />
        </svg>
      </button>
      {expanded && (
        <div className='tb-submenu'>
          {item.children.map(child => (
            <a key={child.title + ':' + child.href} href={child.href} onClick={close}>{child.title}</a>
          ))}
        </div>
      )}
    </div>
  )
}

function feesEnabled () {
  return String(field('FEES_ENABLE')).trim().toLowerCase() !== 'false'
}

// 保留自定义网址和原有预约入口。新版启用时默认进入 /fees。
function FeeAction ({ header, onOpen, close }) {
  const configured = safeLink(field(header ? 'HEADER_BUTTON_2_URL' : 'FEES_URL'), '')
  const href = configured || (feesEnabled() ? safeLink(field('FEES_URL'), '/fees') : '')
  const title = !header && href === '/fees' && feesEnabled() ? '费用和责任' : field(header ? 'HEADER_BUTTON_2_TITLE' : 'PRICING_TITLE')
  const className = header ? 'tb-btn tb-header-btn' : 'tb-fee-button'
  if (href) return <a className={className} href={href} onClick={close}>{title}</a>
  return (
    <button type='button' className={className} aria-haspopup='dialog' onClick={() => {
      if (close) close()
      onOpen()
    }}>{title}</button>
  )
}

function Header ({ menu, onOpen }) {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState(-1)
  const header = useRef(null)
  const mobileTrigger = useRef(null)
  function close () {
    setOpen(false)
    setActive(-1)
  }
  useEffect(() => {
    if (!open && active === -1) return
    const dismiss = e => {
      if (!header.current?.contains(e.target)) {
        setOpen(false)
        setActive(-1)
      } else if (!e.target.closest?.('.tb-group')) setActive(-1)
    }
    document.addEventListener('pointerdown', dismiss)
    document.addEventListener('focusin', dismiss)
    return () => {
      document.removeEventListener('pointerdown', dismiss)
      document.removeEventListener('focusin', dismiss)
    }
  }, [open, active])
  return (
    <header ref={header} className='tb-header'>
      <div className='tb-wrap tb-bar' onKeyDown={e => {
        if (e.key !== 'Escape') return
        close()
        if (open) mobileTrigger.current?.focus()
      }}>
        <a className='tb-brand' href='/' onClick={close}>
          <img src={safeLink(field('TESTIMONIALS_AVATAR'))} alt='' width='44' height='44' />
          <span>
            {field('SITE_NAME')}
            <small>{field('SITE_SUBTITLE')}</small>
          </span>
        </a>
        <button ref={mobileTrigger} className='tb-menu' type='button' aria-expanded={open}
          aria-controls='tb-navigation' onClick={() => {
            setActive(-1)
            setOpen(!open)
          }}>
          {open ? '收起' : '菜单'}
        </button>
        <nav id='tb-navigation' data-open={open} data-tok12-menu='5.1' aria-label='主导航'>
          {menu.map((item, i) => (
            <MenuItem key={item.title + i} item={item} close={close} expanded={active === i}
              toggle={() => setActive(previous => previous === i ? -1 : i)} />
          ))}
        </nav>
        <FeeAction header close={close} onOpen={onOpen} />
      </div>
    </header>
  )
}

function LayoutBase ({ children, customMenu, customNav }) {
  const menu = withSpecial(navigation({ customMenu, customNav }))
  const feesDialog = useRef(null)
  const showFees = () => feesDialog.current?.showModal()
  return (
    <div id='theme-landing' data-tok12-version='5' className={(siteConfig('FONT_STYLE') || '') + ' tb-site'}
      style={{ '--tb-primary': field('COLOR_PRIMARY') || '#164b33' }}>
      <Tok12Style />
      <Tok12PageStyle />
      <Header menu={menu} onOpen={showFees} />
      <dialog ref={feesDialog} className='tb-main tb-dialog' aria-label={field('PRICING_TITLE')}>
        <form method='dialog'><button type='submit'>关闭</button></form>
        <Services fees inDialog />
      </dialog>
      <div id='content-wrapper'>{children}</div>
      <footer className='tb-footer'>
        <div className='tb-wrap'>
          <span>Tedious Bee · TOK12</span>
          <a href={safeLink(field('HEADER_BUTTON_1_URL'))}>关于我</a>
          <a href={safeLink(field('HERO_BUTTON_2_LINK'))}>我的教育理念</a>
          <a href={serviceLink(1) || '/'}>家庭教育咨询</a>
          <a href={safeLink(field('PRICING_2_URL'))}>教育规划</a>
          <a href={safeLink(field('ARCHIVE_URL'))}>文章归档</a>
          <FeeAction onOpen={showFees} />
        </div>
      </footer>
    </div>
  )
}

// 加入不可见的连接符，避免 K–12 在行尾被拆成两行。
const keepTogether = text => String(text ?? '').replace(/K([–-])12/g, 'K\u2060$1\u206012')

function Hero () {
  const title = plain(field('HERO_TITLE_1'))
  const split = title.indexOf('，') + 1
  return (
    <section className='tb-hero' aria-labelledby='tb-title'>
      <div className='tb-wrap'>
        <div className='tb-intro'>
          <div className='tb-kicker'>TOK12 · 加拿大就学与成长</div>
          <h1 id='tb-title'>
            {split > 0 && <>{title.slice(0, split)}<br /></>}
            {title.slice(split)}
          </h1>
          <p>{keepTogether(field('HERO_P_1'))}</p>
          <div className='tb-actions'>
            <a className='tb-btn' href={safeLink(field('HERO_BUTTON_1_LINK'))}>{field('HERO_BUTTON_1_TEXT')}</a>
            <a className='tb-link' href={safeLink(field('HERO_BUTTON_2_LINK'))}>{field('HERO_BUTTON_2_TEXT')}</a>
          </div>
        </div>
      </div>
      <img className='tb-scene' src={safeLink(field('HERO_VIDEO_IMAGE'))}
        width='1672' height='941' alt='家长和孩子在多伦多湖边散步，望向远处的城市天际线' />
    </section>
  )
}

function CaseStudy () {
  return (
    <section className='tb-wrap tb-section tb-case' id='sample'>
      <div>
        <h2>{field('FEATURES_BLOCK_HEADER')}</h2>
        <p className='tb-copy'>{plain(field('FEATURES_BLOCK_P'))}</p>
        <a className='tb-link' href={safeLink(field('HERO_BUTTON_1_LINK'))}>了解教育规划</a>
      </div>
      <div className='tb-steps'>
        {[1, 2, 3, 4, 5, 6].map(i => (
          <details key={i} open={i === 1}>
            <summary>{field('FEATURES_BLOCK_' + i + '_TITLE')}</summary>
            <p>{field('FEATURES_BLOCK_' + i + '_P')}</p>
          </details>
        ))}
      </div>
    </section>
  )
}

function About () {
  return (
    <section className='tb-tint' id='about'>
      <div className='tb-wrap tb-section tb-about'>
        <div>
          <p className='tb-kicker'>踏实的信息，真诚的陪伴。</p>
          <h2>{field('FEATURES_HEADER_1')}</h2>
          <span className='tb-sign'>{field('TESTIMONIALS_NICKNAME')}</span>
        </div>
        <div>
          <p className='tb-copy'>{plain(field('FEATURES_HEADER_1_P'))}</p>
          <a className='tb-link' href={safeLink(field('HEADER_BUTTON_1_URL'))}>我的经历与做法</a>
        </div>
      </div>
    </section>
  )
}

function Services ({ fees = false, inDialog = false }) {
  // 首页只写收费方式，不写金额。对应价格在 Notion 里都是 0 时，改写成“暂时免费”。
  const prices = readPrices()
  const free = [prices.consultation, prices.plan, prices.one + prices.two + prices.six].map(n => n === 0)
  return (
    <section id={inDialog ? undefined : (fees ? 'fees' : 'services')} className={fees ? 'tb-tint' : ''}>
      <div className='tb-wrap tb-section'>
        <h2>{field(fees ? 'PRICING_TITLE' : 'FEATURES_HEADER_2')}</h2>
        <p>{field(fees ? 'PRICING_P' : 'FEATURES_HEADER_2_P')}</p>
        <div className={'tb-grid' + (fees ? ' tb-prices' : '')}>
          {ids.map(i => {
            const key = (fees ? 'PRICING_' : 'FEATURES_CARD_') + i
            const priceKey = 'PRICING_' + i
            const anchor = ['family', 'planning', 'follow-up'][i - 1]
            const link = serviceLink(i)
            return (
              <div key={i} className='tb-col' id={fees && !inDialog ? anchor : undefined}>
                <h3>{field(key + '_TITLE')}</h3>
                {fees
                  ? <>
                      <div className='tb-price'>{free[i - 1] ? FREE : field(key + '_PRICE')}</div>
                      <ul>{plain(field(key + '_CONTENT')).split(',').map(s => s.trim()).filter(Boolean)
                        .map((s, j) => <li key={j}>{s}</li>)}</ul>
                    </>
                  : <p>{field(key + '_P')}</p>}
                {link
                  ? <a className='tb-link' href={link}>
                      {fees ? field(priceKey + '_BUTTON') : '了解' + field(key + '_TITLE')}
                    </a>
                  : i === 3 && (
                      <details className='tb-follow'>
                        <summary>{field('PRICING_3_BUTTON')}</summary>
                        <p>{field('FOLLOW_UP_TEXT')}</p>
                      </details>
                    )}
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

function PersonalNote () {
  return (
    <section className='tb-wrap tb-section tb-note'>
      <p className='tb-kicker'>{field('TESTIMONIALS_HEADER')}</p>
      <h2>{field('TESTIMONIALS_P')}</h2>
      <blockquote>{field('TESTIMONIALS_WORD')}</blockquote>
      <p>{field('TESTIMONIALS_NICKNAME')} · {field('TESTIMONIALS_ID')}</p>
      <a className='tb-link' href={safeLink(field('TESTIMONIALS_SOCIAL_URL'))}>{field('TESTIMONIALS_SOCIAL_NAME')}</a>
    </section>
  )
}

// 优先采用 NotionNext 生成的文章路径。只有缺少链接时才从 slug 构造。
function articleLink (post, category) {
  if (post.href || post.urlPath) return safeLink(post.href || post.urlPath, '')
  const slug = String(post.slug || '').trim()
  if (!slug || slug.includes('..') || /[:?#\\]/.test(slug)) return ''
  if (slug.startsWith('/')) return safeLink(slug, '')
  if (slug.includes('/')) return safeLink('/' + slug, '')
  const configured = siteConfig('POST_URL_PREFIX') ?? 'article'
  let prefix = String(configured).replace(/^\/+|\/+$/g, '')
  if (prefix === '%category%') {
    let map = siteConfig('POST_URL_PREFIX_MAPPING_CATEGORY')
    if (typeof map === 'string') {
      try { map = JSON.parse(map) } catch { map = null }
    }
    prefix = typeof map?.[category] === 'string' ? map[category] : 'article'
  }
  if (!/^[\p{L}\p{N}_/-]*$/u.test(prefix)) prefix = 'article'
  return safeLink('/' + (prefix ? prefix + '/' : '') + encodeURIComponent(slug), '')
}

function articleRows (input, depth = 0) {
  if (!input || typeof input !== 'object' || depth > 8) return []
  const descend = value => articleRows(value, depth + 1)
  if (Array.isArray(input)) return input.flatMap(descend)
  if (input.href || input.slug || input.urlPath) {
    return typeof input.title === 'string' ? [input] : []
  }
  // 兼容年月字典、嵌套分组、[月份, 文章数组]，不遍历文章正文或关联页面。
  const groups = Object.entries(input).filter(([key, value]) =>
    value && typeof value === 'object' &&
    (Array.isArray(value) || /^(posts|articles|items|list|data|archivePosts|months|\d{1,4}.*)$/.test(key)))
  return groups.flatMap(([, value]) => descend(value))
}

function labelText (value) {
  return plain(typeof value === 'string' ? value : value?.name || value?.title || value?.value).trim()
}

function collectPosts (sources, showExamples) {
  const seen = new Set()
  const blocked = new Set()
  const list = []
  for (const post of sources.flatMap(source => articleRows(source))) {
    if (!post.title.trim() || (post.type && post.type !== 'Post')) continue
    const category = labelText(post.category)
    const href = articleLink(post, category)
    if (!href || href === '/' || href.startsWith('#')) continue
    const slug = String(post.slug || href).split(/[?#]/)[0].split('/').filter(Boolean).pop() || ''
    const title = post.title.trim()
    // 某些路由会精简掉锁定字段，另行排除已知的加锁模板。
    if ((post.status && post.status !== 'Published') || post.password || post.lock ||
      post.locked || post.isLocked || post.hasPassword || post.hidden ||
      (slug === 'example-2' && title.startsWith('加锁文章'))) {
      blocked.add(href)
      continue
    }
    const example = (slug === 'guide' && title === '模板说明') ||
      (/^example-(?:[1-9]|10)$/.test(slug) && /^(示例文章|加锁文章|EMPTY-ARTICLE|绑定成功测试|空白文章)/.test(title))
    if ((!showExamples && example) || seen.has(href)) continue
    seen.add(href)
    const tags = Array.isArray(post.tagItems) && post.tagItems.length ? post.tagItems : post.tags
    list.push({ title, href, category, tags: Array.isArray(tags) ? tags.map(labelText).filter(Boolean) : [] })
  }
  return list.filter(p => !blocked.has(p.href))
}

// 首页保持原有规则，不展示模板。
function articles (...sources) {
  return collectPosts(sources, false)
}

function PostLinks ({ list }) {
  return (
    <ul className='tb-posts'>
      {list.map((p, i) => (
        <li key={p.href + i}><a href={p.href}>
          <span>{p.title}</span>{p.category && <small>{p.category}</small>}
        </a></li>
      ))}
    </ul>
  )
}

function LayoutIndex ({ posts, latestPosts } = {}) {
  const list = articles(posts, latestPosts).slice(0, 3)
  return (
    <main className='tb-main'>
      <Hero />
      <CaseStudy />
      <About />
      <Services />
      {list.length > 0 && (
        <section className='tb-wrap tb-section tb-notes'>
          <h2>教育手记</h2>
          <PostLinks list={list} />
        </section>
      )}
      <Services fees />
      {feesEnabled() && (
        <div className='tb-wrap' style={{ textAlign: 'center', padding: '22px 0' }}>
          <a className='tb-link' href={safeLink(field('FEES_URL'), '/fees')}>查看费用和责任 · 含密集跟进与留学监护</a>
        </div>
      )}
      <PersonalNote />
      {enabled(field('NEWSLETTER')) && <Newsletter />}
    </main>
  )
}

function Layout404 () {
  return (
    <main className='tb-main tb-wrap tb-section tb-empty'>
      <p className='tb-kicker'>TOK12 · 404</p>
      <h1>找不到这个页面</h1>
      <p>链接可能已经变更。你可以回到首页，或到文章归档里找一找。</p>
      <div className='tb-actions'>
        <a className='tb-btn' href='/'>返回首页</a>
        <a className='tb-link' href={safeLink(field('ARCHIVE_URL'))}>浏览文章归档</a>
      </div>
    </main>
  )
}

function LayoutSlug (props) {
  const { post, lock } = props
  const router = useRouter()
  const { asPath, route, isFallback, isReady } = router
  const delay = Number(siteConfig('POST_WAITING_TIME_FOR_404') ?? 3)
  const redirect = enabled(field('POST_REDIRECT_ENABLE')) && route === '/[prefix]/[slug]'
  const target = redirect ? safeLink(field('POST_REDIRECT_URL'), '') : ''

  useEffect(() => {
    if (isReady === false || isFallback) return
    if (target && /^https?:\/\//i.test(target)) {
      const base = new URL(target)
      if (base.origin !== window.location.origin) {
        const current = new URL(asPath, window.location.origin)
        if (current.searchParams.get('theme') === 'landing') current.searchParams.delete('theme')
        base.pathname = base.pathname.replace(/\/+$/, '') + current.pathname
        base.search = current.search
        base.hash = current.hash
        window.location.replace(base.href)
        return
      }
    }
    if (post || lock) return
    const timer = window.setTimeout(() => {
      if (router.asPath === asPath && !router.isFallback) router.replace('/404')
    }, (Number.isFinite(delay) && delay >= 0 ? delay : 3) * 1000)
    return () => window.clearTimeout(timer)
  }, [asPath, isReady, isFallback, target, post, lock, delay, router])

  if (!post && !lock) return <Loading />
  // 只替换公开 /about、/philosophy、/counselling、/planning、/followUp 和 /fees 的正文，沿用 LayoutBase 的菜单和页脚。
  const path = String(asPath || '').split(/[?#]/)[0].replace(/\/+$/, '')
  const slug = String(post?.slug || '').replace(/^\/+|\/+$/g, '')
  const feesPage = path === '/fees' || ((!asPath || path === '/[slug]') && slug === 'fees')
  if (post && !lock && !isFallback && feesPage && !target && feesEnabled()) {
    return (
      <Tok12Fees
        booking={safeLink(process.env.NEXT_PUBLIC_TOK12_BOOKING_URL, '/booking')}
        counselling={serviceLink(1) || '/counselling'}
        planning={safeLink(field('PRICING_2_URL'), '/planning')}
        follow={safeLink(field('PRICING_3_URL'), '/followUp')}
        special={SPECIAL}
      />
    )
  }

  // 由 pages/special.js 提供，不经过 Notion 的 Page。
  if (post?.id === 'tok12-special') {
    return (
      <Tok12Special
        booking={safeLink(process.env.NEXT_PUBLIC_TOK12_BOOKING_URL, '/booking')}
        planning={safeLink(field('PRICING_2_URL'), '/planning')}
        fees={safeLink(field('FEES_URL'), '/fees')}
        follow={safeLink(field('PRICING_3_URL'), '/followUp')}
      />
    )
  }

  const followUp = path === '/followUp' || ((!asPath || path === '/[slug]') && slug === 'followUp')
  if (post && !lock && !isFallback && followUp && !target && String(field('FOLLOWUP_ENABLE')).trim().toLowerCase() !== 'false') {
    return (
      <Tok12FollowUp
        booking={safeLink(process.env.NEXT_PUBLIC_TOK12_BOOKING_URL, '/booking')}
        fees={safeLink(field('FEES_URL'), '/fees')}
        planning={safeLink(field('PRICING_2_URL'), '/planning')}
      />
    )
  }

  const planning = path === '/planning' || ((!asPath || path === '/[slug]') && slug === 'planning')
  if (post && !lock && !isFallback && planning && !target && String(field('PLANNING_ENABLE')).trim().toLowerCase() !== 'false') {
    return (
      <Tok12Planning
        booking={safeLink(process.env.NEXT_PUBLIC_TOK12_BOOKING_URL, '/booking')}
        fees={safeLink(field('FEES_URL'), '/fees')}
        follow={safeLink(field('PRICING_3_URL'), '/followUp')}
      />
    )
  }

  const counselling = path === '/counselling' || ((!asPath || path === '/[slug]') && slug === 'counselling')
  if (post && !lock && !isFallback && counselling && !target && counsellingEnabled()) {
    return (
      <Tok12Counselling
        fees={safeLink(field('FEES_URL'), '/fees')}
        booking={safeLink(process.env.NEXT_PUBLIC_TOK12_BOOKING_URL, '/booking')}
      />
    )
  }

  const philosophy = path === '/philosophy' || ((!asPath || path === '/[slug]') && slug === 'philosophy')
  if (post && !lock && !isFallback && philosophy && !target && String(field('PHILOSOPHY_ENABLE')).trim().toLowerCase() !== 'false') {
    return (
      <Tok12Philosophy
        story={safeLink(field('HEADER_BUTTON_1_URL'), '/about')}
        booking={safeLink(process.env.NEXT_PUBLIC_TOK12_BOOKING_URL, '/booking')}
      />
    )
  }

  const about = path === '/about' || ((!asPath || path === '/[slug]') && slug === 'about')
  if (post && !lock && !isFallback && about && !target && String(field('STORY_ENABLE')).toLowerCase() !== 'false') {
    return (
      <Tok12Story
        philosophy={safeLink(field('HERO_BUTTON_2_LINK'), '/philosophy')}
        booking={safeLink(process.env.NEXT_PUBLIC_TOK12_BOOKING_URL, '/booking')}
      />
    )
  }

  return (
    <div id='container-inner' className='mx-auto max-w-screen-lg px-5 py-10 md:p-12'>
      <div id='article-wrapper'>
        {lock ? <ArticleLock {...props} /> : <NotionPage {...props} />}
      </div>
    </div>
  )
}

// 分类和标签首页有时只有选项与最近文章。此时复用本站公开归档的
// Pages Router 数据。请求失败时仍可通过 NotionNext 原生分类和标签链接浏览。
async function readArchive (signal) {
  const next = window.__NEXT_DATA__
  if (!next?.buildId) throw new Error('No page data')
  const locale = next.locale ? encodeURIComponent(next.locale) + '/' : ''
  const url = '/_next/data/' + encodeURIComponent(next.buildId) + '/' + locale + 'archive.json'
  const res = await fetch(url, { signal, mode: 'same-origin', credentials: 'omit' })
  if (!res.ok) throw new Error('Archive unavailable')
  const data = (await res.json())?.pageProps
  if (!data || !articleRows([data.archivePosts, data.posts]).length) throw new Error('No archive')
  return [data.archivePosts, data.posts]
}

function Collection (props) {
  const { mode, title, posts, archivePosts, latestPosts, keyword, categoryOptions, tagOptions } = props
  const router = useRouter()
  const isIndex = mode === 'category' || mode === 'tag'
  const initial = mode === 'search' ? plain(keyword || router.query?.keyword || router.query?.q) : ''
  const [term, setTerm] = useState(initial)
  const [group, setGroup] = useState('')
  const [remote, setRemote] = useState(null)
  // 测试结束后可在 config.js 的 CONFIG 中添加 LANDING_SHOW_EXAMPLE_POSTS: false,
  const exampleSetting = String(field('SHOW_EXAMPLE_POSTS')).trim().toLowerCase()
  const showExamples = mode !== 'search' && !['false', '0'].includes(exampleSetting)
  const hasArchive = articleRows(archivePosts).length > 0
  const postTotal = articleRows(posts).length
  const needsArchive = isIndex && !hasArchive && (!postTotal || Number(props.postCount) > postTotal)
  useEffect(() => { setTerm(initial); setGroup('') }, [initial, router.asPath, mode])
  useEffect(() => {
    if (!needsArchive) return
    const controller = new AbortController()
    let active = true
    setRemote(null)
    const timeout = window.setTimeout(() => controller.abort(), 9000)
    readArchive(controller.signal)
      .then(rows => { if (active) setRemote(rows) })
      .catch(() => { if (active) setRemote(false) })
      .finally(() => window.clearTimeout(timeout))
    return () => {
      active = false
      window.clearTimeout(timeout)
      controller.abort()
    }
  }, [needsArchive, mode])

  const sources = isIndex || mode === 'archive' ? [archivePosts, posts] : [posts]
  if (needsArchive && remote) sources.unshift(...remote)
  if ((isIndex || mode === 'archive') && !sources.some(s => articleRows(s).length)) sources.push(latestPosts)
  const list = collectPosts(sources, showExamples)
  const labels = p => mode === 'tag'
    ? (p.tags.length ? p.tags : ['无标签'])
    : mode === 'category' ? [p.category || '未分类'] : []
  const choices = mode === 'tag' ? tagOptions : categoryOptions
  const native = isIndex && Array.isArray(choices) ? choices.map(labelText).filter(Boolean) : []
  const present = new Set(list.flatMap(labels))
  // 若归档只给出标题和链接，保留原生分类与标签入口。
  const hasLabels = list.some(p => mode === 'tag' ? p.tags.length : p.category)
  const options = [...new Set([...native, ...present])].filter(s =>
    present.has(s) || !hasLabels || (needsArchive && !remote))
  const query = term.trim().toLowerCase()
  const matches = list.filter(p =>
    (!group || labels(p).includes(group)) &&
    [p.title, p.category, ...p.tags].join(' ').toLowerCase().includes(query))
  const loading = needsArchive && remote === null
  return (
    <main className='tb-main tb-wrap tb-section tb-empty'>
      <p className='tb-kicker'>Tedious Bee · TOK12</p>
      <h1>{title}</h1>
      {list.length > 0 && (
        <label className='tb-search'>在本页按标题、分类或标签查找
          <input type='search' value={term} onChange={e => setTerm(e.target.value)} />
        </label>
      )}
      {options.length > 0 && <div className='tb-filters' style={{ flexWrap: 'wrap' }}>
        <button type='button' aria-pressed={!group} onClick={() => setGroup('')}>全部</button>
        {options.map(s => present.has(s) && !(needsArchive && !remote && native.includes(s))
          ? <button key={s} type='button' aria-pressed={group === s} onClick={() => setGroup(s)}>{s}</button>
          : <a key={s} className='tb-link' href={'/' + mode + '/' + encodeURIComponent(s)}>{s}</a>)}
      </div>}
      {loading && <p role='status'>正在读取完整归档…</p>}
      {needsArchive && remote === false && (
        <p role='status'>完整归档暂未载入。可以从下方的文章归档继续浏览。</p>
      )}
      {matches.length > 0
        ? <PostLinks list={matches} />
        : !loading && <p role='status'>{list.length ? '本页没有匹配的文章。' : '这里暂时没有可显示的文章。'}</p>}
      <div className='tb-actions'>
        {mode === 'archive'
          ? <a className='tb-link' href='/'>返回首页</a>
          : <a className='tb-link' href={safeLink(field('ARCHIVE_URL'))}>文章归档</a>}
        <a className='tb-link' href={safeLink(field('HERO_BUTTON_1_LINK'))}>了解教育规划</a>
      </div>
    </main>
  )
}

const LayoutSearch = props => <Collection {...props} mode='search' title='搜索文章' />
const LayoutArchive = props => <Collection {...props} mode='archive' title='文章归档' />
const LayoutCategoryIndex = props => <Collection {...props} mode='category' title='文章分类' />
const LayoutPostList = props => <Collection {...props} mode='list' title='文章列表' />
const LayoutTagIndex = props => <Collection {...props} mode='tag' title='文章标签' />

export {
  Layout404,
  LayoutArchive,
  LayoutBase,
  LayoutCategoryIndex,
  LayoutIndex,
  LayoutPostList,
  LayoutSearch,
  LayoutSlug,
  LayoutTagIndex,
  CONFIG as THEME_CONFIG
}
