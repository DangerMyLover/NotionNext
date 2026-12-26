/* eslint-disable react/no-unknown-property */
import React from 'react'

// /counselling 单次咨询。每组首个问题常显，其他问题点击展开。
const topics = [
  {
    title: '学校与教育资源',
    icon: 'M3 35h34M6 34V17l14-9 14 9v17M20 8V2l8 2-8 2M16 34V24h8v10M10 21v3m20-3v3M10 28v2m20-2v2M23 16a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z',
    questions: [
      '在多伦多选学校，除了排名，还能看什么？',
      '想了解一所学校的背景，在哪儿能查到课程、特色项目和社区的公开资料？',
      '孩子放学总说没作业，怎么了解他在学校学得怎么样？',
      '成绩单上老师的评语该怎么理解，家长会上可以追问些什么？',
      '孩子想转学，怎样比较两所学校的课程、支持资源和每天的通勤时间？'
    ]
  },
  {
    title: '课外活动与教育投入',
    icon: 'M6 26c4-4 9-4 10-2V7l19-4v21M16 24c0 7-13 10-13 4 0-3 5-6 10-6M16 13l19-4M35 24c0 7-13 10-13 4 0-3 5-6 10-6',
    questions: [
      '钢琴学了五年，孩子想停下来，该怎么商量？',
      '孩子喜欢动手做东西，多伦多有哪些费用不高、又能长期参加的活动？',
      '同学都开始补数学了，怎么判断孩子需不需要跟着补？',
      '孩子喜欢数学，除了参加竞赛，还有哪些方式能让他学得更深入？',
      '活动费、接送时间和孩子的休息都要考虑，这学期怎么取舍？'
    ]
  },
  {
    title: '孩子的成长与家庭教育',
    icon: 'M20 36V23C20 13 13 8 3 8c0 10 5 16 17 16M20 32c0-11 6-17 17-17 0 10-6 16-17 17M10 15l10 9m9-2-9 10M9 36h22',
    questions: [
      '每天都要催好几遍，能从哪个小习惯改起？',
      '孩子在家有说不完的话，在课堂上却不敢提问，平时怎么练习表达？',
      '孩子想交朋友，又不喜欢热闹，有哪些适合他的活动？',
      '孩子喜欢和朋友一起玩游戏，怎样和他商量屏幕时间和作息？',
      '孩子在小组里常常迁就别人，我们能怎样陪他练习协商和说出不同意见？'
    ]
  },
  {
    title: '跨文化成长与移民家庭',
    icon: 'M37 20a17 17 0 1 1-34 0 17 17 0 0 1 34 0ZM20 3c-11 8-11 26 0 34 11-8 11-26 0-34ZM3 20h34M7 9c7 5 19 5 26 0M7 31c7-5 19-5 26 0',
    questions: [
      '我说中文，孩子用英文回答，要不要坚持？',
      '刚从国内转来，哪些学习习惯值得保留，哪些可以慢慢调整？',
      '孩子说同龄人的父母都允许他自己做主，我们家的规矩怎么谈？',
      '和国内同龄的孩子相比，教学进度很不一样，怎么判断哪些内容值得补充？',
      '我们对“有出息”的理解和孩子不一样，怎么才能听懂彼此的期待？'
    ]
  },
  {
    title: '自主学习与个人项目',
    icon: 'M20 12C16 8 9 7 3 8v23c6-1 13 0 17 4 4-4 11-5 17-4V8c-6-1-13 0-17 4v23M8 15c2 0 6 1 8 2M8 21c2 0 6 1 8 2M32 15c-2 0-6 1-8 2M32 21c-2 0-6 1-8 2',
    questions: [
      '孩子能蹲半天看蚂蚁，怎么陪他往下探索？',
      '他想弄清蚂蚁怎样搬运食物，如何把好奇心变成一个能观察、能记录的小课题？',
      '图书馆、大学开放课程和科普读物中，哪些资源适合孩子现在的水平？',
      '孩子用 AI 查资料，怎么陪他核对出处，形成自己的判断？',
      '他想把发现讲给别人听，怎样试着写一篇文章、做个网页或准备一次分享？'
    ]
  },
  {
    title: '升学、职业与人生探索',
    icon: 'M36 22a16 16 0 1 1-32 0 16 16 0 1 1 32 0ZM17 6a3 3 0 1 1 6 0M29 13l-6 12-12 6 6-12ZM17 19l6 6M20 9v2m0 22v2M7 22h2m22 0h2',
    questions: [
      '孩子还没想好大学读什么，高中怎么选课？',
      '从九年级到申请大学，哪些决定需要提前考虑，哪些可以再等等？',
      '准备申请几个不同专业，怎么查先修课、申请时间和补充材料？',
      '孩子更喜欢动手实践，怎样一起比较大学、学院和学徒培训的学习与工作体验？',
      '孩子想靠画画谋生，我担心他将来的收入。怎样让他先试一试，也给自己留条退路？'
    ]
  }
]

