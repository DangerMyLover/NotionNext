/* eslint-disable react/no-unknown-property */
import React from 'react'

// 时间线和案例都用原生单选框切换，折叠区使用 details。无需前端脚本或额外依赖。
const stages = [
  ['初中', 'G7–G8', '放学以后，什么事让孩子忘了看时间？', '从一个好奇的问题、一次社区活动或一个小项目开始。了解高中有哪些课程和社团，也给运动、朋友和休息留出时间。', '和孩子一起挑一件愿意试两次的事，第二次结束后聊聊还想不想去。'],
  ['高中前期', 'G9–G10', '哪一种兴趣，值得多花一个学期？', '让孩子尝试一项需要反复练习的任务。结合学校的课程安排，看看不同方向要提前准备什么，哪些决定还可以等等。', '挑两个可能的专业，和孩子对照学校的选课手册，标出需要向老师确认的先修课。'],
  ['高中后期', 'G11–G12', '拿到录取以后，孩子愿意怎样度过大学四年？', '比较专业课程、考核方式、实践机会、学费与生活成本。把申请条件、截止日期和备选路径放在一起，逐项核实。', '选两所心仪的大学，翻开大一的必修课表，找一门课试读公开讲义。'],
  ['大学前期', '适应与探索', '真正学起来，和当初想的一样吗？', '从课程体验、成绩变化和日常作息里找线索。结合专业要求和校内支持资源，讨论继续深造、调整课业负担或转向的可能。', '带着一门让自己犹豫的课，约一次学业咨询，问清不同选择会怎样影响后续课程。'],
  ['大学后期', '实习与深造', '毕业后想去的地方，还需要哪些经验？', '比较进入职场和继续读书的成本与收获。把感兴趣的岗位要求和已有作品、项目及实习经历放在一起，找出值得优先弥补的差距。', '挑三份感兴趣的招聘启事，找出反复出现的一项能力，用一个小项目练习。'],
  ['职业起步', '工作与生活', '这份工作能让自己过上期待的生活吗？', '了解日常任务、实际收入、工作地点和时间安排，也看看身边有谁可以请教、这段经历能为下一步留下哪些选择。', '记下一周中最投入和最消耗精力的工作，和一位有经验的同行讨论。']
]

const paths = [
  ['探索型规划', '还在寻找兴趣', '让孩子接触不同的人、活动和角色。从一次社团体验或社区义工开始，聊聊其中哪一刻最想再来一次。', 'M4 36Q13 23 30 11 M10 29C2 6 29 12 36 3C37 25 25 33 10 29Z M18 21l2-8M18 21l10 1'],
  ['深化型规划', '已经有了喜欢的事', '把兴趣变成一个有始有终的项目。一起找课程、排练习顺序，留出遇到困难后修改和重试的时间。', 'M4 9Q12 6 20 12Q28 6 36 9V33Q28 30 20 36Q12 30 4 33Z M20 12V36 M9 15l6 1.5 M9 21l6 1.5 M25 16.5l6-1.5M25 22.5l6-1.5'],
  ['方向型规划', '临近申请，还在犹豫', '从孩子的能力、个性和生活期待中找出几个方向，用短期体验检验判断。比较先修要求、转向成本与毕业后的选择。', 'M36 21a16 16 0 1 1-32 0 16 16 0 1 1 32 0ZM29 12l-6 12-12 6 6-12ZM17 18l6 6M20 8v2m0 22v2M7 21h2m22 0h2']
]

const careers = [
  ['工作日常与个人偏好', '以城市规划为例，孩子喜欢画地图，也愿意整理数据、读报告、听取居民的不同意见吗？我们会一起看具体岗位描述，找机会向从业者了解平常的一天。'],
  ['课程、资格与完成学业的把握', '查阅目标院校的课程手册和相关职业机构的公开要求。哪些课需要提前准备？哪些工作还要继续读书、实习或取得资格？对照孩子目前的基础，找出难点和可以获得的支持。'],
  ['收入、就业与教育成本', '结合目标地区的公开就业数据和近期招聘信息，区分起步阶段和有经验后的收入。再把学费、生活费、学习年限和放弃的工作收入放进同一份预算。'],
  ['工作时间、地点与生活方式', '有的孩子愿意为了喜欢的工作搬去另一个城市，有的孩子希望留在家人身边。我们会把通勤、出差、轮班和休息时间也纳入讨论。'],
  ['行业变化与转向的代价', '看看课程能培养哪些在其他行业也用得上的能力。假如第一条路走不通，已有学分和经验还能用在哪里？转专业或进入相近岗位，需要多花多少时间和钱？']
]

