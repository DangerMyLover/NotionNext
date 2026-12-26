/* eslint-disable react/no-unknown-property */
import React from 'react'
import { readPrices, withoutCharge } from '@/lib/tok12/prices'

const questions = [
  ['兴趣和意愿', '最近有没有一件事，即使没人提醒，孩子也愿意一再花时间去做？回头看当初定下的目标，他还期待那样的生活吗？'],
  ['能力和进步', '把几次作业、作品和成绩放在一起看。哪些难题现在能独立解决了？为了跟上课程进度，孩子付出的时间和精力有多大变化？'],
  ['计划的执行', '有些安排写在纸上很合理，放进一周的生活里却行不通。我们会和孩子一起看看，究竟是哪一步卡住了。'],
  ['风险和机会', '如果今天继续沿着原来的路走，到下次选课时会失去哪些选择？最近有没有出现值得抓住的机会？'],
  ['家庭和外部环境', '家庭可以投入的时间和预算、学校开设的课程、大学的录取要求和行业的用人需求，都可能改变原先的判断。']
]

const physics = [
  ['调整方法', '先弄清楚，难在了哪里？',
    '小宁仍然很喜欢物理。翻看几次作业后，她发现自己常常能解释原理，却在代数推导的同一步出错。',
    '先保留原来的课程，用两周时间集中练习这一步。一起找几道由浅入深的例题，再请她独立讲解一道新题。',
    '换一道题还能独立完成吗？如果解题顺利了，整周的学习负担有没有减轻？'],
  ['调整路径', '换一种选课方式，还能继续学物理吗？',
    '小宁依然向往物理研究。几门 AP 课同时进行，挤占了她钻研数学和物理的时间，整体成绩也持续下滑。',
    '逐校核对先修课和课程难度要求，考虑把部分 AP 课换成常规高中课程，争取学得更扎实、成绩更稳定。把其他有合适课程和本科研究机会的大学也列入选择。',
    '在选课截止前，确认新组合还保留哪些申请资格。入学后，再根据研究体验决定是否读博。'],
  ['调整目标', '喜欢物理，也可以喜欢另一种工作',
    '参观实验室后，小宁发现，最吸引她的是反复调试仪器。她开始好奇，有没有工作能让她每天都做这件事。',
    '找一位做仪器开发的人聊聊，再试一个小型测量项目。比较物理、工程和仪器技术等方向的课程、工作内容及培养年限。',
    '她愿意花时间排查故障、校准和记录吗？了解工作的日常之后，她最想继续尝试哪一项？'],
  ['重新规划', '如果她想过的生活也变了呢？',
    '一段时间后，小宁说，自己最期待的工作，是每天和不同的人交流，帮助别人理解复杂的问题。',
    '先把原定的读博时间表放到一边。安排一次同伴辅导和一次科普讲解，听听她的感受，再研究新的专业和职业选择。',
    '哪些体验让她愿意再来一次？原来积累的数学、推理和表达能力，在新方向上还可以怎样用？']
]
const dreams = [
  ['YouTuber', '“我想做一个有人愿意看下去的频道。”',
    '先用家里现有的设备，在四个周末里完成两条短片。从选题、写脚本到剪辑都自己试一遍，先只给信任的人看。',
    '听过观众的意见后，他愿意重新剪一遍吗？第二条短片的故事讲得更清楚了吗？也听听他最享受的是出镜、写稿，还是剪辑。',
    '如果想继续，先试着每月完成两条短片，看看能否兼顾学业。如果更喜欢幕后工作，可以试试为校内活动剪一条短片。'],
  ['职业电竞', '“我想知道，自己有没有机会打职业。”',
    '先商量好训练时段、休息和学业安排。选一项具体技巧，用一段时间的对局录像和同水平比赛记录，了解自己的起点。',
    '除了排名，还看他能否从录像里发现问题，按计划练习，与队友沟通。与相近水平的对手交手时，表现有没有稳定改善？',
    '到约定的日期再决定要不要增加投入。如果训练持续挤占睡眠或影响学业，先减量。也可以保留这份爱好，试试他感兴趣的赛事解说或战术分析。'],
  ['职业音乐家', '“我想靠演奏生活。”',
    '挑一首难度合适的作品，给自己六周时间准备一次小型演出。每周留一段录音，参加一次合奏，也向职业乐手请教工作安排。',
    '反复练习同一小节时，她能找到改进的方法吗？独奏、排练和与人合作，哪一部分让她最期待下一次？',
    '把录音和老师的反馈放在一起，讨论下一步的训练投入。如果她尤其喜欢帮同伴解决难点，也可以试着带一次分声部排练。']
]