const steps = [
  ['预约之前', '您可以先说说孩子的年级和最近遇到的一件事。我们会坦诚告诉您，这个话题我们熟悉多少，能提供哪些信息。'],
  ['咨询之前', '我们会根据约定的话题做准备。比如您正在比较两所高中，我们可以先查阅公开的课程手册，把需要向学校确认的地方记下来。'],
  ['交谈之中', '先听听您的观察、孩子的想法，以及您已经试过的办法。再一起比较几种选择，谈谈各自的好处、顾虑和现实条件。'],
  ['交谈之后', '我们会按事先的约定整理讨论要点或相关资料。您可以和孩子慢慢商量，决定哪些值得一试。如果有了新的想法，欢迎再聊。']
]

function Topic ({ item }) {
  const [first, ...others] = item.questions
  return (
    <details className='fc-topic'>
      <summary>
        <svg viewBox='0 0 40 40' aria-hidden='true' fill='none' stroke='currentColor'
          strokeWidth='1.7' strokeLinecap='round' strokeLinejoin='round'><path d={item.icon} /></svg>
        <span><strong>{item.title}</strong><span className='fc-first'>{first}</span></span>
        <span className='tp-mark' aria-hidden='true' />
      </summary>
      <ul>{others.map(q => <li key={q}>{q}</li>)}</ul>
    </details>
  )
}

const art = '/tok12/counselling/'

export default function Tok12Counselling ({ booking, fees }) {
  return (
    <main className='tok-page tok-family' lang='zh-CN' aria-labelledby='fc-heading'>
      <FamilyStyle />
      <section className='tp-hero'>
        <img src={art + 'window.webp'} width='1983' height='793' alt='母女坐在多伦多秋日的窗前，聊着孩子正在画的画' />
        <div className='tp-copy'>
          <div className='tp-kicker' lang='en'>Parenting Conversations</div>
          <h1 id='fc-heading'>聊聊家庭教育</h1>
          <p>关于孩子的成长，<br />有时候，我们也想找个人聊聊。</p>
          <div className='tp-actions'>
            <a className='tp-meet' href={booking}>约个时间聊聊</a>
            <a href='#fc-process'>了解咨询流程</a>
          </div>
        </div>
      </section>
      <section className='tp-width tp-pad tp-center'>
        <h2 className='tp-rule'>我们可以聊些什么？</h2>
        <p className='tp-sub'>有时是为了查清一件事，有时是想听听另一个家庭的看法。<br />点开感兴趣的话题，看看有没有您也想聊的问题。</p>
        <div className='fc-columns'>
          {[topics.slice(0, 3), topics.slice(3)].map(group => (
            <div key={group[0].title}>{group.map(item => <Topic key={item.title} item={item} />)}</div>
          ))}
        </div>
        <p className='fc-other'>您想聊的事也许不在这里。预约前，欢迎先告诉我们。</p>
      </section>
      <section className='tp-panel tp-pad' id='fc-process' tabIndex={-1}>
        <div className='tp-width tp-split tp-top'>
          <div>
            <h2>我们如何工作？</h2>
            <p>您比我们更了解自己的孩子，也更了解自己的家庭。</p>
            <p>聊到择校、选课或课外活动，我们可以一起看资料，比较不同做法，也会说说我们为什么倾向于某个选择。哪些是查到的信息，哪些是我们的经验和判断，我们会分开讲。</p>
            <p>聊到养育孩子，我们也有过拿不准的时候。我们愿意分享自己的经历，也想听听您有什么不同的看法。</p>
            <blockquote>一次交谈，可以从眼前的一件小事开始。</blockquote>
          </div>
          <div>
            <h2>一次咨询是怎样的？</h2>
            <ol className='tp-steps'>{steps.map(([label, text]) => (
              <li key={label}><h3>{label}</h3><p>{text}</p></li>
            ))}</ol>
          </div>
        </div>
      </section>
      <section className='tp-pad tp-split tp-width'>
        <img src={art + 'reading.webp'} width='1200' height='800' className='tp-scene' alt='一个孩子靠着湖畔的枫树，坐在草地上专心读书' loading='lazy' decoding='async' />
        <div>
          <h2>孩子有自己的闪光点，<br />也有自己的节奏</h2>
          <p>说起孩子，您最想和我们分享的，会是哪一件小事？</p>
          <p>也许是班里来了新同学，他主动挪了个位置。也许是答应帮爷爷修好一盏台灯，他就惦记了好几天。也许是读到一本喜欢的书，回家的路上有说不完的话。</p>
          <p>这些细节里，有孩子对别人的体贴，有他做事的耐心，也有让他眼睛发亮的兴趣。</p>
          <p>我们很想听听这些故事，和您一起想想，下一次可以陪他试点什么。</p>
        </div>
      </section>
      <section className='tp-end'>
        <svg viewBox='0 0 64 66' fill='currentColor' aria-hidden='true'>
          <path d='M30 64l1-16-17 3 2-6L1 33l5-2-2-10 10 2 3-5 7 9-4-21 7 4 5-10 5 10 7-4-4 21 7-9 3 5 10-2-2 10 5 2-15 12 2 6-17-3 1 16z' />
        </svg>
        <h2>在养育孩子这件事上，<span>我们也一直在学习。</span></h2>
        <div className='tp-actions'>
          <a className='tp-meet' href={booking}>约个时间聊聊</a>
          <a href={fees}>费用和责任</a>
        </div>
      </section>
    </main>
  )
}

