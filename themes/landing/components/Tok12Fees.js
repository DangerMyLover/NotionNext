/* eslint-disable react/no-unknown-property */
import React from 'react'

// 价格单位为人民币元。统一使用整百或整千报价。
const prices = { consultation: 800, plan: 12000, one: 700, two: 1200, six: 3000 }
const money = n => '¥' + n.toLocaleString('zh-CN', { maximumFractionDigits: 0 })
const levels = [
  { count: 0, name: '暂不跟进', amount: 0, note: '家庭自行执行计划，日后有需要时再联系。' },
  {
    count: 1, name: '学期回顾', amount: prices.one,
    note: '在学期末或选课前，集中讨论一次。',
    detail: '适合规划执行比较顺利的家庭。可以在选课或其他重要决定前，一起回顾这段时间的变化，确定下一阶段的重点。'
  },
  {
    count: 2, name: '常规跟进', amount: prices.two,
    note: '期中、期末各一次，看看调整后有没有改善。',
    detail: '期中先讨论执行中的困难，必要时调整课程、活动或学习节奏。期末再一起看看哪些调整有效，哪些还需要改变。'
  },
  {
    count: 6, name: '密集跟进', amount: prices.six,
    note: '每月一次，适合选课、申请或转向的关键阶段。',
    detail: '例如，这个月一起比较两个专业，孩子接下来试读相关课程、了解工作日常，下个月再带着新发现回来讨论。日常执行由孩子和家庭负责。'
  }
]

const questions = [
  ['如果还不知道该选哪项服务呢？', '可以先约一次免费的 20 分钟初次交流。您说说最近需要做的决定，我们会说明自己能做哪些事、需要多少时间。具体的资料研究、选课比较和个别建议，会在确认付费服务之后开始。'],
  ['做完规划，必须订阅跟进吗？', '您可以只做一次整体规划，拿着书面方案和孩子一起执行。跟进按学期自愿订阅，限已由 TOK12 完成初始教育规划的家庭。若您手头有其他机构的计划，可以先通过单次咨询讨论具体问题。'],
  ['约定的跟进之外，临时有问题怎么办？', '您随时可以联系我们。如果需要在约定的跟进之外讨论新问题，按单次咨询另行收费。安排时间、补交上次约好的材料，可以直接联系。'],
  ['孩子换方向了，需要重新付规划费吗？', '在原方案内调整课程、任务和节奏，属于跟进内容。如果需要对全新的专业或职业方向重新做整套研究，我们会先说明新增工作和费用，由您决定是否继续。'],
  ['费用还可能包括哪些项目？', '付费测评、课程、活动、申请和公证等第三方费用没有计入表内。若有需要，我们会先说明用途和预估支出。另约的一对一谈话或软技能练习，也会在开始前单独确认内容和价格。'],
  ['如果要改期或中途停止，怎么处理？', '请尽早联系我们。确认服务前，我们会一起约定付款时间、改期方式，以及中途停止时如何处理已经完成和尚未开展的工作。']
]

function Budget () {
  return (
    <section className='tf-budget tf-pad' id='tf-budget'>
      <div className='tf-width tf-grid'>
        <div>
          <h2>算算一个学期的费用</h2>
          <p>以一个孩子、六个月为例。已有 TOK12 规划的家庭，只需计算接下来想安排的跟进。</p>
          <fieldset>
            <legend>这次需要整体规划吗？</legend>
            <div className='tf-options'>
              {['需要初始规划', '已有 TOK12 规划'].map((item, i) => (
                <label key={item}>
                  <input type='radio' name='tf-plan' value={i} defaultChecked={i === 0} aria-controls='tf-total' />
                  <span>{item}</span>
                </label>
              ))}
            </div>
          </fieldset>
          <fieldset>
            <legend>本学期想安排几次跟进？</legend>
            <div className='tf-options tf-four'>
              {levels.map(({ count, name }, i) => (
                <label key={name}>
                  <input type='radio' name='tf-freq' value={i} defaultChecked={i === 1} aria-controls='tf-total' />
                  <span>{count ? count + ' 次' : name}</span>
                </label>
              ))}
            </div>
          </fieldset>
        </div>
        <div className='tf-total' id='tf-total' aria-live='polite' aria-atomic='true'>
          <p>本学期预计费用 · 人民币</p>
          {[prices.plan, 0].map((base, p) => (
            <div className={'tf-type-' + p} key={p}>
              {levels.map(({ count, name, amount, note }, n) => (
                <div className={'tf-result tf-n-' + n} key={name}>
                  <strong>{money(base + amount)}</strong>
                  <p>{base ? '初始规划 ' + money(base) : '已有规划，无需再付规划费'}{count ? ' ＋ ' + count + ' 次跟进 ' + money(amount) : ' · 暂不跟进'}</p>
                  <p>{count ? name + ' · 每次 ' + money(amount / count) + '。' : ''}{note}</p>
                </div>
              ))}
            </div>
          ))}
          <small>未计单次咨询、留学监护、其他另约服务、第三方费用或适用税费。试算不会产生订单。</small>
        </div>
      </div>
    </section>
  )
}