const example = [
  {
    name: '观察行为', question: '“我想弄懂，蚂蚁为什么总走同一条路？”',
    first: '选一段容易观察的蚁路，先画下路线。隔几天再去看一次，标出哪里变了，哪里没变。',
    middle: '读一篇介绍蚂蚁觅食的科普文章。把自己看到的和书里的解释分开写，再提出一个可以继续观察的问题。',
    result: '整理一页带日期的观察笔记，给家人讲讲自己的猜想，以及还有哪些地方无法确定。',
    review: '小林喜欢回到同一个地点反复观察吗？如果最享受的是画图，下一步也可以试试自然插画。'
  },
  {
    name: '分析数据', question: '“我想知道，什么时候经过的蚂蚁最多？”',
    first: '用已有的观察记录做一张表，标明日期、时段、观察时长和经过的蚂蚁数量。缺失的数据留空。',
    middle: '先学电子表格的排序和筛选，再把观察时长一致的记录画成图。挑两次差别最大的记录，看看还有哪些条件不一样。',
    result: '完成一张有标题和单位的图，写下一个有数据支持的发现，以及一个暂时回答不了的问题。',
    review: '发现异常时，他愿意回去核对原始记录吗？如果愿意，可以再试一节入门统计课，看看是否喜欢这种思考方式。'
  },
  {
    name: '讲给别人听', question: '“我想把蚂蚁搭桥的故事讲给同学听。”',
    first: '先读两篇谈行军蚁搭桥的文章。选一个最有趣的问题，记下资料出处，用自己的话写出开头。',
    middle: '画一幅示意图，把初稿交给一位没读过相关资料的同学。请对方讲讲读懂了什么、哪里还看不明白。',
    result: '根据反馈改成一篇带插图的科普短文，保留初稿和修改理由。是否公开发表，由小林自己决定。',
    review: '如果最享受的是把难懂的事讲清楚，可以尝试科学传播或教育。要是更喜欢查资料，就沿着文章中的一个问题继续读。'
  }
]

const methods = [
  ['听孩子自己讲', '先用一份简短问卷和一次谈话，了解孩子会怎样安排一个自由的下午，什么时候最有成就感，以及他向往怎样的生活。'],
  ['听家长的观察', '哪些兴趣持续了好几年？遇到困难时孩子通常怎么做？家里能投入多少时间和费用？有分歧的地方，也可以先记下来。'],
  ['一起看做过的事情', '把成绩变化、课程选择、作品、日常时间安排放到一起。孩子为什么愿意把一篇文章改五遍，往往和最后拿到的分数一样值得了解。'],
  ['用体验验证想法', '需要时借助兴趣、个性与职业偏好问卷，提出几个值得尝试的方向。再用一次访谈、一节课或一个小任务，看看实际感受与预想是否相符。']
]
const serviceSteps = [
  ['约定这次要做的决定', '选下学期的课、设计一个个人项目，或梳理未来几年的升学与职业方向。先商量这次规划覆盖多长时间、做到多细。'],
  ['分别听孩子和家长的想法', '在孩子愿意参与的前提下，给他独立表达的空间，也请家长补充家庭的期待、顾虑和现实条件。'],
  ['查资料，比较几条路', '围绕约定的目标查学校、课程、活动与职业资料，核对时间、费用和前置条件，标明仍需确认的信息。'],
  ['一起讨论初稿', '把不同选择的好处和代价摊开来谈。让孩子说说哪一项愿意试、哪一项负担太重，再据此调整。'],
  ['交付书面规划', '说明先做什么、怎样开始、何时回顾。家庭可以自行执行，日后需要时再约时间一起调整。']
]
const report = [
  ['孩子的起点', '兴趣、能力、过往经历、家庭条件，以及孩子和家长各自的期待。'],
  ['方向与取舍', '值得考虑的学校、专业与职业方向，选择依据、难点和替代路径。'],
  ['近期行动表', '具体课程、活动或项目，建议的学习顺序、每周投入、时间节点和预算。'],
  ['资料与链接', '约定范围内的课程页面、学校手册、学习资源和需要进一步核实的问题。'],
  ['回顾与调整', '哪些迹象说明值得继续，什么时候需要减量、暂停，或改走另一条路。']
]

