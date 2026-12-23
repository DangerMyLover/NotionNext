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
      bio: '我曾在多伦多教育局从事国际学生入学工作。无论是择校、选课，还是安排课外活动，我喜欢把可行的路一条条理清，和孩子一起挑一条试试，过段时间再看看哪里需要调整。'
    },
    {
      image: 'family',
      alt: '负责家庭教育与教育心理的 TOK12 共同创办人',
      role: '家庭教育与教育心理',
      bio: '我拥有多伦多大学教育学硕士学位，主攻教育心理，曾在多伦多教育局担任研究员。做质性研究让我养成了一个习惯，先听孩子用自己的话讲完，再去理解这件事对他意味着什么。'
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
    <section className={'os-chapter os-width' + (reverse ? ' os-reverse' : '')}>
      <img className='os-scene' src={root + image + '.webp'} alt={alt}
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
    <main className='tok-story' lang='zh-CN' aria-labelledby='os-heading'>
      <StoryStyle />
      <section className='os-hero'>
        <img src={root + 'welcome.webp'} width='1774' height='887' alt='我们在多伦多湖畔向你挥手' />
        <div className='os-hero-in'>
          <div className='os-overline' lang='en'>OUR STORY</div>
          <h1 id='os-heading'>{story.heading}</h1>
          <p>{story.motto.map(line => <span key={line}>{line}</span>)}</p>
        </div>
      </section>

      <section className='os-intro os-width'>
        <h2 className='os-ruled'>我们是谁</h2>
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

      <section className='os-views'>
        <div className='os-width'>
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
      <section className='os-invite os-width'>
        <svg className='os-leaf' viewBox='0 0 64 66' fill='currentColor' aria-hidden='true'>
          <path d='M30 64l1-16-17 3 2-6L1 33l5-2-2-10 10 2 3-5 7 9-4-21 7 4 5-10 5 10 7-4-4 21 7-9 3 5 10-2-2 10 5 2-15 12 2 6-17-3 1 16z' />
        </svg>
        <h2>{story.invitation}</h2>
        <div className='os-links'>
          <a className='os-philosophy' href={philosophy}>了解我们的教育理念 <span aria-hidden='true'>→</span></a>
          <a className='os-meet' href={booking}>约个时间聊聊 <span aria-hidden='true'>→</span></a>
        </div>
      </section>
    </main>
  )
}