function FamilyStyle () {
  return <style jsx global>{`
    main.tok-family { --hero-pos:69% 45%; --hero-pos-s:89% center; }
    main.tok-family #fc-process:focus { outline:none; }

    /* 话题列表 */
    main.tok-family .fc-columns { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:clamp(36px,4.5vw,68px); margin-top:clamp(30px,3vw,48px); text-align:left; }
    main.tok-family .fc-topic { border-top:1px solid var(--tb-line); border-bottom:0; }
    main.tok-family .fc-topic:last-child { border-bottom:1px solid var(--tb-line); }
    main.tok-family .fc-topic summary { display:grid; grid-template-columns:38px 1fr 22px; gap:17px; padding:24px 2px; font-weight:400; }
    main.tok-family .fc-topic summary svg { width:100%; color:var(--tb-gold); }
    main.tok-family .fc-topic summary strong { color:var(--tb-ink); font:700 var(--tb-h3)/1.5 var(--tb-serif); letter-spacing:.02em; }
    main.tok-family .fc-topic[open] summary strong, main.tok-family .fc-topic summary:hover strong { color:var(--tb-gold); }
    main.tok-family .fc-first { display:block; margin-top:5px; color:var(--tb-text); font-size:1rem; line-height:1.72; }
    main.tok-family .fc-topic ul { margin-top:-8px; padding:0 24px 24px 4.6em; list-style:disc; font-size:1rem; line-height:1.8; }
    main.tok-family .fc-topic li::marker { color:var(--tb-gold); }
    main.tok-family .fc-topic li + li { margin-top:10px; }
    main.tok-family .fc-other { margin-top:32px; color:var(--tb-ink); font-family:var(--tb-serif); font-weight:600; text-wrap:balance; }
    @media (max-width:920px) {
      main.tok-family .fc-columns { grid-template-columns:1fr; gap:0; }
      main.tok-family .fc-columns > div:first-child .fc-topic:last-child { border-bottom:0; }
    }
    @media (max-width:760px) {
      main.tok-family .tp-sub br { display:none; }
      main.tok-family .fc-topic summary { grid-template-columns:29px 1fr 20px; gap:11px; align-items:start; padding:20px 0; }
      main.tok-family .fc-topic ul { margin-top:-5px; padding:0 8px 22px 3.6em; }
    }
  `}</style>
}
