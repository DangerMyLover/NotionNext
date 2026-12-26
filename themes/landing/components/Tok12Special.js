/* eslint-disable react/no-unknown-property */
import React from 'react'
import { FREE, QUOTE, money, readSpecials } from '@/lib/tok12/prices'

// key 对应 Notion 配置表里的“价格_专项_…”。填 0 显示“暂时免费”，填“单独报价”就显示单独报价，停用这一行则不显示这一项。
const services = [
  {
    key: '留学与升学申请',
    intro: '申请加拿大的中小学、大学或研究生。',
    body: '一起筛选院校和专业，排出材料清单和截止日期，对文书提问题、给修改意见，也可以练习面试。文书由孩子自己写，经历由孩子自己讲。',
    note: '不包括签证和移民申请，这部分请咨询持牌的移民顾问或律师。'
  },
  {
    key: '择校与转学',
    intro: '在几所学校之间拿不定主意，或者打算换一所学校。',
    body: '研究学校的课程、特色项目、支持资源和每天的通勤，比较 IB、AP 等课程的要求，理清转学时的学分衔接和时间安排。',
    note: '录取条件以学校和教育局的正式答复为准。'
  },
  {
    key: '专业与职业探索',
    intro: '孩子对一个全新的方向认真起来了。',
    body: '深入了解一个专业或职业的日常、资格要求、收入和求学路径，也可以并排比较几个国家的升学体系。结果会整理成书面资料，标明来源，以及还有哪些地方不能确定。'
  },
  {
    key: '个人能力培养',
    intro: '想用几周时间，专心改善一个习惯。',
    body: '围绕时间管理、表达沟通、学习习惯或独立做决定，和孩子约好几次一对一练习。每次只练一件小事，结束时一起看看哪里有了变化。',
    note: '这不是心理咨询或治疗。如果孩子需要这方面的帮助，我们会建议您联系专业人士。'
  },
  {
    key: '课外活动与兴趣发展',
    intro: '想找一项适合孩子的活动，或者把兴趣做成一个项目。',
    body: '寻找社团、义工、课程和研究项目，核对时间、费用和参加条件，再陪孩子从中挑一两项试试。'
  },
  {
    key: '初步职业发展',
    intro: '孩子开始找实习，或者第一份工作。',
    body: '看看简历和求职信，练习面试，一起了解实习机会和行业情况。',
    note: '我们不承诺推荐或录用。'
  }
]

export const SPECIAL_NAMES = services.map(s => s.key)

const scope = [
  ['大学申请', '讨论要不要申请美国的大学', '制定并推进一份完整的美国大学申请方案'],
  ['换个方向', '孩子不想学物理了，一起聊聊别的可能', '对几个全新的职业方向分别做深入研究'],
  ['学校选择', '聊聊现在的学校还合不合适', '研究比较几所学校，协助准备转学申请'],
  ['时间管理', '发现孩子时间不够用，提出改善建议', '连续八周的一对一时间管理练习']
]

const steps = [
  ['先聊二十分钟', '您说说遇到了什么事、什么时候需要完成。这次交流不收费，也不需要准备材料。'],
  ['听听孩子怎么想', '哪怕只做一件事，我们也想先和孩子本人聊聊。他愿意参与，这件事才值得开始。'],
  ['写清楚再开始', '我们会写明工作内容、预期成果、所需时间和费用，由您决定要不要做。未经您的同意，我们不会开展任何需要额外收费的工作。']
]

const declines = [
  '代写文书，虚构或包装经历',
  '孩子本人并不愿意，只是家长希望他做',
  '要求保证录取，或只以名校录取作为目标',
  '可能存在利益冲突'
]