function Scene ({ file, alt }) {
  return <img className='tp-scene' src={'/tok12/planning/' + file + '.webp'} alt={alt} width='756' height='504' loading='lazy' decoding='async' />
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

function Stages () {
  return (
    <section className='tp-width tp-pad tp-center' id='ep-stages'>
      <h2 className='tp-rule'>从初中到职业发展</h2>
      <p className='tp-sub'>可以只规划一个学期，也可以把眼光放远一些。选一个阶段，看看眼前能做什么。</p>
      <fieldset className='tp-pick ep-timeline'>
        <legend className='ep-sr'>选择成长阶段</legend>
        <div className='tp-options'>
          {stages.map(([label, time], i) => (
            <label key={label}>
              <input type='radio' name='ep-stage' value={i} defaultChecked={i === 0} aria-controls={'ep-s' + i} />
              <span><b>{label}</b><small>{time}</small></span>
            </label>
          ))}
        </div>
        <div className='tp-results' aria-live='polite'>
          {stages.map(([label, time, title, explanation, step], i) => (
            <div key={time} id={'ep-s' + i}>
              <h3>{title}</h3>
              <p>{explanation}</p>
              <p className='ep-next'><strong>可以先试试</strong>{step}</p>
            </div>
          ))}
        </div>
      </fieldset>
    </section>
  )
}

function CaseStudy () {
  return (
    <section className='tp-panel tp-pad tp-center' id='ep-case' tabIndex={-1}>
      <div className='tp-width'>
        <div className='tp-kicker'>规划示例 · 虚构案例</div>
        <h2>喜欢昆虫，<span>将来一定要学生物吗？</span></h2>
        <p className='tp-sub'>多伦多八年级的小林，放学后常蹲在路边看蚂蚁，也喜欢给同学讲自己的发现。父母愿意支持他，又担心未来的就业。我们先问了小林一个问题。</p>
        <fieldset className='tp-pick tp-project'>
          <legend>如果周末有一小时，你最想做什么？</legend>
          <div className='tp-options tp-pills'>
            {example.map((choice, i) => (
              <label key={choice.name}>
                <input type='radio' name='ep-option' value={i} defaultChecked={i === 0} aria-controls={'ep-p' + i} />
                <span>{choice.name}</span>
              </label>
            ))}
          </div>
          <div className='tp-results' aria-live='polite'>
            {example.map((choice, i) => (
              <div key={choice.name} id={'ep-p' + i}>
                <h3>{choice.question}</h3>
                <dl>
                  <div><dt>第一周</dt><dd>{choice.first}</dd></div>
                  <div><dt>第二至三周</dt><dd>{choice.middle}</dd></div>
                  <div><dt>第四周</dt><dd>{choice.result}</dd></div>
                  <div><dt>一起回顾</dt><dd>{choice.review}</dd></div>
                </dl>
              </div>
            ))}
          </div>
        </fieldset>
        <p className='tp-note'>这个月先留出每周一小时。选高中课程前，再一起查清科学、数学和写作相关课程的先修要求，给下一次选择留出余地。</p>
      </div>
    </section>
  )
}

export default function Tok12Planning ({ booking, fees, follow }) {
  return (
    <main className='tok-page tok-plan' lang='zh-CN' aria-labelledby='ep-title'>
      <PlanStyle />
      <section className='tp-hero' id='ep-home'>
        <img src='/tok12/planning/cover.webp' width='1774' height='887' alt='多伦多秋日的窗前，父子一起翻看地图和笔记，商量下一步' />
        <div className='tp-copy'>
          <div className='tp-kicker' lang='en'>Educational Planning</div>
          <h1 id='ep-title'>教育规划</h1>
          <p>我们希望孩子拥有进入理想大学的实力，<br />也拥有走出大学之后，<br />创造理想生活的能力。</p>
          <div className='tp-actions'>
            <a className='tp-meet' href={booking}>约个时间聊聊</a>
            <a href='#ep-case'>看看规划示例</a>
          </div>
        </div>
      </section>
      <nav className='tp-jumps' aria-label='教育规划页内导航'>
        <a href='#ep-paths'>规划方向</a><a href='#ep-stages'>成长阶段</a>
        <a href='#ep-career'>职业研究</a><a href='#ep-case'>规划示例</a><a href='#ep-service'>服务与报告</a>
      </nav>
      <section className='tp-width tp-pad tp-center tp-intro'>
        <h2 className='tp-rule'>进入理想大学之后呢？</h2>
        <p>作为父母，我们也期待孩子收到心仪大学的录取通知。选课、申请条件、时间安排，值得一项一项认真准备。</p>
        <p>我们还想和孩子多聊几句。翻开大一的课表，你期待上哪门课？最难的那门，你打算怎样学？毕业以后，你希望自己在哪儿工作，又想怎样度过下班后的几个小时？</p>
        <p>这些问题的答案，会影响我们今天怎样做选择。</p>
      </section>

      <div className='tp-width ep-scenes'>
        <section className='tp-split'>
          <Scene file='study' alt='少年在窗边的书桌前观察昆虫，在本子上画下细节' />
          <div>
            <h2>把喜欢的事，做得更好</h2>
            <p>申请材料里的一句“有研究经验”，背后可能是好几个周末。孩子自己提出问题，读资料，做记录，发现原来的解释站不住脚，又回头查了一遍。</p>
            <p>一次社团活动也一样。伙伴意见相左时，他怎样听取不同的意见？原来的场地用不了，他又怎样和大家重新安排？</p>
            <blockquote>这些经历所带来的成长，即使没有写进任何一份申请材料，也依然值得。</blockquote>
          </div>
        </section>
        <section className='tp-split tp-reverse'>
          <Scene file='community' alt='几位少年在社区绿地参加植树活动，一起照料小树苗' />
          <div>
            <h2>如果孩子说，<br />自己什么都不感兴趣呢？</h2>
            <p>有些事，孩子还没机会接触。有些爱好，他曾经很喜欢，后来听多了“这有什么用”，就慢慢不提了。也有时候，他只是需要歇一歇。</p>
            <p>可以从他愿意参加的一次社团活动、一次社区义工开始。活动结束后，听他聊聊认识了谁、最喜欢哪个环节，还有没有哪件事想再做一次。</p>
            <blockquote>尽早开始，是为了让孩子有更多时间探索，也有更多机会改变主意。</blockquote>
          </div>
        </section>
      </div>

      <section id='ep-paths' className='tp-tint tp-pad tp-center'>
        <div className='tp-width'>
          <h2>不同的孩子，不同的规划</h2>
          <p className='tp-sub'>同一个孩子，在不同阶段也可以换一种走法。</p>
          <div className='ep-paths'>
            {paths.map(([title, sub, text, icon]) => (
              <article key={title}>
                <svg aria-hidden='true' fill='none' viewBox='0 0 40 40' stroke='currentColor' strokeWidth='1.6' strokeLinecap='round' strokeLinejoin='round'><path d={icon} /></svg>
                <h3>{title}</h3><strong>{sub}</strong><p>{text}</p>
              </article>
            ))}
          </div>
          <p className='ep-thought'>即使暂时无法确定最终的目的地，我们依然可以认真选择下一步。</p>
        </div>
      </section>

      <Stages />

      <section className='tp-width ep-understand tp-split'>
        <div>
          <h2>我们如何认识一个孩子？</h2>
          <p>有些孩子会在问卷里勾选“不喜欢写作”，却愿意花几个晚上，给自己设计的游戏写一份说明书。我们很想知道，这两种体验有什么不同。</p>
          <p>成绩、问卷和谈话里出现的差异，都值得再多问一句。</p>
        </div>
        <Fold rows={methods} />
      </section>
      <section className='tp-width tp-split tp-pad ep-job' id='ep-career'>
        <Scene file='career' alt='学生到工作室参访，听城市规划师介绍街区模型' />
        <div>
          <h2>选择一个专业，<br />也是在了解一种可能的生活</h2>
          <p>尤其到了高中，我们会把职业研究放进升学讨论。喜欢看地图的孩子，愿意过城市规划师的一天吗？</p>
          <Fold rows={careers} />
        </div>
      </section>

      <CaseStudy />

      <div className='tp-width tp-pad tp-split tp-top' id='ep-service'>
        <section>
          <h2>一份规划是如何形成的？</h2>
          <ol className='tp-steps'>{serviceSteps.map(([label, body]) => <li key={label}><h3>{label}</h3><p>{body}</p></li>)}</ol>
        </section>
        <section className='tp-report'>
          <div className='tp-kicker' lang='en'>Your Plan</div>
          <h2>您将获得什么？</h2>
          <p>一份可以带回家、和孩子一起翻阅的书面规划。根据事先商定的范围，报告可以包括以下内容。</p>
          <Fold rows={report} />
          <p className='ep-footnote'>远期写清可能的方向，近期写到下一周可以做什么。</p>
        </section>
      </div>
      <section className='tp-tint tp-pad'>
        <div className='tp-width tp-split tp-reverse'>
          <Scene file='horizon' alt='背着书包的年轻人沿秋日小路走向开阔的湖面和远山' />
          <div>
            <h2>为未来保留更多可能</h2>
            <p>孩子可以认真走一走自己选的路。走过一段，发现和想象中不一样，也能知道自己学会了什么，还可以去哪里。</p>
            <blockquote>让今天所作的选择，为明天创造更多选择。</blockquote>
            <div className='tp-actions'>
              <a className='tp-meet' href={booking}>约个时间聊聊</a>
              <a href={fees}>费用和责任</a>
              <a href={follow}>了解跟进与调整</a>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}

function PlanStyle () {
  return <style jsx global>{`
    main.tok-plan { --hero-pos:58% 41%; --hero-pos-s:92% center; }
    main.tok-plan .ep-scenes { padding-bottom:var(--tb-space); }
    main.tok-plan .ep-scenes section + section { margin-top:var(--tb-space); }
    main.tok-plan .ep-sr { position:absolute; width:1px; height:1px; overflow:hidden; opacity:0; }

    /* 三种规划方向 */
    main.tok-plan .ep-paths { display:grid; grid-template-columns:repeat(3,1fr); margin:2.45em 0; }
    main.tok-plan .ep-paths article { padding-inline:clamp(18px,2.8vw,46px); }
    main.tok-plan .ep-paths article + article { border-left:1px solid var(--tb-rule); }
    main.tok-plan .ep-paths svg { display:block; width:43px; margin:0 auto 14px; color:var(--tb-gold); }
    main.tok-plan .ep-paths strong { display:block; margin:6px auto 13px; font-size:.94em; color:var(--tb-gold); }
    main.tok-plan .ep-paths p { text-align:left; font-size:1rem; }
    main.tok-plan .ep-thought { color:var(--tb-ink); font:600 clamp(1.125rem,1.6vw,1.45rem)/1.8 var(--tb-serif); text-wrap:balance; }

    /* 成长阶段时间线 */
    main.tok-plan .ep-timeline .tp-options { --cols:6; gap:0; }
    main.tok-plan .ep-timeline label::before { content:""; position:absolute; top:10px; height:1px; inset-inline:0; background:var(--tb-rule); }
    main.tok-plan .ep-timeline label:first-child::before { left:50%; }
    main.tok-plan .ep-timeline label:last-child::before { right:50%; }
    main.tok-plan .ep-timeline span::before { content:""; position:relative; display:block; margin:3px auto 12px; width:11px; height:11px; background:var(--tb-paper); border:2px solid var(--tb-rule); border-radius:50%; box-sizing:content-box; }
    main.tok-plan .ep-timeline small { display:block; font-size:.8125rem; }
    main.tok-plan .ep-timeline input:checked + span, main.tok-plan .ep-timeline label:hover span { color:var(--tb-gold); }
    main.tok-plan .ep-timeline input:checked + span::before { background:var(--tb-gold); border-color:var(--tb-gold); box-shadow:0 0 0 4px var(--tb-paper),0 0 0 5px var(--tb-rule); }
    main.tok-plan .ep-next { font-size:1rem; padding-top:1em; border-top:1px solid var(--tb-line); }
    main.tok-plan .ep-next strong { color:var(--tb-gold); margin-right:1em; }

    main.tok-plan .ep-understand { padding-block:var(--tb-space); border-block:1px solid var(--tb-line); }
    main.tok-plan .ep-job .tp-scene { aspect-ratio:1.1; }
    main.tok-plan .ep-footnote { margin-top:1.6em; font-size:1rem; color:var(--tb-gold); }
    @media (max-width:920px) {
      main.tok-plan .ep-paths article { padding-inline:16px; }
      main.tok-plan .ep-job .tp-scene { aspect-ratio:1.6; }
    }
    @media (max-width:760px) {
      main.tok-plan .ep-paths { grid-template-columns:1fr; gap:24px; margin:30px auto; max-width:470px; }
      main.tok-plan .ep-paths article { padding:0; }
      main.tok-plan .ep-paths article + article { border-left:0; border-top:1px solid var(--tb-line); padding-top:22px; }
      main.tok-plan .ep-paths svg { width:37px; margin-bottom:8px; }
      main.tok-plan .ep-paths strong { margin:4px auto 7px; }
      main.tok-plan .ep-timeline .tp-options { --cols:3; row-gap:18px; }
      main.tok-plan .ep-timeline label:nth-child(3)::before { right:50%; }
      main.tok-plan .ep-timeline label:nth-child(4)::before { left:50%; }
      main.tok-plan .ep-timeline span::before { margin-bottom:6px; }
      main.tok-plan .tp-panel h2 span, main.tok-plan .ep-next strong { display:block; }
    }
  `}</style>
}
