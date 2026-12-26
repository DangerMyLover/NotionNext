/* eslint-disable react/no-unknown-property */
import React from 'react'

// TOK12 /about 专用正文。下方文字可直接编辑，菜单与页脚由 LayoutBase 提供。
const story = {
  heading: '我们的故事',
  motto: ['在爱和信任的关系里', '安心探索世界', '有选择前路的自由', '也有从容面对改变的底气'],
  intro: '我们是生活在多伦多的夫妻、父母，也是各有所长的多伦多教育局教育工作者。',
  people: [
    {
      image: 'planning',
      alt: 'Tedious Bee 的秋日肖像',
      role: '教育规划与跟进',
      bio: '我曾在教育局从事国际学生录取、升学和教导工作。无论是择校、选课，还是安排课外活动，我喜欢把可行的路一条条理清，和孩子一起挑一条试试，过段时间再看看哪里需要调整。'
    },
    {
      image: 'family',
      alt: '负责家庭教育与教育心理的 TOK12 共同创办人',
      role: '家庭教育与教育心理',
      bio: '我拥有多伦多大学教育学硕士学位，主攻教育心理，曾在教育局担任研究员。做质性研究让我养成了一个习惯，先听孩子用自己的话讲完，再去理解这件事对他意味着什么。'
    }
  ],
  parents: {
    title: '成为父母，也要重新学习',
    paragraphs: [
      '我习惯解决问题。当了爸爸以后，孩子刚说起一件难事，我脑子里往往已经有了好几个办法。',
      '从妻子身上，我慢慢学会了先停一停。听孩子把话说完，问问他此刻需要什么。'
    ],
    quote: '“你想让我听你说说，还是想和我一起找个办法？”'
  },
  angles: [
    {
      title: '理解孩子',
      questions: ['这件事里，你最喜欢哪一部分？', '最近有没有什么让你觉得累？', '你希望我们怎么支持你？']
    },
    {
      title: '规划未来',
      questions: ['有哪些选择值得亲自试一试？', '这周可以先做哪一件小事？', '如果不合适，还有哪条路可以走？']
    }
  ],
  why: {
    title: '于是，我们创办了 TOK12',
    paragraphs: [
      '为了给孩子更多选择，很多家庭投入了大量的时间和心力。可当日程排得越来越满，孩子有时反而很难说出，自己想把时间花在哪里。',
      '无论孩子已经在加拿大上学，还是正准备来这里，我们都想先听听一家人各自的想法。陪孩子选一条想试的路，一起准备好备选方案，也约好下次坐下来，聊聊这段路走得怎么样。'
    ]
  },
  invitation: '我们也想听听你们的故事。'
}

const root = '/tok12/story/'

function Sprig () {
  return (
    <svg aria-hidden='true' viewBox='0 0 58 68' fill='currentColor'>
      <path d='M7 63 Q26 43 39 14' stroke='currentColor' strokeWidth='1.5' fill='none' />
      <path d='M37 18Q35 6 48 2Q49 12 37 18M32 28Q21 20 27 9Q35 17 32 28M31 31Q38 19 52 21Q44 33 31 31M24 41Q12 35 14 21Q25 27 24 41M21 45Q31 32 44 37Q35 47 21 45M14 54Q3 47 4 36Q14 42 14 54M10 59Q19 47 33 52Q23 62 10 59' />
    </svg>
  )
}

function Compass () {
  return (
    <svg aria-hidden='true' viewBox='0 0 64 68' fill='none' stroke='currentColor' strokeWidth='2'>
      <circle cx='32' cy='37' r='26' />
      <circle cx='32' cy='37' r='22.5' strokeWidth='1' />
      <circle cx='32' cy='6' r='4' />
      <path d='M32 16v6m0 30v6M11 37h6m30 0h6M20 25l24 24' strokeWidth='1' />
      <path d='M44 22L36 41 20 52 28 33Z' strokeWidth='1.4' />
      <path d='M44 22L36 41 28 33Z' fill='currentColor' />
    </svg>
  )
}

function Chapter ({ image, alt, section, reverse = false }) {
  return (
    <section className={'tp-split tp-pad tp-width' + (reverse ? ' tp-reverse' : '')}>
      <img className='tp-scene' src={root + image + '.webp'} alt={alt}
        loading='lazy' decoding='async' width='1200' height='800' />
      <div>
        <h2>{section.title}</h2>
        {section.paragraphs.map(line => <p key={line}>{line}</p>)}
        {section.quote && <blockquote>{section.quote}</blockquote>}
      </div>
    </section>
  )
}