export default function Tok12Special ({ booking, planning, fees, follow }) {
  const prices = readSpecials(SPECIAL_NAMES)
  const shown = services.filter(s => prices[s.key] !== undefined)
  const anyFree = shown.some(s => prices[s.key] === 0)
  const allFree = shown.every(s => prices[s.key] === 0)
  const label = n => n === 0 ? FREE : (n === null ? QUOTE : money(n) + ' 起')
  return (
    <main className='tok-page tok-special' lang='zh-CN' aria-labelledby='sp-title'>
      <SpecialStyle />
      <section className='tp-hero'>
        <img src='/tok12/story/desk.webp' width='1200' height='800' alt='窗前的两只茶杯和一本画着两条小路的笔记本' />
        <div className='tp-copy'>
          <div className='tp-kicker' lang='en'>Focused Support</div>
          <h1 id='sp-title'>专项服务</h1>
          <p>有些事，需要集中一段时间，<br />一起把它做好。</p>
          <div className='tp-actions'>
            <a className='tp-meet' href={booking}>约个时间聊聊</a>
            <a href='#sp-scope'>和跟进有什么不同？</a>
          </div>
        </div>
      </section>

      <section className='tp-width tp-pad tp-center tp-intro'>
        <h2 className='tp-rule'>有时候，事情已经摆在眼前</h2>
        <p>我们最希望的，是在孩子还有充足时间的时候认识他，陪他慢慢探索。可每个家庭的情况都不一样。</p>
        <p>也许孩子今年就要申请大学。也许一家人正准备来加拿大，要在几所学校里选一所。也许孩子迷上了一个陌生的职业，想弄清楚那究竟是怎样的生活。</p>
        <p>如果我们的经验恰好帮得上忙，我们也愿意参与。</p>
      </section>

      <section className='tp-width sp-services' id='sp-services'>
        <h2>我们可以一起做些什么？</h2>
        <p className='tp-caption'>{anyFree && '目前是试运营阶段，标有“' + FREE + '”的服务不收取费用。'}点开各项可查看具体内容。{!allFree && '费用以人民币标示，按实际工作内容确定。'}</p>
        <div className='tp-rates'>
          {shown.map(({ key, intro, body, note }) => (
            <details key={key}>
              <summary>
                <span><b>{key}</b><span>{intro}</span></span>
                <span className='tp-price'><b>{label(prices[key])}</b></span>
                <i className='tp-mark' aria-hidden='true' />
              </summary>
              <div className='tp-detail'><p>{body}</p>{note && <p>{note}</p>}</div>
            </details>
          ))}
        </div>
      </section>

      <section className='tp-panel tp-pad' id='sp-scope'>
        <div className='tp-width'>
          <h2 className='tp-rule'>哪些包含在跟进里，哪些要另外商量？</h2>
          <p className='tp-sub tp-center'>发现原来的规划不合适，提出怎样调整，本来就是跟进该做的事，不会另外收费。需要集中投入时间的新工作，才属于专项服务。</p>
          <table>
            <thead><tr><td /><th scope='col'>已包含在跟进里</th><th scope='col'>属于专项服务</th></tr></thead>
            <tbody>{scope.map(([topic, included, extra]) => (
              <tr key={topic}>
                <th scope='row'>{topic}</th>
                <td data-label='已包含在跟进里'>{included}</td>
                <td data-label='属于专项服务'>{extra}</td>
              </tr>
            ))}</tbody>
          </table>
          <p className='tp-note tp-center'><a href={follow}>了解跟进和调整</a></p>
        </div>
      </section>

      <section className='tp-width tp-pad tp-split tp-top'>
        <div>
          <h2>答应做一件事之前</h2>
          <ol className='tp-steps'>{steps.map(([title, text]) => <li key={title}><h3>{title}</h3><p>{text}</p></li>)}</ol>
        </div>
        <div className='tp-report'>
          <h2>有些委托，我们不会接</h2>
          <ul>{declines.map(line => <li key={line}>{line}</li>)}</ul>
          <p>我们的时间有限，会优先安排已由 TOK12 做过教育规划的家庭。其他家庭也欢迎先来聊聊。</p>
        </div>
      </section>

      <section className='tp-end'>
        <svg viewBox='0 0 64 66' fill='currentColor' aria-hidden='true'>
          <path d='M30 64l1-16-17 3 2-6L1 33l5-2-2-10 10 2 3-5 7 9-4-21 7 4 5-10 5 10 7-4-4 21 7-9 3 5 10-2-2 10 5 2-15 12 2 6-17-3 1 16z' />
        </svg>
        <h2>如果还有时间，<span>不妨慢慢来。</span></h2>
        <p>孩子离申请还有几年的话，可以从教育规划开始。等到动笔写申请的时候，他已经知道自己想学什么，也说得出为什么。</p>
        <div className='tp-actions'>
          <a className='tp-meet' href={planning}>了解教育规划</a>
          <a href={fees}>费用和责任</a>
        </div>
      </section>
    </main>
  )
}

