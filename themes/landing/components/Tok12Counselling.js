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
        <span className='fc-plus' aria-hidden='true' />
      </summary>
      <ul>{others.map(q => <li key={q}>{q}</li>)}</ul>
    </details>
  )
}

const art = '/tok12/counselling/'

export default function Tok12Counselling ({ booking, fees }) {
  return (
    <main className='tok-family' lang='zh-CN' aria-labelledby='fc-heading'>
      <FamilyStyle />
      <section className='fc-hero'>
        <img src={art + 'window.webp'} width='1983' height='793' alt='母女坐在多伦多秋日的窗前，聊着孩子正在画的画' />
        <div className='fc-copy'>
          <div className='fc-kicker' lang='en'>Parenting Conversations</div>
          <h1 id='fc-heading'>聊聊家庭教育</h1>
          <p>关于孩子的成长，<br />有时候，我们也想找个人聊聊。</p>
          <div className='fc-actions'>
            <a className='fc-meet' href={booking}>约个时间聊聊</a>
            <a href='#fc-process'>了解咨询流程</a>
          </div>
        </div>
      </section>
      <section className='fc-width fc-topics'>
        <h2 className='fc-rule'>我们可以聊些什么？</h2>
        <p className='fc-lead'>有时是为了查清一件事，有时是想听听另一个家庭的看法。<br />点开感兴趣的话题，看看有没有您也想聊的问题。</p>
        <div className='fc-columns'>
          {[topics.slice(0, 3), topics.slice(3)].map(group => (
            <div key={group[0].title}>{group.map(item => <Topic key={item.title} item={item} />)}</div>
          ))}
        </div>
        <p className='fc-other'>您想聊的事也许不在这里。预约前，欢迎先告诉我们。</p>
      </section>
      <section className='fc-process' id='fc-process' tabIndex={-1}>
        <div className='fc-width fc-split'>
          <div className='fc-approach'>
            <h2>我们如何工作？</h2>
            <p>您比我们更了解自己的孩子，也更了解自己的家庭。</p>
            <p>聊到择校、选课或课外活动，我们可以一起看资料，比较不同做法，也会说说我们为什么倾向于某个选择。哪些是查到的信息，哪些是我们的经验和判断，我们会分开讲。</p>
            <p>聊到养育孩子，我们也有过拿不准的时候。我们愿意分享自己的经历，也想听听您有什么不同的看法。</p>
            <blockquote>一次交谈，可以从眼前的一件小事开始。</blockquote>
          </div>
          <div className='fc-steps'>
            <h2>一次咨询是怎样的？</h2>
            <ol>{steps.map(([label, text]) => (
              <li key={label}><h3>{label}</h3><p>{text}</p></li>
            ))}</ol>
          </div>
        </div>
      </section>
      <section className='fc-reading fc-split fc-width'>
        <img src={art + 'reading.webp'} width='1200' height='800' alt='一个孩子靠着湖畔的枫树，坐在草地上专心读书' loading='lazy' decoding='async' />
        <div>
          <h2>孩子有自己的闪光点，<br />也有自己的节奏</h2>
          <p>说起孩子，您最想和我们分享的，会是哪一件小事？</p>
          <p>也许是班里来了新同学，他主动挪了个位置。也许是答应帮爷爷修好一盏台灯，他就惦记了好几天。也许是读到一本喜欢的书，回家的路上有说不完的话。</p>
          <p>这些细节里，有孩子对别人的体贴，有他做事的耐心，也有让他眼睛发亮的兴趣。</p>
          <p>我们很想听听这些故事，和您一起想想，下一次可以陪他试点什么。</p>
        </div>
      </section>
      <section className='fc-end'>
        <svg viewBox='0 0 64 66' fill='currentColor' aria-hidden='true'>
          <path d='M30 64l1-16-17 3 2-6L1 33l5-2-2-10 10 2 3-5 7 9-4-21 7 4 5-10 5 10 7-4-4 21 7-9 3 5 10-2-2 10 5 2-15 12 2 6-17-3 1 16z' />
        </svg>
        <h2>在养育孩子这件事上，<span>我们也一直在学习。</span></h2>
        <div className='fc-actions'>
          <a className='fc-meet' href={booking}>约个时间聊聊</a>
          <a href={fees}>费用和责任</a>
        </div>
      </section>
    </main>
  )
}

