/* eslint-disable react/no-unknown-property */
// TOK12 各页面共用的样式。颜色、间距和圆角的取值在 style.js 顶部的变量里统一调整。
//
// 用法：页面根节点写 <main className='tok-page tok-xxx'>，共用部分用下面的 tp- 类名，
// 页面特有的样式写在各自组件里，选择器以 main.tok-xxx 开头，优先级自然高于这里。
//
//   tp-hero / tp-copy / tp-kicker      首屏、首屏文字、小标题
//   tp-actions / tp-meet               按钮组、主按钮
//   tp-width / tp-pad / tp-center      版心宽度、上下留白、居中
//   tp-panel / tp-tint                 米色底、浅绿底
//   tp-rule                            带短横线的居中标题
//   tp-split / tp-reverse / tp-scene   图文两栏、图片在右、插画
//   tp-fold / tp-mark                  折叠列表、展开符号
//   tp-rates / tp-price / tp-detail    价目表、价格、展开说明
//   tp-pick / tp-options / tp-pills / tp-results   单选切换
//   tp-steps / tp-report / tp-end      编号步骤、说明卡片、结尾邀请
//
// 首屏图片的取景位置由各页的 --hero-pos（电脑）和 --hero-pos-s（手机）决定。
const Tok12PageStyle = () => (
  <style jsx global>{`
    /* 基础排版 */
    .tok-page {
      background:var(--tb-paper); color:var(--tb-text);
      font:400 clamp(1rem,1.22vw,1.125rem)/1.88 var(--tb-sans);
      overflow-wrap:break-word;
    }
    .tok-page * { box-sizing:border-box; }
    .tok-page img { display:block; width:100%; height:auto; }
    .tok-page :is(h1,h2,h3,p,ul,ol,dl,dd,blockquote) { margin:0; padding:0; }
    .tok-page :is(h1,h2,h3) { font-family:var(--tb-serif); font-weight:700; color:var(--tb-ink); line-height:1.45; letter-spacing:.02em; text-wrap:balance; }
    .tok-page h2 { font-size:var(--tb-h2); }
    .tok-page h3 { font-size:var(--tb-h3); }
    .tok-page p + p { margin-top:.85em; }
    .tok-page h2 + p { margin-top:1em; }
    .tok-page h3 + p { margin-top:.6em; }
    .tok-page blockquote { margin-top:1.25em; padding-left:1em; border-left:2px solid var(--tb-rule); color:var(--tb-ink); font:600 1.07em/1.85 var(--tb-serif); text-wrap:pretty; }
    .tok-page [id] { scroll-margin-top:32px; }
    .tok-page :is(a,summary):focus-visible { outline:3px solid var(--tb-gold); outline-offset:3px; }

    /* 版心与底色 */
    .tok-page .tp-width { width:var(--tb-wrap); margin-inline:auto; }
    .tok-page .tp-pad { padding-block:var(--tb-space); }
    .tok-page .tp-center { text-align:center; }
    .tok-page .tp-panel { background:var(--tb-cream); }
    .tok-page .tp-tint { background:var(--tb-sage); }
    .tok-page .tp-intro { max-width:43em; text-wrap:pretty; }
    .tok-page .tp-sub, .tok-page .tp-note { max-width:42em; margin-inline:auto; text-wrap:pretty; }
    .tok-page .tp-note { font-size:1rem; margin-top:1.7em; }
    .tok-page .tp-rule { text-align:center; }
    .tok-page .tp-rule::after { content:""; display:block; width:48px; height:2px; background:var(--tb-rule); margin:18px auto 22px; }

    /* 首屏。插画始终是浅色，所以这里的文字颜色不随深色模式变化 */
    .tok-page .tp-hero { position:relative; isolation:isolate; min-height:clamp(420px,38vw,660px); display:flex; align-items:center; background:#f8eddb; color:#173c2b; }
    .tok-page .tp-hero > img { position:absolute; inset:0; height:100%; object-fit:cover; object-position:var(--hero-pos,60% 45%); z-index:-2; }
    .tok-page .tp-hero::before {
      content:""; position:absolute; inset:0; z-index:-1;
      background:linear-gradient(90deg,rgba(255,249,235,.96),rgba(255,249,235,.86) 22%,rgba(255,249,235,.55) 37%,rgba(255,249,235,0) 54%);
    }
    .tok-page .tp-copy { width:var(--tb-wrap); margin-inline:auto; padding-block:48px; }
    .tok-page .tp-kicker { display:flex; align-items:center; gap:16px; margin-bottom:14px; color:var(--tb-gold); font:600 clamp(.875rem,1.05vw,1rem)/1.5 var(--tb-serif); letter-spacing:.14em; text-transform:uppercase; }
    .tok-page .tp-kicker::after { content:""; width:3.5em; height:1px; background:currentColor; opacity:.6; }
    .tok-page .tp-center .tp-kicker { justify-content:center; }
    .tok-page .tp-center .tp-kicker::before { content:""; width:3.5em; height:1px; background:currentColor; opacity:.6; }
    .tok-page .tp-hero .tp-kicker { color:#86501c; }
    .tok-page h1 { color:#173c2b; font-size:var(--tb-h1); line-height:1.25; letter-spacing:.03em; margin-bottom:clamp(16px,1.6vw,26px); }
    .tok-page .tp-copy p { font:500 var(--tb-lede)/1.75 var(--tb-serif); letter-spacing:.03em; }
    .tok-page .tp-copy p span { display:block; }

    /* 按钮与文字链接 */
    .tok-page .tp-actions { display:flex; align-items:center; flex-wrap:wrap; gap:12px 28px; margin-top:clamp(22px,2.3vw,34px); }
    .tok-page .tp-actions a { display:inline-flex; align-items:center; justify-content:center; min-height:48px; color:inherit; font-size:1rem; font-weight:500; line-height:1.5; text-decoration:underline; text-decoration-color:var(--tb-rule); text-underline-offset:6px; }
    .tok-page .tp-actions a:hover { text-decoration-color:currentColor; }
    .tok-page .tp-actions .tp-meet { color:#fff; background:var(--tb-primary,#164b33); padding:10px 26px; border-radius:var(--tb-radius); text-decoration:none; transition:filter .18s; }
    .tok-page .tp-actions .tp-meet:hover { filter:brightness(1.14); }

    /* 页内导航 */
    .tok-page .tp-jumps { display:flex; align-items:center; justify-content:center; gap:5vw; padding:13px 4%; border-bottom:1px solid var(--tb-line); }
    .tok-page .tp-jumps a { padding:7px 0; color:var(--tb-ink); font-size:1rem; font-weight:500; text-decoration:none; }
    .tok-page .tp-jumps a:hover { color:var(--tb-gold); text-decoration:underline; text-underline-offset:6px; }

    /* 图文两栏 */
    .tok-page .tp-split { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:var(--tb-gap); align-items:center; }
    .tok-page .tp-top { align-items:start; }
    .tok-page .tp-reverse > img { order:2; }
    .tok-page .tp-scene { border-radius:var(--tb-radius-lg); aspect-ratio:1.45; object-fit:cover; }

    /* 折叠列表 */
    .tok-page .tp-fold { border-top:1px solid var(--tb-line); }
    .tok-page p + .tp-fold { margin-top:1.35em; }
    .tok-page details { border-bottom:1px solid var(--tb-line); }
    .tok-page summary { display:flex; align-items:center; justify-content:space-between; gap:1em; padding:14px 0; color:var(--tb-ink); font-weight:600; list-style:none; cursor:pointer; }
    .tok-page summary::-webkit-details-marker { display:none; }
    .tok-page summary:hover, .tok-page details[open] > summary { color:var(--tb-gold); }
    .tok-page .tp-mark { flex:none; width:22px; text-align:center; color:var(--tb-gold); font:400 1.5rem/1 Georgia,serif; }
    .tok-page .tp-mark::after { content:"+"; }
    .tok-page details[open] > summary .tp-mark::after { content:"−"; }
    .tok-page details > p { padding-bottom:1.2em; font-size:1rem; }

    /* 价目表 */
    .tok-page .tp-caption { margin:12px 0 30px; font-size:1rem; }
    .tok-page .tp-rates { border-top:1px solid var(--tb-rule); }
    .tok-page .tp-rates summary { display:grid; grid-template-columns:1fr auto 28px; gap:28px; padding:24px 0; }
    .tok-page .tp-rates b { display:block; font:700 var(--tb-h3)/1.45 var(--tb-serif); }
    .tok-page .tp-price { text-align:right; white-space:nowrap; }
    .tok-page .tp-price b { font-variant-numeric:tabular-nums; color:var(--tb-gold); }
    .tok-page .tp-rates span span { display:block; margin-top:5px; color:var(--tb-text); font-size:1rem; font-weight:400; }
    .tok-page .tp-detail { position:relative; max-width:48em; padding:0 3% 26px 1.3em; font-size:1rem; }
    .tok-page .tp-detail::before { content:""; position:absolute; top:4px; bottom:28px; left:0; width:2px; background:var(--tb-rule); }
    .tok-page .tp-detail a { display:inline-block; margin-top:10px; }

    /* 单选切换 */
    .tok-page .tp-pick { min-width:0; margin:2.25em 0 0; padding:0; border:0; }
    .tok-page .tp-pick legend { margin:0 auto 18px; padding:0; color:var(--tb-ink); font-size:1.07em; font-weight:600; }
    .tok-page .tp-options { display:grid; grid-template-columns:repeat(var(--cols,3),minmax(0,1fr)); gap:10px; }
    .tok-page .tp-options label { position:relative; display:block; cursor:pointer; }
    .tok-page .tp-options input { position:absolute; top:50%; left:4px; width:1px; height:1px; overflow:hidden; opacity:0; }
    .tok-page .tp-options input:focus-visible + span { outline:3px solid var(--tb-rule); outline-offset:3px; }
    .tok-page .tp-options label > span { display:block; text-align:center; }
    .tok-page .tp-pills label > span { padding:9px 4px; border:1px solid var(--tb-rule); border-radius:var(--tb-radius); color:var(--tb-ink); font-size:1rem; font-weight:500; line-height:1.6; }
    .tok-page .tp-pills label:hover > span { border-color:var(--tb-ink); }
    .tok-page .tp-pills input:checked + span { color:#fff; background:var(--tb-primary,#164b33); border-color:var(--tb-primary,#164b33); }
    .tok-page .tp-results { margin:24px auto 0; padding:clamp(24px,3.5vw,48px) 6%; border-radius:var(--tb-radius-lg); background:var(--tb-cream); text-align:left; }
    .tok-page .tp-results h3 { margin-bottom:.7em; }
    .tok-page .tp-panel .tp-results { background:var(--tb-paper); }
    @supports selector(:has(*)) {
      .tok-page .tp-results > div { display:none; }
      .tok-page .tp-pick:has(input[value="0"]:checked) .tp-results > div:nth-child(1),
      .tok-page .tp-pick:has(input[value="1"]:checked) .tp-results > div:nth-child(2),
      .tok-page .tp-pick:has(input[value="2"]:checked) .tp-results > div:nth-child(3),
      .tok-page .tp-pick:has(input[value="3"]:checked) .tp-results > div:nth-child(4),
      .tok-page .tp-pick:has(input[value="4"]:checked) .tp-results > div:nth-child(5),
      .tok-page .tp-pick:has(input[value="5"]:checked) .tp-results > div:nth-child(6) { display:block; }
    }
    @supports not selector(:has(*)) {
      .tok-page .tp-options { display:none; }
      .tok-page .tp-results > div + div { margin-top:35px; }
    }
    .tok-page .tp-project { max-width:900px; margin-inline:auto; text-align:center; }
    .tok-page .tp-project .tp-options { max-width:calc(var(--cols,3) * 165px); margin-inline:auto; }
    .tok-page .tp-project h3 { text-align:center; margin-bottom:1em; }
    .tok-page dl > div { display:grid; grid-template-columns:7em 1fr; padding:1em 0; border-top:1px solid var(--tb-line); }
    .tok-page dl > div:last-child { padding-bottom:0; }
    .tok-page dt { color:var(--tb-gold); font-weight:600; }

    /* 编号步骤与说明卡片 */
    .tok-page .tp-steps { counter-reset:step; list-style:none; margin-top:2em; }
    .tok-page .tp-steps li { position:relative; padding:0 0 1.5em 3.25em; }
    .tok-page .tp-steps li:last-child { padding-bottom:0; }
    .tok-page .tp-steps li::before { counter-increment:step; content:counter(step,decimal-leading-zero); position:absolute; top:0; left:0; width:2.5rem; border-radius:50%; background:var(--tb-cream); color:var(--tb-gold); font:600 1rem/2.5rem Georgia,serif; text-align:center; }
    .tok-page .tp-steps li:not(:last-child)::after { content:""; position:absolute; top:2.5rem; bottom:0; left:1.25rem; width:1px; background:var(--tb-line); }
    .tok-page .tp-panel .tp-steps li::before { background:var(--tb-paper); }
    .tok-page .tp-steps h3 { font-size:1.15em; line-height:2.15; }
    .tok-page .tp-steps p { margin-top:0; font-size:1rem; }
    .tok-page .tp-report { padding:clamp(24px,3.25vw,50px); border-radius:var(--tb-radius-lg); background:var(--tb-sage); }

    /* 结尾邀请 */
    .tok-page .tp-end { padding:clamp(48px,5vw,80px) 6%; background:var(--tb-sage); text-align:center; }
    .tok-page .tp-end > svg { display:block; width:36px; height:auto; margin:0 auto 14px; color:var(--tb-gold); }
    .tok-page .tp-end h2 span { display:inline-block; }
    .tok-page .tp-end .tp-actions { justify-content:center; }

    /* 平板 */
    @media (max-width:920px) {
      .tok-page .tp-width { max-width:720px; }
      .tok-page .tp-copy { width:var(--tb-wrap); }
      .tok-page .tp-hero::before { background:linear-gradient(90deg,rgba(255,249,235,.96),rgba(255,249,235,.78) 36%,rgba(255,249,235,0) 62%); }
      .tok-page .tp-split { grid-template-columns:1fr; gap:28px; }
      .tok-page .tp-reverse > img { order:0; }
      .tok-page .tp-scene { aspect-ratio:1.6; }
    }

    /* 手机 */
    @media (max-width:760px) {
      .tok-page .tp-hero { display:block; min-height:0; }
      .tok-page .tp-hero > img { position:static; height:clamp(200px,57vw,370px); object-position:var(--hero-pos-s,85% center); }
      .tok-page .tp-hero::before { display:none; }
      .tok-page .tp-copy { position:relative; width:auto; padding:20px 12px 32px; background:linear-gradient(#fcf4e3,#fff9ef); text-align:center; }
      .tok-page .tp-copy::before { content:""; position:absolute; right:0; bottom:100%; left:0; height:32px; background:linear-gradient(rgba(252,244,227,0),#fcf4e3); }
      .tok-page .tp-kicker { gap:10px; margin-bottom:10px; font-size:.8125rem; letter-spacing:.11em; }
      .tok-page .tp-kicker::before, .tok-page .tp-kicker::after,
      .tok-page .tp-center .tp-kicker::before { width:min(7%,2.7em); }
      .tok-page .tp-copy .tp-kicker { justify-content:center; }
      .tok-page .tp-copy .tp-kicker::before { content:""; height:1px; background:currentColor; opacity:.6; }
      .tok-page h1 { margin-bottom:12px; }
      .tok-page .tp-copy p { letter-spacing:0; }
      .tok-page .tp-actions { gap:8px 22px; margin-top:20px; }
      .tok-page .tp-copy .tp-actions { justify-content:center; }
      .tok-page .tp-actions .tp-meet { padding-inline:22px; }
      .tok-page .tp-intro > p, .tok-page .tp-sub { text-align:left; }
      .tok-page .tp-jumps { flex-wrap:wrap; justify-content:space-evenly; gap:0 clamp(6px,2.5vw,14px); padding:5px 2%; }
      .tok-page .tp-jumps a { padding-block:10px; font-size:clamp(.8125rem,3.5vw,.9375rem); }
      .tok-page .tp-scene { aspect-ratio:1.5; }
      .tok-page .tp-caption { margin:14px 0 20px; }
      .tok-page .tp-rates summary { grid-template-columns:1fr auto; gap:9px; padding:20px 0; }
      .tok-page .tp-rates .tp-mark { grid-column:2; grid-row:1; align-self:start; }
      .tok-page .tp-price { grid-column:1/-1; display:flex; align-items:baseline; flex-wrap:wrap; gap:4px 15px; text-align:left; }
      .tok-page .tp-rates .tp-price span { margin:0; font-size:.9375rem; }
      .tok-page .tp-pills { gap:7px; }
      .tok-page .tp-pills label > span { padding-block:10px; font-size:.9375rem; }
      .tok-page dl > div { display:block; padding:.85em 0; }
      .tok-page dt { margin-bottom:.2em; }
    }
  `}</style>
)

export { Tok12PageStyle }
