/* eslint-disable react/no-unknown-property */
import React from 'react'

// 两篇独立的第一人称短文。对话、选课情境均为举例。
const philosophy = {
  heading: '我们的理念',
  motto: ['在爱和信任的关系里', '安心探索世界', '有选择前路的自由', '也有从容面对改变的底气'],
  voices: [
    {
      id: 'mother',
      label: '妈妈的教育理念',
      portrait: 'family',
      subject: '听孩子把话说完',
      chapters: [
        {
          id: 'trust', image: 'trust', alt: '秋日的台阶上，妈妈侧过身听孩子说话',
          title: '关系先于教育',
          paragraphs: [
            '“我不想再去上画画课了。”',
            '如果孩子这样跟我说，我大概也会有些惋惜。他明明那么喜欢画画，怎么说不去就不去了？',
            '可我更想听听，他还有什么话没说完。也许他依然喜欢画画，只是每次老师把大家的画摆在一起点评，他都很紧张。也许他这一周实在太累了。',
            '我希望他知道，哪怕他说的和我期待的不一样，我也愿意听。'
          ],
          quote: '“最近上课的时候，发生了什么？”'
        },
        {
          id: 'explore', image: 'explore', alt: '孩子在溪边俯身观察倒木上长出的蕨类植物',
          title: '让成长拥有探索的空间',
          paragraphs: [
            '我愿意给孩子留一个没有安排的下午。去溪边走走，看看倒木上长出的蕨，画下两片长得不太一样的叶子。',
            '他也许会为了弄清它们的名字去翻书，找人请教，再回到溪边看一遍。我喜欢看他带着自己的问题，一点一点找到答案。哪怕这次猜错了，下次还可以再试。',
            '当然，有时他只想在溪边待一会儿。这样的下午也很好。'
          ]
        },
        {
          id: 'choose', title: '把人生的选择权交给孩子',
          paragraphs: [
            '同样是喜欢一本鸟类图鉴，有的孩子想知道候鸟怎么认路，有的孩子却想弄明白，画家怎样用几笔就画出了羽毛的光泽。',
            '如果我替他认定“你将来一定喜欢学生物”，也许就错过了他真正着迷的那一部分。我想先问问他，再让他从选一本书、一门课开始，慢慢学着自己拿主意。'
          ],
          quote: '“如果让你来做这本书，你最想负责哪一部分？”'
        }
      ]
    },
    {
      id: 'father',
      label: '爸爸的教育理念',
      portrait: 'planning',
      subject: '做父母的，先从自己做起',
      chapters: [
        {
          id: 'example', image: 'choose', alt: '爸爸和孩子并肩读一本鸟类图鉴',
          title: '爱孩子，有时要先克制自己',
          paragraphs: [
            '我理解的教育，关乎一个人怎样长大，怎样看待世界、看待人生，怎样判断什么值得珍惜，最终养成怎样的品格。',
            '做父亲，我最重要的责任是无条件地爱孩子。对我来说，难的是在自己生气、害怕，或者觉得丢了面子的时候，克制住那些可能伤害他的话和举动。',
            '我希望孩子做错了事能承认。可要是我冤枉了他，我能不能放下面子，认真跟他说一句“对不起”？他每天都在看我怎么做。'
          ]
        },
        {
          id: 'friendship', title: '我也想做孩子的朋友',
          paragraphs: [
            '我当然希望家里有经济保障。可有时我也得问问自己，多挣一点钱，究竟是家里确实需要，还是我自己总觉得不够安全？为了让自己安心一些，我又放弃了多少和孩子相处的时间？',
            '我想和他有一份友谊。他兴冲冲地拿来一本鸟类图鉴，我愿意挪个位置，让他坐到我身边，听他讲那只鸟究竟有多有趣。哪怕这件事跟功课、升学、将来的职业都没有关系。'
          ]
        },
        {
          id: 'fear', title: '别让我的担心替他做决定',
          paragraphs: [
            '我最怕有一天，孩子想画画，我担心他将来靠什么生活。他想研究昆虫，我又担心他以后找不到工作。等他说“我对什么都没兴趣”的时候，我正好把自己早就看好的那条路推荐给他。',
            '如果每一次好奇都被我挡了回去，他又怎么有机会知道自己喜欢什么、擅长什么，想过怎样的生活？'
          ]
        },
        {
          id: 'change', image: 'change', alt: '背着书包的孩子站在湖边的岔路口，望向远处的城市',
          title: '为未来保留更多可能',
          paragraphs: [
            '教育规划的起点，是帮孩子了解自己。我会先问他：“如果可以自己安排，将来你想怎么过平常的一天？”一份规划好不好，要看照着它走，他能不能一步步过上自己想过的生活。',
            '假如他想靠画画谋生，又喜欢观察自然，我会陪他试着为一篇科普文章配图。交稿有期限，画完还要按别人的意见改。他喜欢这样的工作吗？这样的收入和作息，能支持他想过的生活吗？',
            '如果他想继续，我们就一起查需要学什么、费用能否承担。要是他也想保留将来读生物专业的选择，就提前核对先修课和选课期限，约好学期结束时再看一次。'
          ],
          quote: '我希望他有机会认真走一走自己选的路，也有退路。'
        }
      ]
    }
  ],
  closing: {
    title: '那么，什么是好的教育？',
    paragraphs: [
      '等孩子长大了，我们希望他身心健康，有自己热爱的事，有能说心里话的人。他能照顾好自己的生活，遇到难题时，愿意想办法，也知道什么时候可以向别人求助。',
      '他慢慢知道自己是谁，想过怎样的生活，并愿意为此努力。'
    ],
    last: '哪怕他走的路和我们当初想的很不一样，我们依然欣赏他。'
  }
}