function FamilyStyle () {
  return <style jsx global>{`
    .tok-family {
      --fc-gold:#98631e; --fc-rule:#c7a570; --fc-panel:#f8f3e8; --fc-end:#eef1e5;
      --fc-space:clamp(56px,5.5vw,88px); --fc-gap:clamp(40px,5.6vw,86px);
      background:var(--tb-paper); color:var(--tb-text);
      font:400 clamp(1rem,1.22vw,1.125rem)/1.88 "PingFang SC","Microsoft YaHei","Noto Sans CJK SC",sans-serif;
      overflow-wrap:break-word;
    }
    .dark .tok-family { --fc-gold:#e4bc7a; --fc-rule:#8e7955; --fc-panel:#19372c; --fc-end:#223e33; }
    .tok-family * { box-sizing:border-box; }
    .tok-family img { display:block; width:100%; height:auto; }
    .tok-family :is(h1,h2,h3,p,ul,ol,blockquote) { margin:0; padding:0; }
    .tok-family :is(h1,h2,h3) { font-family:var(--tb-serif); font-weight:700; color:var(--tb-ink); line-height:1.45; text-wrap:balance; }
    .tok-family h2 { font-size:clamp(1.75rem,2.53vw,2.375rem); letter-spacing:.03em; }
    .tok-family .fc-width { width:min(86%,1110px); margin-inline:auto; }
    .tok-family .fc-hero { position:relative; isolation:isolate; min-height:clamp(406px,38vw,740px); display:flex; align-items:center; background:#f8eddb; color:#163e2d; }
    .tok-family .fc-hero img { position:absolute; inset:0; height:100%; object-fit:cover; object-position:69% 45%; z-index:-2; }
    .tok-family .fc-hero::before {
      content:""; position:absolute; inset:0; z-index:-1;
      background:linear-gradient(90deg,rgba(255,249,235,.93),rgba(255,249,235,.78) 20%,rgba(255,249,235,.5) 35%,transparent 50%);
    }
    .tok-family .fc-copy { margin-left:7%; padding:48px 0; }
    .tok-family .fc-kicker { display:flex; align-items:center; gap:17px; color:#86501c; font:600 clamp(.875rem,1.08vw,1.04rem)/1.4 Georgia,serif; letter-spacing:.15em; text-transform:uppercase; }
    .tok-family .fc-kicker::after { content:""; width:3.5em; height:1px; background:#ac8040; }
    .tok-family h1 { color:#133b2b; font-size:clamp(2.85rem,4.9vw,5rem); line-height:1.2; margin:17px 0 clamp(20px,1.8vw,30px); letter-spacing:.04em; }
    .tok-family .fc-copy p { font:600 clamp(1.125rem,1.69vw,1.7rem)/1.72 var(--tb-serif); letter-spacing:.04em; }
    .tok-family .fc-actions { display:flex; align-items:center; gap:12px 30px; flex-wrap:wrap; margin-top:clamp(23px,2.45vw,36px); }
    .tok-family .fc-actions a { font-weight:500; font-size:1rem; display:inline-flex; align-items:center; justify-content:center; min-height:46px; color:inherit; text-decoration:underline; text-underline-offset:6px; text-decoration-color:var(--fc-rule); }
    .tok-family .fc-actions .fc-meet { color:white; background:var(--tb-primary,#164b33); padding:9px 25px; border-radius:8px; text-decoration:none; }
    .tok-family .fc-actions a:hover { text-decoration-color:currentColor; }
    .tok-family .fc-meet:hover { filter:brightness(1.14); }
    .tok-family :is(a,summary):focus-visible { outline:3px solid var(--fc-gold); outline-offset:3px; }
    .tok-family .fc-topics { padding-block:var(--fc-space); text-align:center; }
    .tok-family .fc-rule { display:flex; align-items:center; justify-content:center; gap:22px; }
    .tok-family .fc-rule::after, .tok-family .fc-rule::before { content:""; height:1px; width:clamp(32px,5vw,70px); background:var(--fc-rule); }
    .tok-family .fc-lead { margin-top:16px; text-wrap:balance; }
    .tok-family .fc-columns { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:clamp(36px,4.5vw,68px); text-align:left; margin-top:clamp(30px,3vw,48px); }
    .tok-family .fc-topic { border-block-start:1px solid var(--tb-line); }
    .tok-family .fc-topic:last-child { border-block-end:1px solid var(--tb-line); }
    .tok-family .fc-topic summary { display:grid; align-items:center; gap:17px; grid-template-columns:38px 1fr 22px; padding:25px 2px; cursor:pointer; list-style:none; }
    .tok-family summary::-webkit-details-marker { display:none; }
    .tok-family summary::marker { content:""; }
    .tok-family summary svg { color:var(--fc-gold); width:100%; }
    .tok-family summary strong { color:var(--tb-ink); font:700 clamp(1.17rem,1.54vw,1.46rem)/1.52 var(--tb-serif); letter-spacing:.03em; }
    .tok-family .fc-topic[open] summary strong, .tok-family summary:hover strong { color:var(--fc-gold); }
    .tok-family .fc-first { display:block; margin-top:5px; font-size:1rem; line-height:1.72; }
    .tok-family .fc-plus { width:20px; height:20px; position:relative; color:var(--tb-ink); }
    .tok-family .fc-plus::before, .tok-family .fc-plus::after { content:""; position:absolute; width:16px; height:2px; top:9px; left:2px; background:currentColor; }
    .tok-family .fc-plus::after { transform:rotate(90deg); }
    .tok-family details[open] .fc-plus::after { display:none; }
    .tok-family .fc-topic ul { font-size:1rem; padding:0 24px 24px 4.6em; margin-top:-8px; list-style:disc; line-height:1.8; }
    .tok-family .fc-topic li::marker { color:var(--fc-gold); }
    .tok-family .fc-topic li + li { margin-top:10px; }
    .tok-family .fc-other { margin-top:32px; font-family:var(--tb-serif); font-weight:600; text-wrap:balance; }
    .tok-family .fc-split { display:grid; grid-template-columns:1fr 1.1fr; gap:var(--fc-gap); }
    .tok-family .fc-process { padding:var(--fc-space) 0; background:var(--fc-panel); }
    .tok-family .fc-process:focus { outline:none; }
    .tok-family .fc-split h2 { margin-bottom:24px; }
    .tok-family .fc-split p + p { margin-top:14px; }
    .tok-family .fc-approach blockquote { margin-top:25px; padding-left:18px; border-left:2px solid var(--fc-rule); font:600 1.2rem/1.7 var(--tb-serif); color:var(--tb-ink); text-wrap:pretty; }
    .tok-family .fc-steps ol { list-style:none; margin-left:7px; }
    .tok-family .fc-steps li { position:relative; padding-left:29px; }
    .tok-family .fc-steps li:not(:last-child) { padding-bottom:22px; }
    .tok-family .fc-steps li:not(:last-child)::before { content:""; position:absolute; top:14px; bottom:-14px; width:1px; left:0; background:var(--fc-rule); }
    .tok-family .fc-steps li::after { content:""; position:absolute; left:-5px; top:9px; border-radius:50%; width:11px; height:11px; background:var(--fc-gold); box-shadow:0 0 0 4px var(--fc-panel); }
    .tok-family .fc-steps h3 { font-size:1.24rem; margin-bottom:4px; }
    .tok-family .fc-reading { padding-block:var(--fc-space); align-items:center; grid-template-columns:1.04fr 1fr; }
    .tok-family .fc-reading img { border-radius:3px; }
    .tok-family .fc-reading h2 { font-size:clamp(1.65rem,2.24vw,2.125rem); }
    .tok-family .fc-end { background:var(--fc-end); text-align:center; padding:clamp(48px,4.9vw,76px) 6%; }
    .tok-family .fc-end svg { display:block; color:var(--fc-gold); width:36px; margin:0 auto 14px; }
    .tok-family .fc-end h2 { font-size:clamp(1.5rem,2.14vw,2rem); }
    .tok-family .fc-end h2 span { display:inline-block; }
    .tok-family .fc-end .fc-actions { justify-content:center; }
    @media (min-width:761px) and (max-width:1070px) {
      .tok-family .fc-copy { margin-left:4.5%; }
      .tok-family .fc-hero img { object-position:59% center; }
      .tok-family .fc-hero::before { background:linear-gradient(90deg,#fff7e7eb 0%,#fff7e7ce 32%,transparent 55%); }
      .tok-family .fc-width { width:91%; }
      .tok-family .fc-topic summary { grid-template-columns:30px 1fr 18px; gap:12px; }
      .tok-family .fc-reading img { height:100%; max-height:350px; object-fit:cover; object-position:65% center; }
    }
    @media (max-width:760px) {
      .tok-family { --fc-space:42px; }
      .tok-family .fc-width { width:min(88%,535px); }
      .tok-family .fc-hero { display:block; min-height:0; }
      .tok-family .fc-hero img { position:static; height:clamp(200px,57vw,356px); object-position:89% center; }
      .tok-family .fc-hero::before { display:none; }
      .tok-family .fc-copy { position:relative; margin:0; text-align:center; background:linear-gradient(#fcf4e3,#fff9ef); padding:21px 10px 32px; }
      .tok-family .fc-copy::before { content:""; position:absolute; bottom:100%; left:0; right:0; height:30px; background:linear-gradient(transparent,#fcf4e3); }
      .tok-family .fc-kicker { font-size:.8125rem; letter-spacing:.11em; justify-content:center; gap:10px; }
      .tok-family .fc-kicker::before, .tok-family .fc-kicker::after { content:""; height:1px; width:min(7%,2.7em); background:#ac8040; }
      .tok-family h1 { font-size:clamp(2.12rem,9.4vw,3rem); margin:14px 0; }
      .tok-family h2 { font-size:clamp(1.35rem,5.8vw,1.8rem); }
      .tok-family .fc-copy p { font-size:clamp(1.05rem,4.4vw,1.25rem); }
      .tok-family .fc-actions { justify-content:center; gap:10px 21px; margin-top:21px; }
      .tok-family .fc-meet { padding-inline:18px; }
      .tok-family .fc-columns, .tok-family .fc-split { grid-template-columns:1fr; }
      .tok-family .fc-columns { gap:0; margin-top:26px; }
      .tok-family .fc-rule { gap:11px; }
      .tok-family .fc-rule::before, .tok-family .fc-rule::after { width:7%; }
      .tok-family .fc-lead { text-wrap:pretty; text-align:left; }
      .tok-family .fc-lead br { display:none; }
      .tok-family .fc-topic summary { grid-template-columns:29px 1fr 18px; gap:11px; align-items:start; padding:20px 0; }
      .tok-family .fc-topic:last-child { border-bottom:0; }
      .tok-family .fc-columns { border-bottom:1px solid var(--tb-line); }
      .tok-family .fc-plus { margin-top:4px; }
      .tok-family .fc-topic ul { padding:0 8px 22px 3.6em; margin-top:-5px; }
      .tok-family .fc-first { font-size:1rem; }
      .tok-family .fc-split h2 { margin-bottom:18px; }
      .tok-family .fc-steps li { padding-left:23px; }
      .tok-family .fc-steps h3 { font-size:1.13rem; }
      .tok-family .fc-reading { gap:26px; }
      .tok-family .fc-reading h2 { font-size:clamp(1.46rem,6vw,1.8rem); }
      .tok-family .fc-end h2 { font-size:clamp(1.32rem,5.3vw,1.7rem); }
    }
  `}</style>
}