function SpecialStyle () {
  return <style jsx global>{`
    main.tok-special { --hero-pos:60% 62%; --hero-pos-s:60% 70%; }
    /* 这张插画左侧有茶杯，靠右摆放并淡出，避免压在文字后面。换成专用插画后可删掉这几行 */
    @media (min-width:761px) {
      main.tok-special .tp-hero > img { left:auto; width:68%; -webkit-mask-image:linear-gradient(90deg,transparent 4%,#000 42%); mask-image:linear-gradient(90deg,transparent 4%,#000 42%); }
      main.tok-special .tp-hero { background:#fdf6e8; }
      main.tok-special .tp-hero::before { display:none; }
    }
    main.tok-special .sp-services { padding-bottom:var(--tb-space); }

    main.tok-special table { width:100%; max-width:980px; margin:2.2em auto 0; border-collapse:collapse; text-align:left; font-size:1rem; line-height:1.75; }
    /* notion.css 改过 table 的显示方式，这里还原，表头才能和各列对齐 */
    main.tok-special table { display:table; table-layout:fixed; }
    main.tok-special thead { display:table-header-group; width:auto; }
    main.tok-special tbody { display:table-row-group; width:auto; }
    main.tok-special tr { display:table-row; width:auto; }
    main.tok-special thead td { width:8.5em; }
    main.tok-special :is(th,td) { padding:18px 20px; border-bottom:1px solid var(--tb-line); text-align:left; vertical-align:top; }
    main.tok-special thead :is(th,td) { padding-block:0 12px;  border-color:var(--tb-rule); color:var(--tb-gold); font-weight:600; }
    main.tok-special tbody th { padding-left:0; color:var(--tb-ink); font:700 1.07em/1.65 var(--tb-serif); }
    main.tok-special .tp-note a { color:var(--tb-ink); text-decoration:underline; text-decoration-color:var(--tb-rule); text-underline-offset:6px; }

    main.tok-special .tp-report ul { margin-top:1.1em; padding-left:1.2em; list-style:disc; font-size:1rem; }
    main.tok-special .tp-report li + li { margin-top:.45em; }
    main.tok-special .tp-report li::marker { color:var(--tb-gold); }
    main.tok-special .tp-report ul + p { margin-top:1.4em; padding-top:1.3em; border-top:1px solid var(--tb-rule); font-size:1rem; }
    main.tok-special .tp-end > p { max-width:36em; margin-inline:auto; text-wrap:pretty; }
    @media (max-width:760px) {
      main.tok-special thead { position:absolute; width:1px; height:1px; overflow:hidden; clip-path:inset(50%); }
      main.tok-special :is(table,tbody,tr,tbody th,tbody td) { display:block; width:auto; }
      main.tok-special tbody tr { padding:18px 0; border-bottom:1px solid var(--tb-line); }
      main.tok-special tbody :is(th,td) { padding:0; border:0; }
      main.tok-special tbody td { margin-top:8px; }
      main.tok-special tbody td::before { content:attr(data-label); display:block; color:var(--tb-gold); font-size:.875rem; font-weight:600; }
      main.tok-special .tp-end > p { text-align:left; }
    }
  `}</style>
}
