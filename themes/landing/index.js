'use client'

import React, { useEffect, useRef, useState } from 'react'
import dynamic from 'next/dynamic'
import { useRouter } from 'next/router'
import Loading from '@/components/Loading'
import ArticleLock from '@/components/ArticleLock'
import NotionPage from '@/components/NotionPage'
import { siteConfig } from '@/lib/config'
import CONFIG from './config'
import { Tok12Style } from './style'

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

// 读取 NotionNext 已为本次请求整理好的导航，不在浏览器里查询 Notion。
function menuHref (item) {
  const value = [item.href, item.to, item.urlPath, item.slug, item.link, item.path]
    .find(v => typeof v === 'string' && v.trim())
  const raw = (value || '').trim().replace(/^\[[^\]]*\]\((https?:\/\/[^)]+)\)$/, '$1')
  if (!raw || raw === '#' || raw === '#0' || raw === '/#0') return ''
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

function menuRows (source) {
  const rows = []
  for (const item of Array.isArray(source) ? source : []) {
    if (!item || item.show === false || item.hidden || (item.status && item.status !== 'Published')) continue
    const title = plain(item.name || item.title || item.label || item.text).trim()
    if (!title) continue
    const href = menuHref(item)
    const sub = item.subMenus || item.subMenu || item.children || item.submenus || item.items || item.menus
    const row = { title, href, children: menuRows(sub) }
    if (item.type === 'SubMenu' && rows.length) rows[rows.length - 1].children.push(row)
    else rows.push(row)
  }
  return rows
}

function cleanMenu (items) {
  return items.flatMap(item => {
    const children = cleanMenu(item.children)
    const href = exampleLink(item.href) || (item.title === '关于我' && item.href === '/#about')
      ? (item.title === '关于我' ? safeLink(field('HEADER_BUTTON_1_URL')) : '')
      : item.href
    if (!children.length && (!href || (href === '/links' && item.title === '友情链接'))) return []
    return [{ title: item.title, href, children }]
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
    ['家庭教育咨询', safeLink(field('PRICING_1_URL'))],
    ['教育规划', safeLink(field('PRICING_2_URL'))]
  ]
  for (const [title, href] of defaults) {
    if (!result.some(row => row.href === href || row.title === title)) result.push({ title, href, children: [] })
  }
  return result
}

function MenuItem ({ item, close }) {
  const [expanded, setExpanded] = useState(false)
  const follow = () => { setExpanded(false); close() }
  if (!item.children.length) return <a href={item.href} onClick={close}>{item.title}</a>
  return (
    <div className='tb-group' onBlur={e => {
      if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) setExpanded(false)
    }} onKeyDown={e => { if (e.key === 'Escape') setExpanded(false) }}>
      <button type='button' aria-expanded={expanded} onClick={() => setExpanded(!expanded)}>
        {item.title}<span aria-hidden='true'>{expanded ? ' −' : ' ＋'}</span>
      </button>
      {expanded && (
        <div className='tb-submenu'>
          {item.href && <a href={item.href} onClick={follow}>{item.title}</a>}
          {item.children.map((child, i) => <MenuItem key={child.title + i} item={child} close={follow} />)}
        </div>
      )}
    </div>
  )
}

// 只有真实网址才渲染为链接。没有收费单页时，在当前页面打开说明。
function FeeAction ({ header, onOpen, close }) {
  const href = safeLink(field(header ? 'HEADER_BUTTON_2_URL' : 'FEES_URL'), '')
  const title = field(header ? 'HEADER_BUTTON_2_TITLE' : 'PRICING_TITLE')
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
  const close = () => setOpen(false)
  return (
    <header className='tb-header'>
      <div className='tb-wrap tb-bar' onKeyDown={e => { if (e.key === 'Escape') close() }}>
        <a className='tb-brand' href='/' onClick={close}>
          <img src={safeLink(field('TESTIMONIALS_AVATAR'))} alt='' width='44' height='44' />
          <span>{field('TESTIMONIALS_NICKNAME')}<small>TOK12 · TORONTO</small></span>
        </a>
        <button className='tb-menu' type='button' aria-expanded={open}
          aria-controls='tb-navigation' onClick={() => setOpen(!open)}>
          {open ? '收起' : '菜单'}
        </button>
        <nav id='tb-navigation' data-open={open} aria-label='主导航'>
          {menu.map((item, i) => <MenuItem key={item.title + i} item={item} close={close} />)}
        </nav>
        <FeeAction header close={close} onOpen={onOpen} />
      </div>
    </header>
  )
}

