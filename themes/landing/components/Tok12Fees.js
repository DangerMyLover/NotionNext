/* eslint-disable react/no-unknown-property */
import React from 'react'
import { readPrices } from '@/lib/tok12/prices'

const money = n => '¥' + n.toLocaleString('zh-CN', { maximumFractionDigits: 0 })
const perVisit = (amount, count) => '每次' + (amount % count ? '约 ' : ' ') + money(amount / count)
const getLevels = prices => [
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

function Budget ({ prices, levels }) {
  return (
    <section className='tf-budget tp-panel tp-pad' id='tf-budget'>
      <div className='tp-width tp-split'>
        <div>
          <h2>算算一个学期的费用</h2>
          <p>以一个孩子、六个月为例。已有 TOK12 规划的家庭，只需计算接下来想安排的跟进。</p>
          <fieldset className='tp-pick'>
            <legend>这次需要整体规划吗？</legend>
            <div className='tp-options tp-pills tf-two'>
              {['需要初始规划', '已有 TOK12 规划'].map((item, i) => (
                <label key={item}>
                  <input type='radio' name='tf-plan' value={i} defaultChecked={i === 0} aria-controls='tf-total' />
                  <span>{item}</span>
                </label>
              ))}
            </div>
          </fieldset>
          <fieldset className='tp-pick'>
            <legend>本学期想安排几次跟进？</legend>
            <div className='tp-options tp-pills tf-four'>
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
                  <p>{count ? name + ' · ' + perVisit(amount, count) + '。' : ''}{note}</p>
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
  const prices = readPrices()
  const levels = getLevels(prices)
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
      unit: '学期总价 · ' + perVisit(amount, count),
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
    <main className='tok-page tok-fees' lang='zh-CN' aria-labelledby='tf-title'>
      <FeesStyle />
      <section className='tp-hero' id='tf-home'>
        <img src='/tok12/fees/cover.webp' width='1983' height='793' alt='多伦多湖畔的秋日窗前，翻开的笔记本上放着钢笔和一片红枫叶' />
        <div className='tp-copy'>
          <div className='tp-kicker' lang='en'>Fees &amp; Responsibilities</div>
          <h1 id='tf-title'>费用和责任</h1>
          <p>先聊聊您和孩子的需要，<br />再一起商量做哪些事、花多少钱。</p>
          <div className='tp-actions'>
            <a href='#tf-rates' className='tp-meet'>查看服务费用</a>
            <a href='#tf-budget'>试算学期预算</a>
          </div>
        </div>
      </section>
      <section className='tp-width tp-pad' id='tf-rates'>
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
                <i className='tp-mark' aria-hidden='true' />
              </summary>
              <div className='tf-description'>
                <p>{body}</p><a href={href}>{link}</a>
              </div>
            </details>
          ))}
        </div>
        <p className='tp-note'>每学期为六个月。三档跟进均仅向已由 TOK12 完成初始规划的家庭开放。您可随时联系，另约咨询按次收费。</p>
      </section>
      <Budget prices={prices} levels={levels} />
      <section className='tp-width tp-split tp-pad tf-care' id='tf-care'>
        <img src='/tok12/fees/care.webp' width='1080' height='720' loading='lazy' className='tp-scene' alt='多伦多秋日的校园外，一位成年人和留学生边走边聊' />
        <div>
          <div className='tp-kicker'>留学监护 · 名额有限</div>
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
      <section id='tf-responsibility' className='tp-pad tf-responsibility tp-tint'>
        <div className='tp-width'>
          <h2>做教育规划，大家各自负责什么？</h2>
          <div className='tp-split'>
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
      <section className='tp-width tp-pad tf-faq'>
        <h2>开始之前，您可能想问</h2>
        {questions.map(([title, body]) => (
          <details key={title}>
            <summary>{title}<i className='tp-mark' aria-hidden='true' /></summary>
            <p>{body}</p>
          </details>
        ))}
        <div className='tp-actions'>
          <a href={booking} className='tp-meet'>预约免费初次交流</a>
          <a href='#tf-rates'>回到费用表</a>
        </div>
      </section>
    </main>
  )
}
function FeesStyle () {
  return <style jsx global>{`
    main.tok-fees { --hero-pos:68% 54%; --hero-pos-s:98% center; }
    main.tok-fees :is(.tf-heading,.tf-description,.tf-links) a { color:var(--tb-ink); font-size:1rem; text-decoration:underline; text-decoration-color:var(--tb-rule); text-underline-offset:6px; }
    main.tok-fees :is(.tf-heading,.tf-description,.tf-links) a:hover { text-decoration-color:currentColor; }

    /* 费用表 */
    main.tok-fees .tf-heading { display:flex; align-items:center; justify-content:space-between; gap:14px; flex-wrap:wrap; }
    main.tok-fees .tf-caption { margin:12px 0 30px; font-size:1rem; }
    main.tok-fees .tf-list { border-top:1px solid var(--tb-rule); }
    main.tok-fees .tf-list summary { display:grid; grid-template-columns:1fr auto 28px; gap:28px; padding:24px 0; }
    main.tok-fees .tf-list b { display:block; font:700 var(--tb-h3)/1.45 var(--tb-serif); }
    main.tok-fees .tf-price { text-align:right; white-space:nowrap; }
    main.tok-fees .tf-price b { font-variant-numeric:tabular-nums; color:var(--tb-gold); }
    main.tok-fees .tf-list span span { display:block; margin-top:5px; color:var(--tb-text); font-size:1rem; font-weight:400; }
    main.tok-fees .tf-description { position:relative; max-width:48em; padding:0 3% 26px 1.3em; font-size:1rem; }
    main.tok-fees .tf-description::before { content:""; position:absolute; top:4px; bottom:28px; left:0; width:2px; background:var(--tb-rule); }
    main.tok-fees .tf-description a { display:inline-block; margin-top:10px; }
    main.tok-fees .tp-note { max-width:none; margin-top:1.4em; }

    /* 学期预算 */
    main.tok-fees .tp-pick { margin-top:1.45em; }
    main.tok-fees .tp-pick legend { margin:0 0 10px; font-size:1rem; }
    main.tok-fees .tf-two { --cols:2; }
    main.tok-fees .tf-four { --cols:4; }
    main.tok-fees .tf-total { padding:clamp(24px,3.35vw,50px); border-radius:var(--tb-radius-lg); background:var(--tb-paper); font-size:1rem; }
    main.tok-fees .tf-total > p { color:var(--tb-gold); font-weight:600; letter-spacing:.07em; }
    main.tok-fees .tf-total strong { display:block; margin:.1em 0; color:var(--tb-ink); font:600 clamp(1.9rem,4vw,3.4rem)/1.35 Georgia,serif; }
    main.tok-fees .tf-total small { display:block; margin-top:1.2em; padding-top:1.2em; border-top:1px solid var(--tb-line); font-size:.9rem; }
    @supports selector(:has(*)) {
      main.tok-fees .tf-result, main.tok-fees .tf-type-0, main.tok-fees .tf-type-1 { display:none; }
      main.tok-fees .tf-budget:has(input[name="tf-plan"][value="0"]:checked) .tf-type-0,
      main.tok-fees .tf-budget:has(input[name="tf-plan"][value="1"]:checked) .tf-type-1,
      main.tok-fees .tf-budget:has(input[name="tf-freq"][value="0"]:checked) .tf-n-0,
      main.tok-fees .tf-budget:has(input[name="tf-freq"][value="1"]:checked) .tf-n-1,
      main.tok-fees .tf-budget:has(input[name="tf-freq"][value="2"]:checked) .tf-n-2,
      main.tok-fees .tf-budget:has(input[name="tf-freq"][value="3"]:checked) .tf-n-3 { display:block; }
    }
    @supports not selector(:has(*)) {
      main.tok-fees .tp-pick { display:none; }
      main.tok-fees .tf-result { margin:1em 0; padding-top:.5em; border-top:1px solid var(--tb-line); }
      main.tok-fees .tf-total strong { font-size:1.5rem; }
    }

    main.tok-fees .tf-care .tp-scene { aspect-ratio:1.2; }
    main.tok-fees .tf-links { display:flex; flex-wrap:wrap; gap:10px 21px; margin-top:20px; }
    main.tok-fees .tf-responsibility h2 { margin-bottom:1.2em; text-align:center; }
    main.tok-fees .tf-responsibility .tp-split { align-items:start; }
    main.tok-fees .tf-faq { max-width:880px; }
    main.tok-fees .tf-faq h2 { padding-bottom:.85em; border-bottom:1px solid var(--tb-rule); text-align:center; }
    main.tok-fees .tf-faq .tp-actions { justify-content:center; margin-top:2.6em; }
    @media (max-width:920px) {
      main.tok-fees .tf-care .tp-scene { aspect-ratio:1.6; }
    }
    @media (max-width:760px) {
      main.tok-fees .tf-heading { gap:6px 12px; }
      main.tok-fees .tf-caption { margin:14px 0 20px; }
      main.tok-fees .tf-list summary { grid-template-columns:1fr auto; gap:9px; padding:20px 0; }
      main.tok-fees .tf-list .tp-mark { grid-column:2; grid-row:1; align-self:start; }
      main.tok-fees .tf-price { grid-column:1/-1; display:flex; align-items:baseline; flex-wrap:wrap; gap:4px 15px; text-align:left; }
      main.tok-fees .tf-list .tf-price span { margin:0; font-size:.9375rem; }
    }
  `}</style>
}