const decisions = [
  ['继续坚持', '孩子仍然期待下一次排练，只是最近被一个难点绊住了。可以把任务拆小，一起约定什么时候再看看进展。'],
  ['换个方法', '他喜欢编程，却很难跟着教材一章章学下去。可以从给社团做一张报名表开始，遇到具体问题再补知识。'],
  ['暂时放下', '几项活动和考试撞在了一起，孩子已连续几周没有好好休息。先减轻负担，等考试结束，再由他决定是否恢复。'],
  ['重新选择', '尝试了几种不同的方式，也了解过相关职业的日常，孩子依然不想继续。可以整理已经学到的东西，把时间留给更想做的事。']
]
const steps = [
  ['回看上次的约定', '拿出上一阶段的计划，对照做过的事、作品或成绩，看看哪些顺利，哪些还没有开始。'],
  ['听孩子和家长聊近况', '孩子最想说的，和家长最关心的，可能是两件不同的事。我们愿意分别听一听。'],
  ['重新评估风险和机会', '对照原来的目标，看看哪些判断仍然成立，哪些需要新资料，哪些决定有明确的期限。'],
  ['一起调整方案', '商量哪些安排继续、减少或替换。需要时调整选课和升学路径，尽量找到合适的课程、活动和学习资料。'],
  ['约定下一次回顾', '说清接下来先做哪件事、由谁来做。等到下次见面，我们一起看哪些变化，再决定下一步。']
]
const faq = [
  ['已经有其他机构制定的规划，可以直接订阅吗？', '跟进服务只向由 TOK12 完成初始教育规划的家庭开放。当初为什么作出这些取舍，孩子当时怎么想，报告里未必写得完整。我们希望从制定第一份方案时，就参与这些讨论。'],
  ['孩子没有完成计划，跟进还有意义吗？', '当然。可以带着没做完的部分来聊。孩子在哪一步停了下来，通常比完成了几项任务更能说明下一步需要怎样调整。'],
  ['下次跟进前就要截止选课，怎么办？', '可以随时联系我们，说明需要决定的事情和截止时间，另约一次单次付费咨询，不必等到下一次例行跟进。'],
  ['能请你们每天提醒孩子、检查作业吗？', '我们在约定的跟进时间了解进展、讨论困难并提供方案。日常提醒、作业检查和打卡由家庭自行安排。孩子如有需要，可以另外商量一对一交流或软技能方面的支持。'],
  ['如果需要重新做整份规划呢？', '我们会先一起讨论原方案中哪些内容仍然适用。如果需要重新研究一个全新的方向，会先和家庭确认工作范围与费用，再决定怎样继续。']
]

function Scene ({ file, alt }) {
  return <img className='tp-scene' src={'/tok12/follow-up/' + file + '.webp'} alt={alt} width='756' height='504' loading='lazy' decoding='async' />
}

function Fold ({ rows }) {
  return (
    <div className='tp-fold'>
      {rows.map(([title, text]) => (
        <details key={title}>
          <summary>{title}<span className='tp-mark' aria-hidden='true' /></summary>
          <p>{text}</p>
        </details>
      ))}
    </div>
  )
}