const root = '/tok12/philosophy/'

function Voice ({ voice }) {
  return (
    <article className={'ph-voice ph-' + voice.id} id={'ph-' + voice.id}
      tabIndex={-1} aria-labelledby={'ph-title-' + voice.id}>
      <div className='ph-width'>
        <h2 id={'ph-title-' + voice.id}>{voice.label}</h2>
        {voice.chapters.map(chapter => (
          <section key={chapter.id} id={'ph-' + chapter.id}
            className={chapter.image ? 'ph-row' : 'ph-essay'}>
            {chapter.image && (
              <img src={root + chapter.image + '.webp'} alt={chapter.alt} width='756' height='504'
                decoding='async' loading={chapter.id === 'trust' ? 'eager' : 'lazy'} />
            )}
            <div>
              <h3>{chapter.title}</h3>
              {chapter.paragraphs.map(line => <p key={line}>{line}</p>)}
              {chapter.quote && <blockquote>{chapter.quote}</blockquote>}
            </div>
          </section>
        ))}
      </div>
    </article>
  )
}

export default function Tok12Philosophy ({ story, booking }) {
  const { heading, motto, voices, closing } = philosophy
  return (
    <main className='tok-philosophy' lang='zh-CN' aria-labelledby='ph-heading'>
      <PhilosophyStyle />
      <section className='ph-hero'>
        <img src={root + 'lakeside.webp'} width='1983' height='793' alt='多伦多湖畔，孩子沿着枫树下的小路走在父母前面' />
        <div className='ph-copy'>
          <div className='ph-en' lang='en'>Our Philosophy</div>
          <h1 id='ph-heading'>{heading}</h1>
          <p>{motto.map(line => <span key={line}>{line}</span>)}</p>
        </div>
      </section>
      <nav className='ph-guide' aria-label='两位作者的教育理念'>
        <div className='ph-width'>
          {voices.map(voice => (
            <a key={voice.id} href={'#ph-' + voice.id}>
              <img src={'/tok12/story/' + voice.portrait + '.webp'} width='600' height='600' alt='' />
              <span>
                <strong>{voice.label}</strong>
                <small>{voice.subject}</small>
              </span>
            </a>
          ))}
        </div>
      </nav>
      {voices.map(voice => <Voice key={voice.id} voice={voice} />)}
      <section className='ph-finish'>
        <svg viewBox='0 0 64 66' fill='currentColor' aria-hidden='true'>
          <path d='M30 64l1-16-17 3 2-6L1 33l5-2-2-10 10 2 3-5 7 9-4-21 7 4 5-10 5 10 7-4-4 21 7-9 3 5 10-2-2 10 5 2-15 12 2 6-17-3 1 16z' />
        </svg>
        <h2>{closing.title}</h2>
        {closing.paragraphs.map(line => <p key={line}>{line}</p>)}
        <p className='ph-last'>{closing.last}</p>
        <div className='ph-links'>
          <a href={story}>读读我们的故事</a>
          <a className='ph-meet' href={booking}>约个时间聊聊</a>
        </div>
      </section>
    </main>
  )
}