function LayoutBase ({ children, customMenu, customNav }) {
  const menu = navigation({ customMenu, customNav })
  const feesDialog = useRef(null)
  const showFees = () => feesDialog.current?.showModal()
  return (
    <div id='theme-landing' data-tok12-version='5' className={(siteConfig('FONT_STYLE') || '') + ' tb-site'}
      style={{ '--tb-primary': field('COLOR_PRIMARY') || '#164b33' }}>
      <Tok12Style />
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
          <a href={safeLink(field('PRICING_1_URL'))}>家庭教育咨询</a>
          <a href={safeLink(field('PRICING_2_URL'))}>教育规划</a>
          <a href={safeLink(field('ARCHIVE_URL'))}>文章归档</a>
          <FeeAction onOpen={showFees} />
        </div>
      </footer>
    </div>
  )
}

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
          <p>{field('HERO_P_1')}</p>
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
            const link = safeLink(field(priceKey + '_URL'), '')
            return (
              <div key={i} className='tb-col' id={fees && !inDialog ? anchor : undefined}>
                <h3>{field(key + '_TITLE')}</h3>
                {fees
                  ? <>
                      <div className='tb-price'>{field(key + '_PRICE')}</div>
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

// 使用 NotionNext 产生的 href，保留分类前缀、语言及自定义路由。
// 仅在传入的记录有 slug 且没有 href 时，使用本库配置的三个分类路径。
const categoryPrefixes = { 数据: 'statistics', 经验: 'experiences', 活动: 'events' }
function articleLink (post, category) {
  if (post.href || post.urlPath) return safeLink(post.href || post.urlPath, '')
  const slug = String(post.slug || '').trim()
  if (!slug || slug.includes('..') || slug.includes(':') || slug.startsWith('#')) return ''
  if (slug.startsWith('/')) return safeLink(slug, '')
  if (slug.includes('/')) return safeLink('/' + slug, '')
  const prefix = Object.prototype.hasOwnProperty.call(categoryPrefixes, category) ? categoryPrefixes[category] : ''
  return prefix ? '/' + prefix + '/' + encodeURIComponent(slug) : ''
}

function isDemoPost (post, href) {
  const slug = String(post.slug || href).split(/[?#]/)[0].split('/').filter(Boolean).pop() || ''
  const title = post.title.trim()
  return (slug === 'guide' && title === '模板说明') ||
    (/^example-(?:[1-9]|10)$/.test(slug) && /^(示例文章|加锁文章|EMPTY-ARTICLE|绑定成功测试|空白文章)/.test(title))
}

function articleRows (input) {
  if (!input || typeof input !== 'object') return []
  if (Array.isArray(input)) return input.flatMap(articleRows)
  if (Array.isArray(input.posts)) return input.posts.flatMap(articleRows)
  if (Array.isArray(input.articles)) return input.articles.flatMap(articleRows)
  if (Array.isArray(input.items)) return input.items.flatMap(articleRows)
  if (typeof input.title === 'string') return [input]
  return Object.values(input).filter(Array.isArray).flatMap(articleRows)
}

function articles (...sources) {
  const seen = new Set()
  return sources.flatMap(articleRows).flatMap(post => {
    if (!post.title.trim() || (post.type && post.type !== 'Post')) return []
    if (post.status && post.status !== 'Published') return []
    if (post.password || post.lock || post.hidden) return []
    const category = plain(post.category?.name || post.category)
    const href = articleLink(post, category)
    if (!href || href === '/' || href.startsWith('#') || seen.has(href) || isDemoPost(post, href)) return []
    seen.add(href)
    const tags = Array.isArray(post.tagItems) && post.tagItems.length ? post.tagItems : post.tags
    return [{ title: post.title, href, category,
      tags: Array.isArray(tags) ? tags.map(t => plain(t?.name || t)).filter(Boolean) : [] }]
  })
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
  return (
    <div id='container-inner' className='mx-auto max-w-screen-lg px-5 py-10 md:p-12'>
      <div id='article-wrapper'>
        {lock ? <ArticleLock {...props} /> : <NotionPage {...props} />}
      </div>
    </div>
  )
}

// 站内筛选仅覆盖路由实际传入的文章，避免误称全站搜索。
function Collection ({ posts, archivePosts, mode, title, keyword }) {
  const router = useRouter()
  const initial = mode === 'search' ? plain(keyword || router.query?.keyword || router.query?.q) : ''
  const [term, setTerm] = useState(initial)
  const [group, setGroup] = useState('')
  useEffect(() => { setTerm(initial); setGroup('') }, [initial, router.asPath, mode])
  const list = mode === 'archive' ? articles(archivePosts, posts) : articles(posts)
  const labels = p => mode === 'tag' ? p.tags : mode === 'category' ? [p.category] : []
  const options = [...new Set(list.flatMap(labels).filter(Boolean))]
  const query = term.trim().toLowerCase()
  const matches = list.filter(p =>
    (!group || labels(p).includes(group)) &&
    [p.title, p.category, ...p.tags].join(' ').toLowerCase().includes(query))
  return (
    <main className='tb-main tb-wrap tb-section tb-empty'>
      <p className='tb-kicker'>Tedious Bee · TOK12</p>
      <h1>{title}</h1>
      {list.length > 0 && (
        <>
          <label className='tb-search'>在本页按标题、分类或标签查找
            <input type='search' value={term} onChange={e => setTerm(e.target.value)} />
          </label>
          {options.length > 0 && <div className='tb-filters'>
            {['', ...options].map(s => (
              <button key={s} type='button' aria-pressed={group === s} onClick={() => setGroup(s)}>
                {s || '全部'}
              </button>
            ))}
          </div>}
          {matches.length ? <PostLinks list={matches} /> : <p role='status'>本页没有匹配的文章。</p>}
        </>
      )}
      {!list.length && <p>这里暂时没有可显示的文章。欢迎先了解教育规划。</p>}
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