export default function Tok12Story ({ philosophy, booking }) {
  return (
    <main className='tok-page tok-story' lang='zh-CN' aria-labelledby='os-heading'>
      <StoryStyle />
      <section className='tp-hero'>
        <img src={root + 'welcome.webp'} width='1774' height='887' alt='我们在多伦多湖畔向你挥手' />
        <div className='tp-copy'>
          <div className='tp-kicker' lang='en'>OUR STORY</div>
          <h1 id='os-heading'>{story.heading}</h1>
          <p>{story.motto.map(line => <span key={line}>{line}</span>)}</p>
        </div>
      </section>

      <section className='os-intro tp-pad tp-center tp-width'>
        <h2 className='tp-rule'>我们是谁</h2>
        <p>{story.intro}</p>
        <div className='os-pair'>
          {story.people.map(person => (
            <article key={person.image}>
              <img className='os-portrait' width='600' height='600' decoding='async'
                src={root + person.image + '.webp'} alt={person.alt} />
              <h3>{person.role}</h3>
              <p>{person.bio}</p>
            </article>
          ))}
        </div>
      </section>

      <Chapter section={story.parents} image='listening' alt='餐桌旁，父母放下手里的事听孩子说话' />

      <section className='os-views tp-tint'>
        <div className='tp-width'>
          <h2>两种视角，<span>一个共同的方向</span></h2>
          <div className='os-pair'>
            {story.angles.map((angle, i) => (
              <div key={angle.title} className='os-view'>
                {i === 0 ? <Sprig /> : <Compass />}
                <div>
                  <h3>{angle.title}</h3>
                  <ul>{angle.questions.map(question => <li key={question}>{question}</li>)}</ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Chapter section={story.why} image='desk' alt='窗前的两只茶杯和一本画着两条小路的笔记本' reverse />
      <section className='tp-end'>
        <svg viewBox='0 0 64 66' fill='currentColor' aria-hidden='true'>
          <path d='M30 64l1-16-17 3 2-6L1 33l5-2-2-10 10 2 3-5 7 9-4-21 7 4 5-10 5 10 7-4-4 21 7-9 3 5 10-2-2 10 5 2-15 12 2 6-17-3 1 16z' />
        </svg>
        <h2>{story.invitation}</h2>
        <div className='tp-actions'>
          <a className='tp-meet' href={booking}>约个时间聊聊</a>
          <a href={philosophy}>了解我们的教育理念</a>
        </div>
      </section>
    </main>
  )
}

function StoryStyle () {
  return <style jsx global>{`
    main.tok-story { --hero-pos:76% 24%; --hero-pos-s:80% 24%; }
    main.tok-story .os-intro { border-bottom:1px solid var(--tb-rule); }

    /* 两人介绍与两种视角 */
    main.tok-story .os-pair { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); margin:clamp(32px,3.5vw,55px) auto 0; }
    main.tok-story .os-pair > :nth-child(2) { border-left:1px solid var(--tb-line); }
    main.tok-story .os-pair article { padding-inline:clamp(24px,4.2vw,68px); }
    main.tok-story .os-portrait { width:clamp(185px,18vw,248px); margin:-6px auto 20px; border-radius:50%; clip-path:circle(47.5%); }
    main.tok-story .os-pair article p { max-width:24em; margin:14px auto 0; text-align:left; }
    main.tok-story .os-views { padding-block:clamp(44px,4.4vw,68px); }
    main.tok-story .os-views h2 { text-align:center; }
    main.tok-story .os-views h2 span { display:inline-block; }
    main.tok-story .os-views .os-pair { max-width:990px; }
    main.tok-story .os-views .os-pair > :nth-child(2) { border-color:var(--tb-rule); }
    main.tok-story .os-view { display:flex; justify-content:center; gap:clamp(12px,1.8vw,30px); padding:5px 12px; }
    main.tok-story .os-view svg { flex-shrink:0; align-self:flex-start; width:clamp(38px,4.1vw,58px); height:auto; color:var(--tb-gold); }
    main.tok-story .os-view h3 { margin-bottom:12px; }
    main.tok-story .os-view ul { list-style:none; }
    main.tok-story .os-view li + li { margin-top:4px; }
    @media (max-width:760px) {
      main.tok-story .os-intro > p { text-align:left; }
      main.tok-story .os-pair { grid-template-columns:1fr; gap:30px; }
      main.tok-story .os-pair > :nth-child(2) { padding-top:30px; border-left:0; border-top:1px solid var(--tb-line); }
      main.tok-story .os-pair article { padding-inline:0; }
      main.tok-story .os-pair article p { max-width:none; }
      main.tok-story .os-portrait { width:min(56vw,220px); }
      main.tok-story .os-view { justify-content:flex-start; gap:16px; padding:0; }
      main.tok-story .os-view svg { width:34px; }
      main.tok-story .os-views .os-pair { max-width:340px; }
    }
  `}</style>
}