export default function Tok12Fees ({ booking, counselling, planning, follow }) {
  const rows = [
    {
      title: '家庭教育咨询', amount: money(prices.consultation), unit: '每次 60 分钟',
      intro: '有一个眼前的问题，想和人商量一下。',
      body: '例如，孩子下学期选哪门课？两所学校该怎么比较？我们会围绕约好的问题讨论家庭的考虑、可选的做法和下一步，提供简短建议。需要系统研究多条路径时，可以另行商量。',
      href: counselling, link: '看看可以聊些什么'
    },
    {
      title: '整体教育规划', amount: money(prices.plan), unit: '一次性 · 标准方案',
      intro: '想把孩子的兴趣、选课、升学和未来工作放在一起考虑。',
      body: '先听孩子和家长各自的想法，结合问卷、成绩和作品，研究约定的方向。标准方案比较两个主要方向，包含职业研究、课程与活动建议、资源链接、近期时间表和备选路径。我们会和家庭讨论初稿，再交付书面规划。只规划一个阶段或需要扩大研究范围，可以先议定报价。',
      href: planning, link: '了解规划过程与书面方案'
    },
    ...levels.slice(1).map(({ name, count, amount, note, detail }) => ({
      title: name + ' · 每学期 ' + count + ' 次',
      amount: money(amount),
      unit: '学期总价 · 每次 ' + money(amount / count),
      intro: note,
      body: detail + ' 每次跟进约 50 分钟，费用包含会前查看资料和会后更新行动建议。',
      href: count === 6 ? '#tf-budget' : follow,
      link: count === 6 ? '比较三种跟进预算' : '看看我们怎样跟进'
    })),
    {
      title: '留学监护', amount: '单独报价', unit: '名额有限',
      intro: '先了解孩子在多伦多的学校、住处和需要的支持。',
      body: '在核实适用要求、照护能力和应急安排前，我们不会承诺接收。若双方确认适合，再按服务期限和实际责任说明费用。',
      href: '#tf-care', link: '了解留学监护的责任'
    }
  ]
  return (
    <main className='tok-fees' lang='zh-CN' aria-labelledby='tf-title'>
      <FeesStyle />
      <section className='tf-hero' id='tf-home'>
        <img src='/tok12/fees/cover.webp' width='1983' height='793' alt='多伦多湖畔的秋日窗前，翻开的笔记本上放着钢笔和一片红枫叶' />
        <div className='tf-copy'>
          <div className='tf-kicker' lang='en'>Fees &amp; Responsibilities</div>
          <h1 id='tf-title'>费用和责任</h1>
          <p>先聊聊您和孩子的需要，<br />再一起商量做哪些事、花多少钱。</p>
          <div className='tf-actions'>
            <a href='#tf-rates' className='tf-meet'>查看服务费用</a>
            <a href='#tf-budget'>试算学期预算</a>
          </div>
        </div>
      </section>
      <section className='tf-width tf-pad' id='tf-rates'>
        <div className='tf-heading'>
          <h2>服务与收费</h2>
          <a href={booking}>预约免费初次交流 · 20 分钟</a>
        </div>
        <p className='tf-caption'>以下费用均以人民币标示。点开各项可查看服务范围。开始前，我们会确认工作内容、适用税费和应付总额。</p>
        <div className='tf-list'>
          {rows.map(({ title, amount, unit, intro, body, href, link }) => (
            <details key={title}>
              <summary>
                <span className='tf-service'><b>{title}</b><span>{intro}</span></span>
                <span className='tf-price'><b>{amount}</b><span>{unit}</span></span>
                <i aria-hidden='true' />
              </summary>
              <div className='tf-description'>
                <p>{body}</p><a href={href}>{link}</a>
              </div>
            </details>
          ))}
        </div>
        <p className='tf-note'>每学期为六个月。三档跟进均仅向已由 TOK12 完成初始规划的家庭开放。您可随时联系，另约咨询按次收费。</p>
      </section>
      <Budget />
      <section className='tf-width tf-grid tf-pad tf-care' id='tf-care'>
        <img src='/tok12/fees/care.webp' width='1080' height='720' loading='lazy' alt='多伦多秋日的校园外，一位成年人和留学生边走边聊' />
        <div>
          <div className='tf-kicker'>留学监护 · 名额有限</div>
          <h2>当父母不在孩子身边</h2>
          <p>学校临时打来电话，谁能及时回应？孩子生病或寄宿安排发生变化，谁能到场？如果监护人恰好外出，谁来接替？</p>
          <p>我们会先了解学生的年龄、学校、住址和寄宿情况，核实监护资格、学校要求及是否存在利益冲突。确认有能力承担之后，才会与家长书面约定照护责任、家校沟通、紧急联络、替补安排和费用。</p>
          <p>监护需要实际照护和持续联系。我们不单独提供挂名或签字服务。询问名额不代表监护关系已经成立。</p>
          <div className='tf-links'>
            <a href={booking}>先聊聊监护需要</a>
            <a href='https://www.canada.ca/en/immigration-refugees-citizenship/services/study-canada/study-permit/prepare/minor-children.html'>加拿大移民部说明</a>
            <a href='https://www.tdsb.on.ca/internationalstudents/Home/Future-Students/Custodianship'>TDSB 监护要求</a>
          </div>
        </div>
      </section>
      <section id='tf-responsibility' className='tf-pad tf-responsibility'>
        <div className='tf-width'>
          <h2>做教育规划，大家各自负责什么？</h2>
          <div className='tf-grid'>
            <div>
              <h3>我们负责研究、建议和回顾</h3>
              <p>说明建议背后的依据、风险和仍需确认的地方，尽量找到可用的资源。订阅跟进后，我们按约定回看进展，讨论调整的理由和下一步。</p>
              <p>我们无法保证成绩、录取、毕业或就业结果，也不承担日常催促、检查作业或监督打卡。</p>
            </div>
            <div>
              <h3>孩子和家庭负责选择和执行</h3>
              <p>分享真实的想法和实际困难，告诉我们哪些安排可行。选课、申请和日常任务由孩子与家庭决定并完成，重要要求和截止日请与相关学校核实。</p>
              <p>当计划跟不上变化时，可以带着没完成的部分来讨论，看看怎样改才更合适。</p>
            </div>
          </div>
        </div>
      </section>
      <section className='tf-width tf-pad tf-faq'>
        <h2>开始之前，您可能想问</h2>
        {questions.map(([title, body]) => (
          <details key={title}>
            <summary>{title}<i aria-hidden='true' /></summary>
            <p>{body}</p>
          </details>
        ))}
        <div className='tf-actions'>
          <a href={booking} className='tf-meet'>预约免费初次交流</a>
          <a href='#tf-rates'>回到费用表</a>
        </div>
      </section>
    </main>
  )
}
function FeesStyle () {
  return <style jsx global>{`
    .tok-fees {
      --tf-gold:#98631e; --tf-rule:#c7a570; --tf-panel:#f8f3e8; --tf-end:#eef1e5;
      --tf-space:clamp(56px,5.5vw,88px); --tf-gap:clamp(40px,5.6vw,86px);
      background:var(--tb-paper); color:var(--tb-text);
      font:400 clamp(1rem,1.22vw,1.125rem)/1.88 "PingFang SC","Microsoft YaHei","Noto Sans CJK SC",sans-serif;
      overflow-wrap:break-word;
    }
    .dark .tok-fees { --tf-gold:#e4bc7a; --tf-rule:#8e7955; --tf-panel:#19372c; --tf-end:#223e33; }
    .tok-fees * { box-sizing:border-box; }
    .tok-fees img { display:block; width:100%; height:auto; }
    .tok-fees :is(h1,h2,h3,p,ul,ol,blockquote) { margin:0; padding:0; }
    .tok-fees :is(h1,h2,h3) { font-family:var(--tb-serif); font-weight:700; color:var(--tb-ink); line-height:1.45; text-wrap:balance; }
    .tok-fees h2 { font-size:clamp(1.75rem,2.53vw,2.375rem); letter-spacing:.03em; }
    .tok-fees .tf-width { width:min(86%,1110px); margin-inline:auto; }
    .tok-fees .tf-hero { position:relative; isolation:isolate; min-height:clamp(375px,33vw,670px); display:flex; align-items:center; background:#f8eddb; color:#163e2d; }
    .tok-fees .tf-hero img { position:absolute; inset:0; height:100%; object-fit:cover; object-position:68% 54%; z-index:-2; }
    .tok-fees .tf-hero::before {
      content:""; position:absolute; inset:0; z-index:-1;
      background:linear-gradient(90deg,rgba(255,249,235,.93),rgba(255,249,235,.78) 20%,rgba(255,249,235,.5) 35%,transparent 50%);
    }
    .tok-fees .tf-copy { margin-left:7%; padding:48px 0; }
    .tok-fees .tf-kicker { display:flex; align-items:center; gap:17px; color:#86501c; font:600 clamp(.875rem,1.08vw,1.04rem)/1.4 Georgia,serif; letter-spacing:.15em; text-transform:uppercase; }
    .tok-fees .tf-kicker::after { content:""; width:3.5em; height:1px; background:#ac8040; }
    .tok-fees h1 { color:#133b2b; font-size:clamp(2.85rem,4.9vw,5rem); line-height:1.2; margin:17px 0 clamp(20px,1.8vw,30px); letter-spacing:.04em; }
    .tok-fees .tf-copy p { font:600 clamp(1.025rem,1.68vw,1.7rem)/1.72 var(--tb-serif); letter-spacing:.04em; }
    .tok-fees .tf-actions { display:flex; align-items:center; gap:12px 30px; flex-wrap:wrap; margin-top:clamp(23px,2.45vw,36px); }
    .tok-fees .tf-actions a { font-weight:500; font-size:1rem; display:inline-flex; align-items:center; justify-content:center; min-height:46px; color:inherit; text-decoration:underline; text-underline-offset:6px; text-decoration-color:var(--tf-rule); }
    .tok-fees .tf-actions .tf-meet { color:white; background:var(--tb-primary,#164b33); padding:9px 25px; border-radius:8px; text-decoration:none; }
    .tok-fees .tf-actions a:hover { text-decoration-color:currentColor; }
    .tok-fees .tf-meet:hover { filter:brightness(1.14); }
    .tok-fees :is(a,summary):focus-visible { outline:3px solid var(--tf-gold); outline-offset:3px; }
    .tok-fees [id] { scroll-margin-top:85px }
    .tok-fees .tf-center { text-align:center }
    .tok-fees .tf-pad { padding-block:var(--tf-space) }
    .tok-fees .tf-grid { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); align-items:center; gap:var(--tf-gap) }
    .tok-fees a { color:var(--tb-ink); text-decoration:underline; text-decoration-color:var(--tf-rule); text-underline-offset:6px; font-size:1rem }
    .tok-fees a:hover { text-decoration-color:currentColor }
    .tok-fees :is(p+p,h3+p,h2+p) { margin-top:.85em }
    .tok-fees .tf-heading { display:flex; align-items:center; justify-content:space-between; gap:14px; flex-wrap:wrap }
    .tok-fees .tf-caption { margin:12px 0 30px; font-size:1rem }
    .tok-fees :is(.tf-list,.tf-faq h2) { border-top:1px solid var(--tf-rule) }
    .tok-fees details { border-bottom:1px solid var(--tb-line) }
    .tok-fees summary { list-style:none; display:flex; justify-content:space-between; align-items:center; gap:16px; color:var(--tb-ink); cursor:pointer; padding:19px 0; font-weight:600 }
    .tok-fees summary::-webkit-details-marker { display:none }
    .tok-fees summary i { color:var(--tf-gold); font:400 1.65rem/1 Georgia,serif; width:24px; text-align:center }
    .tok-fees summary i::after { content:'+' }
    .tok-fees details[open] summary i::after { content:'−' }
    .tok-fees summary:hover, .tok-fees details[open] summary { color:var(--tf-gold) }
    .tok-fees .tf-list summary { display:grid; grid-template-columns:1fr auto 28px; gap:28px; padding:24px 0 }
    .tok-fees .tf-list b { display:block; font:700 clamp(1.28rem,1.7vw,1.625rem)/1.45 var(--tb-serif) }
    .tok-fees .tf-price { text-align:right; white-space:nowrap }
    .tok-fees .tf-price b { font-variant-numeric:tabular-nums; color:var(--tf-gold); }
    .tok-fees .tf-list span span { display:block; font-size:1rem; font-weight:400; color:var(--tb-text); margin-top:5px }
    .tok-fees .tf-description { padding:0 3% 26px 1.3em; position:relative; max-width:48em; font-size:1rem; }
    .tok-fees .tf-description::before { content:''; position:absolute; top:4px; bottom:28px; left:0; width:2px; background:var(--tf-rule) }
    .tok-fees .tf-description a { display:inline-block; margin-top:10px }
    .tok-fees .tf-note { margin-top:1.4em; font-size:1rem; }
    .tok-fees .tf-budget { background:var(--tf-panel) }
    .tok-fees fieldset { border:none; padding:0; margin:1.45em 0 0; min-width:0 }
    .tok-fees legend { font-weight:600; color:var(--tb-ink); padding:0; margin:0 0 10px; font-size:1rem }
    .tok-fees .tf-options { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:9px }
    .tok-fees .tf-four { grid-template-columns:repeat(4,minmax(0,1fr)) }
    .tok-fees label { position:relative; cursor:pointer; display:block; }
    .tok-fees input { position:absolute; top:50%; left:4px; opacity:0; width:1px; height:1px }
    .tok-fees label span { display:block; font:500 1rem/1.6 "PingFang SC","Microsoft YaHei",sans-serif; text-align:center; border:1px solid var(--tf-rule); border-radius:7px; color:var(--tb-ink); padding:10px 0 }
    .tok-fees label:hover span { border-color:var(--tb-ink) }
    .tok-fees input:checked+span { background:#164b33; border-color:#164b33; color:#fff }
    .tok-fees input:focus-visible+span { outline:3px solid var(--tf-rule); outline-offset:3px }
    .tok-fees .tf-total { background:var(--tb-paper); padding:clamp(28px,3.35vw,50px); border-radius:12px; font-size:1rem; box-shadow:0 6px 26px #60400d0a }
    .tok-fees .tf-total>p { color:var(--tf-gold); font-weight:600; letter-spacing:.07em }
    .tok-fees .tf-total strong { font:600 clamp(1.95rem,4vw,3.65rem)/1.35 Georgia,serif; display:block; color:var(--tb-ink); margin:.1em 0 }
    .tok-fees .tf-total small { display:block; margin-top:1.2em; border-top:1px solid var(--tb-line); padding-top:1.2em; font-size:.9rem }
    .tok-fees .tf-result p+p { font-size:1rem }
    @supports selector(:has(*)) {
      .tok-fees .tf-result, .tok-fees .tf-type-0, .tok-fees .tf-type-1 { display:none }
      .tok-fees .tf-budget:has(input[name="tf-plan"][value="0"]:checked) .tf-type-0,
      .tok-fees .tf-budget:has(input[name="tf-plan"][value="1"]:checked) .tf-type-1,
      .tok-fees .tf-budget:has(input[name="tf-freq"][value="0"]:checked) .tf-n-0,
      .tok-fees .tf-budget:has(input[name="tf-freq"][value="1"]:checked) .tf-n-1,
      .tok-fees .tf-budget:has(input[name="tf-freq"][value="2"]:checked) .tf-n-2,
      .tok-fees .tf-budget:has(input[name="tf-freq"][value="3"]:checked) .tf-n-3 { display:block }
    }
    @supports not selector(:has(*)) {
      .tok-fees fieldset { display:none }
      .tok-fees .tf-result { margin:1em 0; border-top:1px solid var(--tb-line); padding-top:.5em }
      .tok-fees .tf-total strong { font-size:1.5rem }
    }
    .tok-fees .tf-care img { border-radius:12px; aspect-ratio:1.2; object-fit:cover }
    .tok-fees .tf-care .tf-kicker { font-family:inherit; color:var(--tf-gold); margin-bottom:1em; }
    .tok-fees .tf-links { display:flex; gap:10px 21px; flex-wrap:wrap; margin-top:20px }
    .tok-fees .tf-responsibility { background:var(--tf-end) }
    .tok-fees .tf-responsibility h2 { text-align:center; margin-bottom:1.2em }
    .tok-fees .tf-responsibility .tf-grid { align-items:start }
    .tok-fees .tf-responsibility h3 { color:var(--tf-gold); font-size:1.2em }
    .tok-fees .tf-faq { max-width:880px }
    .tok-fees .tf-faq h2 { border-top:0; border-bottom:1px solid var(--tf-rule); padding-bottom:.85em; text-align:center }
    .tok-fees .tf-faq details p { padding-bottom:1.25em; font-size:1rem }
    .tok-fees .tf-faq .tf-actions { justify-content:center; margin-top:2.6em }
    @media(max-width:940px){
      .tok-fees .tf-grid { grid-template-columns:1fr; gap:30px }
      .tok-fees .tf-width { max-width:715px }
      .tok-fees .tf-copy { margin-left:5% }
      .tok-fees .tf-hero::before { background:linear-gradient(90deg,#fff9ebed,#fff9ebc2 30%,transparent 60%) }
      .tok-fees .tf-care img { aspect-ratio:1.55 }
    }
    @media(max-width:760px){
      .tok-fees { --tf-space:42px }
      .tok-fees .tf-width { width:89% }
      .tok-fees .tf-hero { display:block; min-height:0 }
      .tok-fees .tf-hero img { position:static; height:clamp(182px,52vw,360px); object-position:98% center }
      .tok-fees .tf-hero::before { display:none }
      .tok-fees .tf-copy { position:relative; margin:0; text-align:center; background:linear-gradient(#fcf4e3,#fff9ef); padding:17px 8px 30px }
      .tok-fees .tf-copy::before { content:""; position:absolute; bottom:100%; left:0; right:0; height:29px; background:linear-gradient(transparent,#fcf4e3) }
      .tok-fees .tf-kicker { justify-content:center; font-size:.8rem; gap:10px; letter-spacing:.1em }
      .tok-fees .tf-kicker::before,.tok-fees .tf-kicker::after { content:""; height:1px; background:#ac8040; width:7% }
      .tok-fees h1 { font-size:2.5rem; margin:11px 0 14px }
      .tok-fees .tf-copy p { font-size:clamp(1rem,4.5vw,1.2rem); letter-spacing:0 }
      .tok-fees .tf-actions { justify-content:center; gap:10px 20px }
      .tok-fees .tf-actions .tf-meet { padding-inline:18px }
      .tok-fees h2 { font-size:clamp(1.46rem,6vw,1.76rem) }
      .tok-fees .tf-heading { gap:6px 12px }
      .tok-fees .tf-heading a { font-size:.91rem }
      .tok-fees .tf-caption { margin:14px 0 20px }
      .tok-fees .tf-list summary { grid-template-columns:1fr auto; gap:9px; padding:20px 0 }
      .tok-fees .tf-list summary i { grid-column:2; grid-row:1; align-self:start }
      .tok-fees .tf-price { grid-column:1/-1; display:flex; align-items:baseline; gap:4px 15px; text-align:left; flex-wrap:wrap }
      .tok-fees .tf-list .tf-price span { margin:0; font-size:.93rem }
      .tok-fees .tf-list b { font-size:1.22rem }
      .tok-fees .tf-list .tf-price b { font-size:clamp(1rem,4.8vw,1.22rem) }
      .tok-fees .tf-total strong { font-size:clamp(1.85rem,10vw,2.55rem) }
      .tok-fees .tf-options { gap:6px }
      .tok-fees label span { font-size:.9rem }
      .tok-fees .tf-care h2 { text-align:center }
      .tok-fees .tf-total { padding:24px }
    }
  `}</style>
}