function StoryStyle () {
  return <style jsx global>{`
    .tok-story {
      --os-rule: #ccaa70;
      --os-accent: #a67026;
      --os-panel: #eff1e6;
      --os-space: clamp(50px,5.7vw,88px);
      color: var(--tb-text);
      background: var(--tb-paper);
      font: 400 clamp(16px,1.26vw,18px)/1.93 "PingFang SC","Microsoft YaHei","Noto Sans CJK SC",sans-serif;
      overflow-wrap: break-word;
    }
    .dark .tok-story {
      --os-panel: #203b2f;
      --os-rule: #827052;
      --os-accent: #e1b874;
    }
    .tok-story * { box-sizing: border-box; }
    .tok-story .os-width { width: min(86%,1080px); margin-inline: auto; }
    .tok-story img { display: block; max-width: 100%; }
    .tok-story p, .tok-story h1, .tok-story h2, .tok-story h3,
    .tok-story ul, .tok-story blockquote { margin: 0; padding: 0; }
    .tok-story :is(h1,h2,h3) {
      color: var(--tb-ink);
      font-family: var(--tb-serif);
      font-weight: 700;
      line-height: 1.4;
      text-wrap: balance;
    }
    .tok-story h2 { font-size: clamp(27px,2.65vw,39px); letter-spacing: .025em; }
    .tok-story h3 { font-size: clamp(22px,2.02vw,29px); letter-spacing: .035em; }
    .tok-story .os-hero {
      position: relative;
      isolation: isolate;
      color: #153f2d;
      background: #fdf6e7;
      min-height: clamp(420px,40vw,690px);
      display: flex;
      align-items: center;
    }
    .tok-story .os-hero img {
      position: absolute; inset: 0;
      height: 100%; width: 100%;
      object-fit: cover; object-position: 76% 24%;
      z-index: -2;
    }
    .tok-story .os-hero::before {
      content: "";
      position: absolute; inset: 0;
      background: linear-gradient(90deg,rgba(255,249,235,.98) 0%,rgba(255,249,235,.89) 18%,rgba(255,249,235,.72) 29%,rgba(255,249,235,0) 48%);
      z-index: -1;
    }
    .tok-story .os-hero-in {
      padding: 44px 0;
      margin-left: 7%;
      font-family: var(--tb-serif);
    }
    .tok-story .os-overline {
      display: flex;
      align-items: center;
      gap: 19px;
      font: 600 clamp(14px,1.28vw,19px)/1.2 Georgia,serif;
      letter-spacing: .19em;
      color: #905611;
    }
    .tok-story .os-overline::after {
      content: ""; height: 1px; width: 3.6em; background: #ae803a;
    }
    .tok-story .os-hero h1 {
      color: #133c2b;
      margin: 15px 0 clamp(21px,2vw,32px);
      font-size: clamp(50px,5.45vw,86px);
      line-height: 1.22;
      letter-spacing: .045em;
    }
    .tok-story .os-hero p {
      font-size: clamp(19px,1.8vw,31px); font-weight: 600; line-height: 1.68;
      letter-spacing: .06em; text-shadow: 0 1px 4px #fffaf0;
    }
    .tok-story .os-hero p span { display: block; }
    .tok-story .os-intro {
      text-align: center; padding: var(--os-space) 0;
      border-bottom: 1px solid var(--os-rule);
    }
    .tok-story .os-ruled {
      display: flex; align-items: center; justify-content: center;
      gap: 22px; margin-bottom: 15px;
    }
    .tok-story .os-ruled::before, .tok-story .os-ruled::after {
      content: ""; height: 1px; background: var(--os-rule); width: clamp(37px,5vw,70px);
    }
    .tok-story .os-intro > p { font-size: clamp(17px,1.48vw,21px); text-wrap: balance; }
    .tok-story .os-pair {
      display: grid; grid-template-columns: repeat(2,minmax(0,1fr));
      margin: clamp(32px,3.5vw,55px) auto 0;
    }
    .tok-story .os-pair > :nth-child(2) { border-left: 1px solid var(--tb-line); }
    .tok-story .os-pair article { padding-inline: clamp(24px,4.2vw,68px); }
    .tok-story .os-portrait {
      width: clamp(185px,18vw,248px); height: auto;
      border-radius: 50%; clip-path: circle(47.5%); margin: -6px auto 20px;
    }
    .tok-story .os-pair article p {
      margin: 14px auto 0; text-align: left; max-width: 24em;
    }
    .tok-story .os-chapter {
      display: grid; align-items: center;
      grid-template-columns: 1.08fr 1fr;
      gap: clamp(32px,4.5vw,72px);
      padding: var(--os-space) 0;
    }
    .tok-story .os-reverse { grid-template-columns: 1fr 1.08fr; }
    .tok-story .os-reverse img { order: 1; }
    .tok-story .os-scene { width: 100%; height: auto; border-radius: 3px; }
    .tok-story .os-chapter h2 { font-size: clamp(25px,2.32vw,35px); margin-bottom: 19px; }
    .tok-story .os-chapter p + p { margin-top: 12px; }
    .tok-story blockquote {
      font: 600 clamp(17px,1.45vw,21px)/1.75 var(--tb-serif);
      color: var(--tb-ink); margin-top: 20px;
      border-inline-start: 2px solid var(--os-rule);
      padding-inline-start: .75em; text-wrap: pretty;
    }
    .tok-story .os-views {
      padding: clamp(44px,4.4vw,68px) 0; background: var(--os-panel);
      background-image: radial-gradient(ellipse at left top,rgba(188,159,80,.09),transparent 60%);
    }
    .tok-story .os-views h2 { text-align: center; }
    .tok-story .os-views h2 span { display: inline-block; }
    .tok-story .os-views .os-pair { max-width: 990px; }
    .tok-story .os-views .os-pair > :nth-child(2) { border-color: var(--os-rule); }
    .tok-story .os-view {
      display: flex; gap: clamp(12px,1.8vw,30px); justify-content: center;
      padding: 5px 12px;
    }
    .tok-story .os-view svg {
      flex-shrink: 0; width: clamp(38px,4.1vw,61px); height: auto;
      align-self: flex-start; color: var(--os-accent);
    }
    .tok-story .os-view h3 { margin-bottom: 12px; }
    .tok-story .os-view ul { list-style: none; }
    .tok-story .os-view li + li { margin-top: 4px; }
    .tok-story .os-invite {
      text-align: center; padding: 0 0 var(--os-space);
    }
    .tok-story .os-leaf { color: var(--os-accent); width: 36px; height: 36px; margin: 0 auto 14px; display: block; }
    .tok-story .os-invite h2 { font-size: clamp(23px,2.26vw,33px); }
    .tok-story .os-links { margin-top: 26px; display: flex; gap: 18px 34px; justify-content: center; align-items: center; flex-wrap: wrap; }
    .tok-story .os-links a { display: inline-flex; gap: 12px; align-items: center; justify-content: center; min-height: 46px; font-size: 16px; font-weight: 500; }
    .tok-story .os-philosophy { color: var(--tb-ink); text-decoration: underline; text-underline-offset: 6px; text-decoration-color: var(--os-rule); }
    .tok-story .os-philosophy:hover { color: var(--tb-gold); }
    .tok-story .os-meet { background: var(--tb-primary,#164b33); color: #fff; border-radius: 7px; padding: 10px 26px; text-decoration: none; }
    .tok-story .os-meet:hover { filter: brightness(1.14); }
    .tok-story .os-links a:focus-visible { outline: 3px solid var(--os-accent); outline-offset: 5px; }
    @media (min-width: 761px) and (max-width: 1000px) {
      .tok-story .os-width { width: 91%; }
      .tok-story .os-hero-in { margin-left: 5%; }
      .tok-story .os-hero img { object-position: 66% 25%; }
      .tok-story .os-chapter, .tok-story .os-reverse { grid-template-columns: .98fr 1.02fr; gap: 30px; }
      .tok-story .os-scene { height: 100%; max-height: 345px; object-fit: cover; }
      .tok-story .os-pair article { padding-inline: 23px; }
    }
    @media (max-width: 760px) {
      .tok-story { --os-space: 44px; }
      .tok-story .os-width { width: min(88%,540px); }
      .tok-story .os-hero { display: block; min-height: 0; }
      .tok-story .os-hero img { position: static; height: auto; width: 100%; }
      .tok-story .os-hero::before { display: none; }
      .tok-story .os-hero-in {
        position: relative; text-align: center; margin: 0; padding: 25px 16px 34px;
        background: linear-gradient(#fcf4e3,#fff9ef);
      }
      .tok-story .os-hero-in::before {
        content: ""; position: absolute; bottom: 100%; left: 0; right: 0; height: 42px;
        background: linear-gradient(transparent,#fcf4e3);
      }
      .tok-story .os-overline { justify-content: center; font-size: 12px; gap: 14px; }
      .tok-story .os-overline::before { content: ""; height: 1px; width: 3.6em; background: #ae803a; }
      .tok-story .os-hero h1 { margin: 12px 0 16px; font-size: clamp(36px,9vw,48px); }
      .tok-story .os-hero p { font-size: clamp(17px,4.4vw,20px); }
      .tok-story .os-intro > p { font-size: 16px; }
      .tok-story .os-pair, .tok-story .os-chapter { grid-template-columns: 1fr; gap: 30px; }
      .tok-story .os-pair > :nth-child(2) { border-left: 0; border-top: 1px solid var(--tb-line); padding-top: 30px; }
      .tok-story .os-pair article { padding-inline: 0; }
      .tok-story .os-pair article p { max-width: none; }
      .tok-story .os-reverse img { order: 0; }
      .tok-story .os-portrait { width: min(56vw,220px); }
      .tok-story .os-views h2 { font-size: clamp(22px,5vw,27px); }
      .tok-story .os-view { padding: 0; gap: 16px; justify-content: flex-start; }
      .tok-story .os-view svg { width: 34px; }
      .tok-story .os-views .os-pair { max-width: 340px; }
      .tok-story .os-links { flex-direction: column-reverse; gap: 10px; margin-top: 20px; }
    }
    @media (max-width: 360px) {
      .tok-story .os-view svg { display: none; }
      .tok-story .os-chapter h2, .tok-story .os-invite h2 { font-size: 21px; }
    }
  `}</style>
}