function PhilosophyStyle () {
  return <style jsx global>{`
    .tok-philosophy {
      --ph-rule:#d4bc8f; --ph-gold:#915c1d; --ph-band:#f9f4e9; --ph-end:#eef1e6;
      --ph-space:clamp(48px,5vw,82px);
      color:var(--tb-text); background:var(--tb-paper);
      font:400 clamp(1rem,1.25vw,1.125rem)/1.93 "PingFang SC","Microsoft YaHei","Noto Sans CJK SC",sans-serif;
      overflow-wrap:break-word;
    }
    .dark .tok-philosophy { --ph-gold:#e1bb80; --ph-rule:#806c52; --ph-end:#203b2f; --ph-band:#183528; }
    .tok-philosophy * { box-sizing:border-box; }
    .tok-philosophy img { display:block; max-width:100%; }
    .tok-philosophy :is(h1,h2,h3,p,blockquote) { padding:0; margin:0; }
    .tok-philosophy .ph-width { width:min(86%,1100px); margin-inline:auto; }
    .tok-philosophy :is(h1,h2,h3) { color:var(--tb-ink); font:700 clamp(1.58rem,2.33vw,2.125rem)/1.4 var(--tb-serif); letter-spacing:.02em; text-wrap:balance; }
    .tok-philosophy .ph-hero { background:#fdf6e7; position:relative; isolation:isolate; display:flex; align-items:center; min-height:clamp(408px,40vw,790px); }
    .tok-philosophy .ph-hero img { position:absolute; inset:0; width:100%; height:100%; object-fit:cover; object-position:64% 54%; z-index:-2; }
    .tok-philosophy .ph-hero::before {
      content:""; position:absolute; inset:0; z-index:-1;
      background:linear-gradient(90deg,rgba(255,249,235,.93),rgba(255,249,235,.79) 20%,rgba(255,249,235,.52) 32%,rgba(255,249,235,0) 50%);
    }
    .tok-philosophy .ph-copy { margin-left:7%; padding:44px 0; font-family:var(--tb-serif); color:#153f2d; }
    .tok-philosophy .ph-en { display:flex; gap:15px; align-items:center; font:600 .8125rem/1.5 Georgia,serif; color:var(--ph-gold); text-transform:uppercase; letter-spacing:.15em; }
    .tok-philosophy .ph-en::after { content:""; display:block; height:1px; width:3.4em; background:currentColor; opacity:.66; }
    .tok-philosophy .ph-copy .ph-en { font-size:clamp(.875rem,1.14vw,1.1rem); color:#88521a; letter-spacing:.19em; }
    .tok-philosophy h1 { color:#133c2b; margin:15px 0 clamp(21px,2vw,32px); font-size:clamp(3.1rem,5.45vw,5.375rem); line-height:1.22; letter-spacing:.045em; }
    .tok-philosophy .ph-copy p { font-size:clamp(1.16rem,1.8vw,1.94rem); font-weight:600; line-height:1.71; letter-spacing:.065em; text-shadow:0 1px 4px #fffaf0; }
    .tok-philosophy .ph-copy span { display:block; }
    .tok-philosophy .ph-guide { background:var(--ph-band); border-block:1px solid var(--tb-line); }
    .tok-philosophy .ph-guide .ph-width { display:grid; grid-template-columns:1fr 1fr; padding-block:clamp(18px,2vw,34px); }
    .tok-philosophy .ph-guide a {
      display:flex; align-items:center; justify-content:center; gap:clamp(14px,1.8vw,28px);
      text-decoration:none; color:var(--tb-ink);
    }
    .tok-philosophy .ph-guide a + a { border-left:1px solid var(--ph-rule); }
    .tok-philosophy .ph-guide img { width:clamp(86px,7.8vw,116px); height:auto; clip-path:circle(47.5%); }
    .tok-philosophy .ph-guide strong {
      display:block; font:700 clamp(1.25rem,1.72vw,1.63rem)/1.5 var(--tb-serif);
      letter-spacing:.045em; text-decoration:underline; text-decoration-color:var(--ph-rule);
      text-underline-offset:6px; text-decoration-thickness:1px;
    }
    .tok-philosophy .ph-guide small { display:block; margin-top:10px; font-size:clamp(.94rem,1.16vw,1.08rem); line-height:1.55; color:var(--tb-text); }
    .tok-philosophy .ph-guide a:hover strong, .tok-philosophy .ph-links a:first-child:hover { color:var(--ph-gold); text-decoration-color:currentColor; }
    .tok-philosophy .ph-voice { padding-block:var(--ph-space); }
    .tok-philosophy .ph-voice:focus { outline:none; }
    .tok-philosophy .ph-father { background:var(--ph-band); }
    .tok-philosophy .ph-voice h2 {
      font-size:clamp(1.85rem,2.7vw,2.55rem); text-align:center;
      display:flex; align-items:center; justify-content:center; gap:22px;
    }
    .tok-philosophy .ph-voice h2::before, .tok-philosophy .ph-voice h2::after {
      content:""; height:1px; background:var(--ph-rule); width:clamp(36px,5.2vw,76px);
    }
    .tok-philosophy .ph-voice h3 { font-size:clamp(1.5rem,2.04vw,1.93rem); margin:0 0 17px; }
    .tok-philosophy .ph-voice section { margin-top:clamp(40px,4.2vw,66px); scroll-margin-top:32px; }
    .tok-philosophy .ph-row { display:grid; align-items:center; grid-template-columns:1fr 1.05fr; gap:clamp(32px,4.5vw,66px); }
    .tok-philosophy #ph-explore, .tok-philosophy #ph-example { grid-template-columns:1.05fr 1fr; }
    .tok-philosophy #ph-explore img, .tok-philosophy #ph-example img { order:1; }
    .tok-philosophy .ph-row img { width:100%; height:auto; border-radius:3px; }
    .tok-philosophy .ph-voice .ph-essay { max-width:42em; margin-inline:auto; }
    .tok-philosophy .ph-essay h3 { text-align:center; }
    .tok-philosophy .ph-essay:first-of-type, .tok-philosophy .ph-row + .ph-essay { padding-top:clamp(32px,3.5vw,54px); border-top:1px solid var(--ph-rule); }
    .tok-philosophy .ph-essay + .ph-essay { margin-top:32px; }
    .tok-philosophy .ph-essay + .ph-row { padding-top:clamp(38px,4vw,62px); border-top:1px solid var(--ph-rule); }
    .tok-philosophy p + p { margin-top:.7em; }
    .tok-philosophy blockquote, .tok-philosophy .ph-last { font:600 clamp(1.0625rem,1.4vw,1.3rem)/1.78 var(--tb-serif); color:var(--tb-ink); margin-top:1em; }
    .tok-philosophy blockquote { border-left:2px solid var(--ph-rule); padding-left:.72em; }
    .tok-philosophy .ph-finish { text-align:center; background:var(--ph-end); padding:var(--ph-space) 7%; }
    .tok-philosophy .ph-finish svg { color:var(--ph-gold); width:35px; margin:0 auto 12px; display:block; }
    .tok-philosophy .ph-finish h2 { margin-bottom:24px; font-size:clamp(1.6rem,2.7vw,2.45rem); }
    .tok-philosophy .ph-finish p { max-width:38em; margin-inline:auto; text-wrap:balance; }
    .tok-philosophy .ph-links { display:flex; align-items:center; justify-content:center; gap:12px 36px; margin-top:32px; }
    .tok-philosophy .ph-links a { display:inline-flex; align-items:center; min-height:46px; color:var(--tb-ink); text-decoration:underline; text-decoration-color:var(--ph-rule); text-underline-offset:6px; font-size:1rem; }
    .tok-philosophy .ph-links .ph-meet { background:var(--tb-primary,#164b33); color:white; border-radius:8px; text-decoration:none; padding:9px 28px; }
    .tok-philosophy .ph-meet:hover { filter:brightness(1.14); }
    .tok-philosophy a:focus-visible { outline:3px solid var(--ph-gold); outline-offset:3px; }
    @media (min-width:761px) and (max-width:1050px) {
      .tok-philosophy .ph-width { width:91%; }
      .tok-philosophy .ph-copy { margin-left:5%; }
      .tok-philosophy .ph-row { gap:26px; }
      .tok-philosophy .ph-row img { min-height:285px; object-fit:cover; }
      .tok-philosophy .ph-voice h3 { font-size:1.4rem; }
    }
    @media (max-width:760px) {
      .tok-philosophy { --ph-space:40px; }
      .tok-philosophy .ph-width { width:min(88%,535px); }
      .tok-philosophy .ph-hero { display:block; min-height:0; }
      .tok-philosophy .ph-hero img { position:static; height:clamp(190px,52vw,340px); object-position:82% center; }
      .tok-philosophy .ph-hero::before { display:none; }
      .tok-philosophy .ph-copy { position:relative; margin:0; padding:20px 12px 30px; text-align:center; background:linear-gradient(#fcf4e3,#fff9ef); }
      .tok-philosophy .ph-copy::before { content:""; position:absolute; bottom:100%; left:0; right:0; height:32px; background:linear-gradient(transparent,#fcf4e3); }
      .tok-philosophy .ph-copy .ph-en { justify-content:center; font-size:.8125rem; letter-spacing:.14em; gap:10px; }
      .tok-philosophy .ph-copy .ph-en::before { content:""; width:3.4em; height:1px; background:currentColor; opacity:.66; }
      .tok-philosophy h1 { margin:10px 0 14px; font-size:clamp(2.25rem,9.4vw,3rem); }
      .tok-philosophy .ph-copy p { font-size:clamp(1.0625rem,4.4vw,1.25rem); }
      .tok-philosophy .ph-guide .ph-width { width:min(98%,525px); padding:18px 0; }
      .tok-philosophy .ph-guide a { flex-direction:column; text-align:center; gap:8px; padding-inline:5px; justify-content:flex-start; }
      .tok-philosophy .ph-guide img { width:clamp(72px,20vw,96px); }
      .tok-philosophy .ph-guide strong { font-size:clamp(1rem,4.4vw,1.25rem); letter-spacing:.015em; }
      .tok-philosophy .ph-guide small { font-size:.875rem; text-wrap:balance; }
      .tok-philosophy .ph-voice h2 { font-size:clamp(1.55rem,6.4vw,1.85rem); gap:15px; }
      .tok-philosophy .ph-voice h3 { font-size:clamp(1.28rem,5.5vw,1.6rem); margin-bottom:13px; text-align:left; }
      .tok-philosophy .ph-voice section { margin-top:30px; }
      .tok-philosophy .ph-row, .tok-philosophy #ph-explore, .tok-philosophy #ph-example { grid-template-columns:1fr; gap:22px; }
      .tok-philosophy #ph-explore img, .tok-philosophy #ph-example img { order:0; }
      .tok-philosophy .ph-finish { padding-inline:6%; }
      .tok-philosophy .ph-finish p { text-align:left; text-wrap:pretty; }
      .tok-philosophy .ph-finish h2 { font-size:clamp(1.38rem,6vw,1.8rem); }
      .tok-philosophy .ph-links { flex-direction:column-reverse; margin-top:25px; gap:6px; }
    }
  `}</style>
}