function Choices ({ name, legend, rows, labels }) {
  return (
    <fieldset className={'tp-pick tp-project ' + name + '-switch'}>
      <legend>{legend}</legend>
      <div className='tp-options tp-pills'>
        {rows.map(([title], i) => (
          <label key={title}>
            <input type='radio' name={name} value={i} defaultChecked={i === 0} aria-controls={name + '-' + i} />
            <span>{title}</span>
          </label>
        ))}
      </div>
      <div className='tp-results' aria-live='polite'>
        {rows.map(([title, question, first, second, third], i) => (
          <div key={title} id={name + '-' + i}>
            <h3>{question}</h3>
            <dl>
              {[first, second, third].map((text, n) => <div key={labels[n]}><dt>{labels[n]}</dt><dd>{text}</dd></div>)}
            </dl>
          </div>
        ))}
      </div>
    </fieldset>
  )
}

export default function Tok12FollowUp ({ planning, booking, fees }) {
  const prices = readPrices()
  const consultFree = prices.consultation === 0
  const followFree = prices.one + prices.two + prices.six === 0
  return (
    <main className='tok-page tok-follow' lang='zh-CN' aria-labelledby='fu-title'>
      <FollowStyle />
      <section className='tp-hero' id='fu-home'>
        <img src='/tok12/follow-up/cover.webp' width='1983' height='793' alt='秋日湖畔，父女一边散步，一边聊着近况' />
        <div className='tp-copy'>
          <div className='tp-kicker' lang='en'>Follow-up &amp; Review</div>
          <h1 id='fu-title'>跟进和调整</h1>
          <p>让孩子有勇气去尝试，<br />也有余地去改变。</p>
          <div className='tp-actions'>
            <a className='tp-meet' href='#fu-physics'>看看调整实例</a>
            <a href='#fu-subscribe'>了解订阅方式</a>
          </div>
        </div>
      </section>
      <nav className='tp-jumps' aria-label='跟进和调整页内导航'>
        <a href='#fu-why'>跟进内容</a><a href='#fu-physics'>升学路径</a><a href='#fu-dream'>职业梦想</a><a href='#fu-process'>跟进流程</a><a href='#fu-subscribe'>订阅答疑</a>
      </nav>
      <section className='tp-width tp-center tp-pad tp-intro' id='fu-why'>
        <h2 className='tp-rule'>计划走了一段，还合适吗？</h2>
        <p>几个月前选课的时候，孩子很有把握。如今他依然喜欢物理，却每天写作业到很晚。下一学期，是再加一门有挑战的课，还是给他多留几个晚上，把真正喜欢的东西学透？</p>
        <p>我们会和孩子、家长一起回看当初做决定的理由。趁着还有选择，看看哪些值得坚持，哪些可以改变。</p>
        <div className='fu-brief'>面向已由 TOK12 完成初始教育规划的家庭。<a href='#fu-subscribe'>按学期订阅，每期六个月</a><span>{followFree && consultFree
          ? '目前是试运营阶段，跟进和单次咨询暂时免费。'
          : consultFree ? '约定跟进之外，也可以另约单次咨询。' : '约定跟进之外的咨询，按次另行收费。'}</span></div>
      </section>
      <section className='tp-width tp-split fu-attention'>
        <div>
          <Scene file='paths' alt='一条秋日林间小径在金色枫树下分成两条路' />
          <blockquote>有些调整，越早做，代价越小。趁选课还没截止，我们有时间把几种可能都想一想。</blockquote>
        </div>
        <div>
          <h2>每次跟进，我们关心什么？</h2>
          <p>有些变化能从成绩单上看出来。还有一些，得听孩子讲讲最近的生活才知道。</p>
          <Fold rows={questions} />
        </div>
      </section>
      <section className='tp-panel tp-pad' id='fu-physics'>
        <div className='tp-width'>
          <div className='tp-split tp-reverse'>
            <Scene file='physics' alt='小宁在学校的实验室里调试望远镜' />
            <div>
              <div className='tp-kicker'>升学路径 · 虚构案例</div>
              <h2>想当物理学家，<br />选课可以换个思路吗？</h2>
              <p>小宁想读物理。她原来打算在高中选几门 AP 课，申请哈佛大学的物理学本科，将来读博、做研究。</p>
              <p>一个学期过去，她投入的时间越来越多，数学和物理成绩却在下滑。一次考试说明不了多少。我们想先问问她，最近最吃力的是什么？</p>
            </div>
          </div>
          <Choices name='fu-physics' rows={physics} legend='同一个起点，四种可能的调整' labels={['新的发现', '可以怎样改', '下次再看']} />
          <p className='tp-note'>这四种选择没有先后顺序。选课要结合孩子所在学校的实际安排，也要逐一核对目标大学的要求。换课后能否提高成绩，仍需要跟进。</p>
        </div>
      </section>
      <section className='tp-width tp-pad fu-dream' id='fu-dream'>
        <div className='tp-split'>
          <Scene file='creator' alt='少年在书桌前架起相机，试着录制自己的视频' />
          <div>
            <div className='tp-kicker'>职业梦想 · 探索示例</div>
            <h2>如果孩子想走一条<br />很难的路呢？</h2>
            <p>听到孩子想当 YouTuber，做父母的或许会先想到收入、学业和将来的出路。我们也想听听孩子打算拍什么，想让谁看到，愿意为第一条片子做哪些准备。</p>
            <p>可以先和孩子商量好这段时间能投入多少精力和费用，哪些课程和生活习惯要保留，什么时候坐下来再谈。</p>
          </div>
        </div>
        <Choices name='fu-dream' rows={dreams} legend='选一个梦想，看看怎样开始' labels={['先试一试', '一起观察', '再做决定']} />
        <blockquote>我们之所以认真地为孩子考虑退路，正是为了让他能够更勇敢地向前走。</blockquote>
      </section>
      <section className='tp-tint tp-pad'>
        <div className='tp-width tp-split'>
          <div>
            <h2>坚持，还是换一条路？</h2>
            <p>“琴学了五年，孩子突然说不想学了。放弃会不会太可惜？再推一把，会不会连最后一点喜欢也磨掉了？”</p>
            <p>我们想先和孩子聊聊。上一次弹琴时觉得开心，是什么时候？从哪一天起，练琴开始变得特别难？</p>
          </div>
          <Fold rows={decisions} />
        </div>
      </section>
      <section className='tp-width tp-pad tp-split tp-top' id='fu-process'>
        <div>
          <h2>一次跟进是怎样进行的？</h2>
          <ol className='tp-steps'>{steps.map(([title, text]) => <li key={title}><h3>{title}</h3><p>{text}</p></li>)}</ol>
        </div>
        <div className='tp-report'>
          <h2>谁来执行计划？</h2>
          <h3>我们定期了解进展</h3>
          <p>一起对照目标，分析困难，评估风险，提出可行的调整方案，并尽量提供相应的学习资源。</p>
          <h3>孩子和家庭安排日常执行</h3>
          <p>由孩子参与决定怎样安排时间、完成任务，家长按需要给予支持。我们不承担每天催促、检查作业或监督打卡的工作。</p>
          <h3>需要更多支持时</h3>
          <p>可以另外安排与孩子的一对一谈话，或围绕时间管理、表达与沟通等软技能开展练习。具体内容和费用另行商议。<a href='/special'>了解专项服务</a></p>
        </div>
      </section>
      <section className='tp-pad tp-panel' id='fu-subscribe'>
        <div className='tp-width'>
          <h2 className='tp-rule tp-center'>服务方式与订阅</h2>
          <div className='fu-terms'>
            <div><h3>一个学期，六个月</h3><p>按学期订阅。仅面向已经由 TOK12 完成初始教育规划的家庭。</p></div>
            <div><h3>按需要约定频率</h3><p>每学期可选 1 次、2 次或 6 次。可以在重要决定前集中回顾一次，期中和期末各谈一次，或在关键阶段每月跟进一次。</p></div>
            <div><h3>随时可以问</h3><p>您随时可以联系我们。{consultFree ? '约定次数以外，也可以另约单次咨询。' : '约定次数以外的咨询按单次另行收费。'}</p></div>
          </div>
          <div className='fu-faq'>
            <h2>家长常问的问题</h2>
            <Fold rows={faq.map(([title, text]) => [title, withoutCharge(text, consultFree)])} />
          </div>
        </div>
      </section>
      <section className='tp-pad'>
        <div className='tp-width tp-split tp-reverse'>
          <Scene file='campus' alt='背着书包的女孩独自走向阳光下的校园拱门' />
          <div>
            <h2>有一天，孩子或许<br />不再需要我们</h2>
            <p>起初，可能是家长带着一张选课表来找我们。后来，孩子会带着自己查过的资料，告诉我们他比较了哪些选择，想先试哪一条路，遇到什么情况会重新考虑。</p>
            <p>等到这些决定他都能自己做了，我们会为他高兴。</p>
            <div className='tp-actions'>
              <a className='tp-meet' href={booking}>约个时间聊聊</a>
              <a href={planning}>了解教育规划</a>
              <a href={fees}>费用和责任</a>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}

function FollowStyle () {
  return <style jsx global>{`
    main.tok-follow { --hero-pos:64% 45%; --hero-pos-s:91% center; }
    main.tok-follow .fu-brief { margin-top:1.5em; font-size:1rem; color:var(--tb-gold); }
    main.tok-follow .fu-brief span { display:block; }
    main.tok-follow .fu-brief a { color:inherit; text-decoration:underline; text-underline-offset:5px; }
    main.tok-follow .fu-attention { padding-bottom:var(--tb-space); }
    main.tok-follow .tp-project { margin-top:clamp(36px,4vw,68px); }
    main.tok-follow .fu-physics-switch .tp-options { --cols:4; }

    main.tok-follow .fu-dream .tp-results { background:var(--tb-sage); }
    main.tok-follow .fu-dream > blockquote { margin:2em auto 0; padding:0; border:0; font-size:clamp(1.125rem,1.6vw,1.45rem); text-align:center; text-wrap:balance; }

    main.tok-follow .tp-report h3 { margin-top:1.4em; font-size:1.15em; }
    main.tok-follow .tp-report p { font-size:1rem; }
    main.tok-follow .tp-report a { color:var(--tb-ink); text-decoration:underline; text-decoration-color:var(--tb-rule); text-underline-offset:5px; }
    main.tok-follow .tp-report p + h3 { padding-top:1.2em; border-top:1px solid var(--tb-line); }

    main.tok-follow .fu-terms { display:grid; grid-template-columns:repeat(3,1fr); margin:2.5em 0 var(--tb-space); }
    main.tok-follow .fu-terms > div { padding:0 2em; }
    main.tok-follow .fu-terms > div + div { border-left:1px solid var(--tb-rule); }
    main.tok-follow .fu-terms h3 { text-align:center; }
    main.tok-follow .fu-terms p { font-size:1rem; }
    main.tok-follow .fu-faq { max-width:880px; margin:auto; }
    main.tok-follow .fu-faq h2 { margin-bottom:1em; text-align:center; }
    @media (max-width:920px) {
      main.tok-follow .fu-terms { grid-template-columns:1fr; margin-top:1em; }
      main.tok-follow .fu-terms > div { padding:1.25em 0; }
      main.tok-follow .fu-terms > div + div { border-left:0; border-top:1px solid var(--tb-line); }
      main.tok-follow .fu-terms h3 { text-align:left; }
    }
    @media (max-width:760px) {
      main.tok-follow .fu-brief a { display:block; }
    }
    @media (max-width:520px) {
      main.tok-follow .fu-physics-switch .tp-options { --cols:2; }
    }
  `}</style>
}
