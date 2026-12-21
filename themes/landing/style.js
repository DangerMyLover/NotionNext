/* eslint-disable react/no-unknown-property */
import CONFIG from './config'
import { themeConsoleStyle } from '@/lib/themeConsoleStyle'

// 保留 Landing 原有的主题调色入口，供 NotionNext 调用。
const Style = () => (
  <style jsx global>{`
    ${themeConsoleStyle('landing', CONFIG)}
  `}</style>
)

// 由同版 index.js 的 LayoutBase 引入一次，避免在布局和主题入口重复注入。
// 根节点的 --tb-primary 由 siteConfig 读取。其他配色和响应式布局在这里调整。
const Tok12Style = () => (
  <style jsx global>{`

    /* 主题根节点与配色 */
    #theme-landing.tb-site {
      --tb-ink: #173c2b;
      --tb-text: #364b41;
      --tb-gold: #944918;
      --tb-line: #e3decc;
      --tb-paper: #fffdf8;
      --tb-cream: #faf4e8;
      --tb-serif: Georgia,"Songti SC","Noto Serif CJK SC",SimSun,serif;
      display: flex;
      flex-direction: column;
      min-height: 100vh;
      background: var(--tb-paper);
      color: var(--tb-ink);
    }
    .tb-site #content-wrapper {
      flex: 1;
      min-width: 0;
    }
    .tb-site .tb-wrap {
      width: min(89%,1160px);
      margin-inline: auto;
    }
    .tb-site .tb-header,
    .tb-site .tb-main,
    .tb-site .tb-footer {
      font: 16px/1.8 "PingFang SC","Microsoft YaHei",system-ui,sans-serif;
    }

    /* 站点导航 */
    .tb-site .tb-header {
      background: var(--tb-paper);
      border-bottom: 1px solid var(--tb-line);
    }
    .tb-site .tb-bar,
    .tb-site .tb-brand,
    .tb-site .tb-actions,
    .tb-site .tb-footer .tb-wrap,
    .tb-site .tb-bar nav,
    .tb-site .tb-filters {
      display: flex;
      align-items: center;
    }
    .tb-site .tb-bar {
      justify-content: space-between;
      gap: 20px;
      padding-block: 18px;
    }
    .tb-site .tb-brand {
      gap: 10px;
      font: 700 25px/1.15 var(--tb-serif);
      white-space: nowrap;
    }
    .tb-site .tb-brand img {
      border-radius: 50%;
      width: 44px;
      height: 44px;
      background-color: #ffffff;
      object-fit: contain;
      padding: 3px;
      box-sizing: border-box;
    }
    .tb-site .tb-brand small {
      display: block;
      font: 500 11px/1.6 Georgia,serif;
      letter-spacing: .14em;
      margin-top: 2px;
    }
    .tb-site .tb-bar nav {
      gap: clamp(15px,2.1vw,34px);
    }
    .tb-site .tb-bar nav a,
    .tb-site .tb-menu {
      font-size: 15px;
      font-weight: 500;
      padding: 8px 0;
    }
    .tb-site .tb-menu {
      display: none;
      background: none;
      border: 0;
    }
    .tb-site .tb-bar a,
    .tb-site .tb-footer a,
    .tb-site .tb-main a {
      color: inherit;
      text-decoration: none;
    }
    .tb-site .tb-bar nav a:hover,
    .tb-site .tb-main .tb-link:hover,
    .tb-site .tb-posts a:hover {
      color: var(--tb-gold);
    }
    .tb-site .tb-header a:focus-visible,
    .tb-site .tb-main a:focus-visible,
    .tb-site .tb-footer a:focus-visible,
    .tb-site .tb-header button:focus-visible,
    .tb-site .tb-main button:focus-visible,
    .tb-site .tb-main summary:focus-visible,
    .tb-site .tb-search input:focus-visible {
      outline: 3px solid #be7927;
      outline-offset: 4px;
    }

    /* 按钮与文字链接 */
    .tb-site .tb-actions,
    .tb-site .tb-filters {
      flex-wrap: wrap;
      gap: 16px 24px;
      margin-top: 26px;
    }
    .tb-site .tb-main .tb-link {
      display: inline-block;
      text-decoration: underline;
      text-decoration-color: #bd8e38;
      text-underline-offset: 6px;
      font-weight: 500;
      padding: 8px 0;
    }
    .tb-site .tb-main .tb-btn,
    .tb-site .tb-header .tb-btn {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      color: #fff;
      background: var(--tb-primary, #164b33);
      padding: 12px 23px;
      border-radius: 40px;
      font-weight: 500;
      line-height: 1.5;
    }
    .tb-site .tb-header .tb-btn {
      padding: 10px 20px;
      font-size: 15px;
      border-radius: 10px;
      white-space: nowrap;
    }
    .tb-site .tb-btn:hover {
      filter: brightness(1.13);
    }
    .tb-site .tb-header a,
    .tb-site .tb-main a,
    .tb-site .tb-footer a {
      transition: color .18s,filter .18s;
    }
    .tb-site .tb-header,
    .tb-site .tb-footer,
    .tb-site .tb-main {
      overflow-wrap: anywhere;
    }
    .tb-site .tb-scene {
      display: block;
      pointer-events: none;
    }
    .tb-site .tb-steps summary {
      gap: 14px;
    }
    .tb-site .tb-steps summary:hover {
      color: var(--tb-gold);
    }

    /* 首页标题与正文 */
    .tb-site .tb-main h1,
    .tb-site .tb-main h2,
    .tb-site .tb-main h3 {
      font-family: var(--tb-serif);
      color: var(--tb-ink);
      font-weight: 700;
      line-height: 1.38;
      margin: 0 0 17px;
      letter-spacing: .01em;
      text-wrap: pretty;
    }
    .tb-site .tb-main h1 {
      font-size: clamp(32px,4vw,56px);
    }
    .tb-site .tb-main h2 {
      font-size: clamp(25px,2.5vw,37px);
    }
    .tb-site .tb-main h3 {
      font-size: clamp(19px,1.65vw,24px);
    }
    .tb-site .tb-main p {
      font-size: clamp(16px,1.23vw,18px);
      color: var(--tb-text);
      line-height: 1.9;
      margin: 0 0 13px;
    }
    .tb-site .tb-main .tb-kicker {
      font: 600 15px/1.6 var(--tb-serif);
      letter-spacing: .14em;
      color: var(--tb-gold);
    }

    /* 多伦多湖畔首屏 */
    .tb-site .tb-hero {
      isolation: isolate;
      position: relative;
      background: var(--tb-cream);
      overflow: hidden;
      display: flex;
      align-items: center;
      min-height: clamp(480px,41vw,670px);
    }
    .tb-site .tb-intro {
      max-width: 590px;
      width: 46%;
      padding: clamp(55px,5.5vw,96px) 0;
    }
    .tb-site .tb-intro h1 {
      font-size: clamp(40px,4.65vw,71px);
      line-height: 1.26;
      letter-spacing: .025em;
      margin: 19px 0 24px;
    }
    .tb-site .tb-intro p {
      max-width: 24em;
    }
    .tb-site .tb-scene {
      position: absolute;
      z-index: -1;
      inset: 0 0 0 auto;
      height: 100%;
      width: 55%;
      object-fit: cover;
      object-position: 58% center;
      mask-image: linear-gradient(to right,transparent,#000 23%);
      -webkit-mask-image: linear-gradient(to right,transparent,#000 23%);
    }

    /* 规划案例与个人介绍 */
    .tb-site .tb-section {
      padding-block: clamp(44px,5.2vw,84px);
      scroll-margin-top: 18px;
    }
    .tb-site .tb-tint {
      background: var(--tb-cream);
    }
    .tb-site .tb-case,
    .tb-site .tb-about {
      display: grid;
      grid-template-columns: minmax(0,.95fr) minmax(0,1.1fr);
      gap: 7%;
      align-items: start;
    }
    .tb-site .tb-case h2 {
      max-width: 12em;
    }
    .tb-site .tb-copy {
      white-space: pre-line;
    }
    .tb-site .tb-steps details {
      border-bottom: 1px solid var(--tb-line);
      margin: 0;
    }
    .tb-site .tb-steps summary {
      display: flex;
      align-items: center;
      justify-content: space-between;
      cursor: pointer;
      padding: 13px 0;
      font: 600 19px/1.55 var(--tb-serif);
      list-style: none;
    }
    .tb-site .tb-steps summary::-webkit-details-marker {
      display: none;
    }
    .tb-site .tb-steps summary:after {
      content: '+';
      color: var(--tb-gold);
      font: 22px Georgia,serif;
    }
    .tb-site .tb-steps details[open] summary:after {
      content: '−';
    }
    .tb-site .tb-sign {
      font: italic 27px/1.5 Georgia,serif;
      color: var(--tb-gold);
    }

    /* 服务与收费方式 */
    .tb-site .tb-grid {
      display: grid;
      grid-template-columns: repeat(3,minmax(0,1fr));
      margin-top: 36px;
    }
    .tb-site .tb-col {
      display: flex;
      flex-direction: column;
      align-items: flex-start;
      padding: 0 clamp(18px,3vw,48px);
    }
    .tb-site .tb-col+.tb-col {
      border-left: 1px solid var(--tb-line);
    }
    .tb-site .tb-col:first-child {
      padding-left: 0;
    }
    .tb-site .tb-col:last-child {
      padding-right: 0;
    }
    .tb-site .tb-col .tb-link {
      margin-top: auto;
    }
    .tb-site .tb-price {
      font: 600 18px/1.45 var(--tb-serif);
      color: var(--tb-gold);
    }
    .tb-site .tb-prices ul {
      margin: 16px 0 22px;
      padding-left: 1.25em;
      list-style: disc;
      color: var(--tb-text);
    }
    .tb-site .tb-prices li {
      padding-block: 3px;
    }
    .tb-site .tb-prices li::marker {
      color: var(--tb-gold);
    }

    .tb-site .tb-dialog {
      width: min(94vw,1100px);
      max-height: 88vh;
      margin: auto;
      padding: 0;
      border: 0;
      border-radius: 18px;
      color: var(--tb-ink);
      background: var(--tb-cream);
      overflow-y: auto;
      overscroll-behavior: contain;
    }
    .tb-site .tb-dialog::backdrop {
      background: rgba(13,34,23,.52);
    }
    .tb-site .tb-dialog form {
      position: sticky;
      top: 0;
      padding: 10px 5%;
      text-align: right;
      background: var(--tb-cream);
    }
    .tb-site .tb-dialog .tb-section {
      padding-block: 0 38px;
    }
    .tb-site .tb-dialog form button,
    .tb-site .tb-fee-button,
    .tb-site .tb-follow summary {
      font: inherit;
      color: inherit;
      border: 0;
      cursor: pointer;
      background: transparent;
      padding: 8px 0;
    }
    .tb-site .tb-header .tb-header-btn {
      border: 0;
      cursor: pointer;
    }
    .tb-site .tb-fee-button:hover,
    .tb-site .tb-follow summary,
    .tb-site .tb-dialog form button {
      text-decoration: underline;
      text-underline-offset: 5px;
    }
    .tb-site .tb-follow {
      margin-top: auto;
    }
    .tb-site .tb-follow summary {
      font-weight: 500;
      text-decoration-color: #bd8e38;
    }
    .tb-site .tb-follow p {
      margin-top: 10px;
    }

    /* 署名寄语与页脚 */
    .tb-site .tb-note {
      max-width: 800px;
      text-align: center;
    }
    .tb-site .tb-note blockquote {
      margin: 20px auto;
      font: 400 20px/1.9 var(--tb-serif);
      max-width: 34em;
    }
    .tb-site .tb-footer {
      background: #143c2d;
      color: #fff9ec;
    }
    .tb-site .tb-footer .tb-wrap {
      padding: 32px 0;
      gap: 14px 25px;
      flex-wrap: wrap;
      font-size: 14px;
    }
    .tb-site .tb-footer span {
      margin-right: auto;
      font: 600 20px Georgia,serif;
    }
    .tb-site .tb-footer a:hover {
      text-decoration: underline;
    }

    /* 文章列表、搜索与空状态 */
    .tb-site .tb-empty {
      max-width: 840px;
      min-height: 45vh;
    }
    .tb-site .tb-notes {
      border-top: 1px solid var(--tb-line);
    }
    .tb-site .tb-posts {
      list-style: none;
      margin: 16px 0;
      padding: 0;
    }
    .tb-site .tb-posts a {
      display: flex;
      justify-content: space-between;
      align-items: baseline;
      gap: 10px 24px;
      padding: 18px 0;
      border-bottom: 1px solid var(--tb-line);
      font: 600 20px/1.6 var(--tb-serif);
      overflow-wrap: anywhere;
    }
    .tb-site .tb-posts small {
      font: 14px/1.5 system-ui,sans-serif;
      color: var(--tb-gold);
    }
    .tb-site .tb-search {
      display: block;
      margin: 20px 0;
    }
    .tb-site .tb-search input {
      display: block;
      width: 100%;
      padding: 10px 14px;
      border: 1px solid #9aab9f;
      border-radius: 8px;
      margin-top: 7px;
      background: var(--tb-paper);
      color: var(--tb-ink);
      font-size: 16px;
    }
    .tb-site .tb-filters {
      gap: 10px;
    }
    .tb-site .tb-filters button {
      padding: 7px 15px;
      border: 1px solid var(--tb-line);
      border-radius: 22px;
      color: inherit;
    }
    .tb-site .tb-filters button[aria-pressed=true] {
      background: var(--tb-primary, #164b33);
      color: #fff;
    }

    /* 深色模式 */
    .dark #theme-landing.tb-site {
      --tb-ink: #f7f1df;
      --tb-text: #d9e6dc;
      --tb-gold: #f2c177;
      --tb-paper: #14231d;
      --tb-cream: #1b3027;
      --tb-line: #41554a;
    }

    /* Notion Menu 和 SubMenu */
    .tb-site .tb-header { position: relative; z-index: 3; }
    .tb-site .tb-bar nav { flex-wrap: wrap; row-gap: 4px; }
    .tb-site .tb-col[id] { scroll-margin-top: 24px; }
    .tb-site .tb-group { position: relative; }
    .tb-site .tb-group button {
      font: inherit;
      font-size: 15px;
      font-weight: 500;
      padding: 8px 0;
      border: 0;
      background: transparent;
      color: inherit;
      cursor: pointer;
    }
    .tb-site .tb-group button[aria-expanded=true] { color: var(--tb-gold); }
    .tb-site .tb-submenu {
      position: absolute;
      right: 0;
      top: 100%;
      display: grid;
      min-width: 12rem;
      max-width: 18rem;
      padding: 10px 18px;
      border: 1px solid var(--tb-line);
      border-radius: 10px;
      background: var(--tb-paper);
      box-shadow: 0 8px 28px #11271614;
    }
    @media (max-width: 960px) {
      .tb-site .tb-bar nav[data-open=true] { align-items: flex-start; }
      .tb-site .tb-group button { min-height: 44px; }
      .tb-site .tb-submenu { position: static; box-shadow: none; min-width: 0; padding: 4px 12px; }
    }

    /* 平板和手机 */
    @media (max-width: 960px) {
      .tb-site .tb-bar {
        flex-wrap: wrap;
        gap: 0 18px;
        padding-block: 13px;
      }
      .tb-site .tb-menu {
        display: block;
        margin-left: auto;
        min-height: 44px;
        cursor: pointer;
        color: inherit;
      }
      .tb-site .tb-bar nav {
        display: none;
        order: 4;
        width: 100%;
        flex-wrap: wrap;
        gap: 4px 20px;
        padding-top: 12px;
      }
      .tb-site .tb-bar nav a {
        min-height: 44px;
      }
      .tb-site .tb-bar nav[data-open=true] {
        display: flex;
      }
      .tb-site .tb-intro {
        width: 51%;
      }
      .tb-site .tb-scene {
        width: 50%;
      }
    }
    @media (max-width: 760px) {
      .tb-site .tb-hero {
        display: block;
        min-height: 0;
      }
      .tb-site .tb-intro {
        width: auto;
        max-width: none;
        padding: 36px 0 14px;
      }
      .tb-site .tb-intro h1 {
        font-size: clamp(32px,9vw,47px);
        margin: 12px 0 16px;
      }
      .tb-site .tb-intro p {
        max-width: none;
      }
      .tb-site .tb-scene {
        position: relative;
        display: block;
        width: 100%;
        height: auto;
        aspect-ratio: 16/9;
        mask-image: linear-gradient(to bottom,transparent,#000 15%);
        -webkit-mask-image: linear-gradient(to bottom,transparent,#000 15%);
      }
      .tb-site .tb-case,
      .tb-site .tb-about,
      .tb-site .tb-grid {
        grid-template-columns: 1fr;
        gap: 22px;
      }
      .tb-site .tb-col {
        padding: 0;
      }
      .tb-site .tb-col+.tb-col {
        border: 0;
        border-top: 1px solid var(--tb-line);
        padding-top: 24px;
      }
      .tb-site .tb-section {
        padding-block: 35px;
      }
      .tb-site .tb-case h2 {
        max-width: none;
      }
      .tb-site .tb-brand {
        font-size: 20px;
        gap: 7px;
      }
      .tb-site .tb-brand img {
        width: 34px;
        height: 34px;
      }
      .tb-site .tb-bar {
        gap: 0 12px;
      }
      .tb-site .tb-header .tb-btn {
        font-size: 14px;
        padding: 11px 13px;
      }
      .tb-site .tb-main .tb-link {
        min-height: 44px;
      }
      .tb-site .tb-actions {
        margin-top: 18px;
        gap: 10px 15px;
        font-size: 15px;
      }
      .tb-site .tb-main .tb-btn {
        padding: 11px 16px;
      }
      .tb-site .tb-footer span {
        width: 100%;
      }
    }
    @media (max-width: 385px) {
      .tb-site .tb-bar {
        gap: 0 8px;
      }
      .tb-site .tb-brand small {
        font-size: 11px;
        letter-spacing: .075em;
      }
      .tb-site .tb-brand {
        font-size: 18px;
      }
      .tb-site .tb-brand img {
        width: 30px;
        height: 30px;
      }
      .tb-site .tb-header .tb-btn {
        padding: 10px;
        font-size: 13px;
      }
      .tb-site .tb-main .tb-btn {
        padding: 10px 12px;
      }
      .tb-site .tb-actions {
        gap: 8px 12px;
        font-size: 14px;
      }
    }
    @media (max-width: 339px) {
      .tb-site .tb-brand img {
        display: none;
      }
      .tb-site .tb-brand small {
        font-size: 11px;
        letter-spacing: 0;
      }
      .tb-site .tb-bar {
        width: 92%;
      }
    }
    @media (prefers-reduced-motion: reduce) {
      .tb-site .tb-header a,
      .tb-site .tb-main a,
      .tb-site .tb-footer a {
        transition: none;
      }
    }
  `}</style>
)

export { Style, Tok12Style }
