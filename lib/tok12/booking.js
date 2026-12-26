// Shared front end. No visitor data is written into HTML, query strings or browser storage.
const HOST = 'America/Toronto'
const API = '/api/tok12-booking'
const zones = {
  'America/Toronto': '多伦多 / 蒙特利尔', 'Asia/Shanghai': '北京 / 上海', 'Asia/Hong_Kong': '香港',
  'Asia/Taipei': '台北', 'Asia/Singapore': '新加坡', 'America/Vancouver': '温哥华',
  'America/Edmonton': '卡尔加里 / 埃德蒙顿', 'America/Winnipeg': '温尼伯',
  'America/Halifax': '哈利法克斯', 'America/St_Johns': '圣约翰斯', 'America/New_York': '纽约',
  'America/Los_Angeles': '洛杉矶', 'Europe/London': '伦敦', 'Australia/Sydney': '悉尼',
  'Asia/Tokyo': '东京', UTC: '协调世界时'
}
const fmt = (time, zone, options) => new Intl.DateTimeFormat('zh-CN', { timeZone: zone, ...options }).format(time)
const datePart = (t, z) => fmt(t, z, { month: 'long', day: 'numeric' })
const weekday = (t, z) => fmt(t, z, { weekday: 'short' })
const hm = (t, z) => fmt(t, z, { hour: '2-digit', minute: '2-digit', hourCycle: 'h23' })
function fullTime (t, z) {
  return fmt(t, z, { year: 'numeric', month: 'long', day: 'numeric', weekday: 'short' }) +
    ' ' + hm(t, z) + ' – ' + hm(t + 1200000, z)
}
function byDate (slots, zone) {
  const days = new Map()
  for (const time of slots) {
    const key = fmt(time, zone, { year: 'numeric', month: '2-digit', day: '2-digit' })
    if (!days.has(key)) days.set(key, [])
    days.get(key).push(time)
  }
  return Array.from(days.values())
}
function randomId () {
  return Array.from(crypto.getRandomValues(new Uint8Array(16)), x => x.toString(16).padStart(2, '0')).join('')
}
async function request (data) {
  const response = await fetch(API, data
    ? { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) }
    : { cache: 'no-store' })
  return await response.json()
}

const css = `
:host{display:block;background:#f6f4ed;min-height:100vh;color:#183d32;--pine:#164b33;--ink:#173c2b;--muted:#596e62;--accent:#8a571a;--rule:#dbdfd5;--cream:#f6f4ed;font:15px/1.6 "PingFang SC","Microsoft YaHei",sans-serif;letter-spacing:0;color-scheme:light;text-align:left;overflow-wrap:anywhere}
*{box-sizing:border-box} [hidden]{display:none!important}p,h1,h2,h3{margin:0}a{color:inherit;text-underline-offset:4px}
button,select,input{font:inherit;color:inherit}button,select{cursor:pointer}button{border:0;background:none;padding:0}
button:disabled{cursor:default;opacity:.48}button:focus-visible,a:focus-visible,input:focus-visible,select:focus-visible{outline:3px solid #b57930;outline-offset:3px}
.wrap{width:min(1050px,92%);margin:0 auto;padding:0 0 24px}
header,footer,.line,.next,.brand,.steps,.hero-meta,.row,.zone{display:flex;align-items:center}
header,footer,.line,.row{justify-content:space-between;gap:12px}
header{height:94px}.brand{gap:11px;text-decoration:none}.brand img{width:42px;height:42px;border-radius:50%}
.brand strong{font:bold 24px/1.05 Georgia,serif}.brand small{display:block;font:11px/1.6 Georgia,serif;letter-spacing:.16em;margin-top:3px}
.back{font-size:14px;text-decoration:none}.back:hover,.text:hover{text-decoration:underline}
.preview{margin-bottom:16px;background:#ffecbe;border:1px solid #e9ce93;border-radius:9px;color:#704511;text-align:center;padding:7px;font-size:14px}
main{display:grid;grid-template-columns:35% 65%;background:#fffefa;border-radius:23px;box-shadow:0 12px 50px #173d310c;border:1px solid #e3e2d9;overflow:hidden}
aside{display:flex;flex-direction:column;background:#173f33;color:#fffcef}
.scene{width:100%;height:213px;object-fit:cover;object-position:55% 60%;display:block}
.bio{padding:32px 31px 35px}.eyebrow{font:600 11px/1.3 Georgia,serif;letter-spacing:.18em;color:#f5ce8a}
h1,h2{font-family:Georgia,"Songti SC","Noto Serif SC","Source Han Serif SC","Noto Serif CJK SC",STZhongsong,SimSun,serif;letter-spacing:.02em}
h1{font-size:32px;line-height:1.35;margin:13px 0 16px}.hero-meta{font-weight:600;color:#fae5bf;font-size:14px;gap:11px}
.bio p{color:#e3ece4;font-size:15px;margin:22px 0 0;line-height:1.95}
.bio .sub{padding-top:20px;border-top:1px solid #ffffff35;font-size:14px;color:#d7e5de}
.content{padding:35px 41px 37px;min-width:0;display:flex;flex-direction:column;min-height:570px}
.steps{gap:10px;font-size:13px;color:var(--muted);margin-bottom:22px}.steps i{flex:1;height:1px;background:var(--rule)}
.steps b{font-weight:500}.steps b.on{font-weight:700;color:var(--pine)}.steps b.on::before{content:"";display:inline-block;width:7px;height:7px;border-radius:100%;margin:0 7px 1px 0;background:#bd8030}
h2{font-size:26px;line-height:1.48;margin-bottom:15px}h2:focus{outline:none}
.zone{gap:11px;padding:0 13px;border-radius:10px;background:#f0f3ed;white-space:nowrap;color:var(--ink);font-size:14px}
.zone select{min-width:0;flex:1;background:transparent;border:0;padding:12px 0;font-weight:600;text-overflow:ellipsis}.zone option{background:white}
.hint,.muted,footer{font-size:13px;color:var(--muted)}.hint{margin-top:8px}
h3{font-size:15px;font-weight:650;margin:21px 0 10px}
.dates,.times{display:grid;gap:9px}.dates{grid-template-columns:repeat(auto-fit,minmax(74px,1fr))}
.dates button,.times button{border:1px solid #d5dbd2;background:white;padding:11px 3px;border-radius:11px;transition:background-color .16s}
.dates button{font-size:14px;display:grid;justify-items:center;gap:2px;min-height:66px}
.dates small{font-size:12px}.dates strong{font-size:14px;white-space:nowrap}
.times{grid-template-columns:repeat(2,minmax(0,1fr))}.times button{font-size:17px;font-weight:650;letter-spacing:.01em}
.times small{display:block;font-size:12px;font-weight:400}
.dates button:hover,.times button:hover{border-color:var(--pine)}
.dates button[aria-pressed=true]{background:var(--pine);color:white;border-color:var(--pine)}
.times button[aria-pressed=true]{background:#edf5ef;border-color:var(--pine);box-shadow:0 0 0 1px var(--pine) inset}
.summary{margin:16px 0 0;padding:14px 16px;border-left:3px solid #bb8638;background:#faf5e9;border-radius:3px 9px 9px 3px;font-size:14px}
.summary strong{display:block}.summary span{display:block;margin-top:3px;font-size:13px;color:#68522f}
.row{margin-top:23px}.next{color:white;background:var(--pine);border-radius:10px;justify-content:center;gap:12px;min-height:46px;font-weight:600;padding:10px 24px;letter-spacing:.02em;white-space:nowrap}
.next:hover:not(:disabled){background:#0c3427}.text{font-size:14px;font-weight:600;color:var(--pine)}
form{margin-top:20px}.fields{display:grid;grid-template-columns:2fr 3fr;gap:14px}
form label{display:block;font-size:14px;font-weight:600}form input:not([type=checkbox]),form select{display:block;width:100%;min-width:0;background:#fff;border:1px solid #cbd5ca;border-radius:8px;padding:10px 12px;min-height:44px;font-weight:400;margin-top:5px}
.topic{margin:14px 0}.consent{display:flex;align-items:flex-start;gap:9px;font-weight:400;font-size:13px;color:var(--muted);cursor:pointer}
input[type=checkbox]{accent-color:var(--pine);width:17px;height:17px;flex-shrink:0;margin:2px 0 0}
#err{font-size:14px;color:#963a20;background:#fff0ea;padding:12px;margin:12px 0;border-radius:8px}
#done p,#status p{margin:15px 0}.tick{display:grid;place-items:center;width:54px;height:54px;border-radius:50%;font-size:30px;color:white;background:var(--pine);margin:25px 0 20px}
#status{padding:20px 0}.slot-meta{margin-top:12px}footer{margin-top:23px;flex-wrap:wrap}
@media(max-width:960px){.content{padding:30px 26px}.bio{padding:26px 24px}.dates{grid-template-columns:repeat(3,minmax(0,1fr))}.fields{grid-template-columns:1fr}}
@media(max-width:730px){.wrap{width:min(94%,540px)}header{height:73px;padding:0 5px}.brand strong{font-size:21px}.brand img{width:36px;height:36px}main{display:block;border-radius:16px}aside{display:block;position:relative;overflow:hidden}.scene{position:absolute;inset:0 0 0 auto;width:44%;height:100%;mask-image:linear-gradient(to right,transparent,#000 80%);object-position:60% 60%}.bio{padding:23px 20px;position:relative}.bio p,.bio .sub{display:none}.bio h1{font-size:26px;margin:7px 0}.hero-meta{font-size:13px;gap:7px}.content{padding:23px 18px;min-height:0}.steps{font-size:12px;margin-bottom:20px;gap:6px}h2{font-size:22px}.zone{font-size:13px}.row{gap:8px;flex-wrap:wrap}.next{padding:10px 18px}.times button{font-size:15px}.summary{padding:11px 10px;font-size:13px}.steps b.on::before{margin-right:4px}footer{justify-content:center;gap:6px}}
@media(max-width:385px){.times{grid-template-columns:1fr}.zone{padding:0 8px;gap:6px}.steps b{font-size:11px}.summary span{font-size:12px}}
`

const template = `
<div class="wrap" lang="zh-CN">
<header>
  <a class="brand" href="/"><img src="/tok12/bee.png" alt=""><strong>Tedious Bee<small>TOK12 · TORONTO</small></strong></a>
  <a class="back" href="/">← 返回首页</a>
</header>
<div class="preview" hidden>体验版 · 仅模拟预约，不会发送邮件或写入日历。请使用虚构资料。</div>
<main>
  <aside>
    <img class="scene" src="/tok12/toronto.webp" alt="">
    <div class="bio"><div class="eyebrow">TOK12 &nbsp; / &nbsp; FIRST CHAT</div>
      <h1>和我聊聊</h1>
      <div class="hero-meta">20 分钟 <span>·</span> 免费 <span>·</span> 线上交流</div>
      <p>你好，我是 Tedious Bee。选课、转学，或是孩子最近遇到的一件小事，都可以从这里聊起。</p>
      <p class="sub">第一次见面不用准备成绩单。我们先聊聊你和孩子的想法，再一起看看下一步可以做些什么。</p>
    </div>
  </aside>
  <div class="content">
    <div class="steps"><b class="on">01 选择时间</b><i></i><b>02 留下邮箱</b><i></i><b>03 预约结果</b></div>
    <div id="status" role="status"><p>正在核对多伦多的空闲时间…</p><button class="text" id="refresh" hidden>重新加载</button></div>
    <section id="choose" hidden>
      <h2 tabindex="-1">什么时候方便？</h2>
      <label class="zone">你的时区<select id="zone" aria-label="你的时区"></select></label>
      <p class="hint">日期和时间均按上方时区显示。若你正在旅行，可以手动切换。</p>
      <h3>选择日期</h3><div class="dates" aria-label="可预约日期" role="group"></div>
      <h3>选择时间</h3><div class="times" aria-label="可预约时间" role="group"></div>
      <div class="summary" aria-live="polite" hidden><strong></strong><span></span></div>
      <div class="row"><span class="muted">未来 14 天 · 提前 24 小时预约</span><button class="next" id="continue" disabled>下一步 →</button></div>
    </section>
    <section id="details" hidden>
      <h2 tabindex="-1">怎么联系你？</h2>
      <div class="summary"><strong></strong><span></span></div>
      <form>
        <div class="fields">
          <label>家长称呼<input name="name" required maxlength="40" autocomplete="name" placeholder="例如，陈女士"></label>
          <label>联系邮箱<input type="email" name="email" required maxlength="150" autocomplete="email" placeholder="name@example.com"></label>
        </div>
        <label class="topic">这次想聊什么？<select name="topic"><option>先认识一下</option><option>家庭教育</option><option>择校与转学</option><option>选课与升学规划</option><option>课外活动与兴趣</option></select></label>
        <p class="muted">确认邮件将发到上面的邮箱。我会在预约前与你确认通话方式。改期或取消，请直接回复邮件。</p>
        <input name="website" hidden tabindex="-1" aria-hidden="true" autocomplete="off">
        <label class="consent" style="margin-top:14px"><input name="consent" type="checkbox" required><span>我同意 TOK12 使用以上信息安排本次交流，通过 Google 日历和邮件处理预约。无需填写孩子的姓名或学校。</span></label>
        <div class="row"><button type="button" class="text" id="edit">← 修改时间</button><button type="submit" class="next" id="submit">确认预约 →</button></div>
      </form>
    </section>
    <section id="done" hidden>
      <div class="tick" aria-hidden="true">✓</div><h2 tabindex="-1">时间已经为你留好</h2>
      <div class="summary"><strong></strong><span></span></div>
      <p id="receipt"></p><p class="muted" id="reference"></p>
      <p>请留意邮箱和垃圾邮件文件夹。需要改期或取消，请发邮件到 <a href="mailto:hello@tok12.com">hello@tok12.com</a>，并附上预约编号。</p>
    </section>
    <p role="alert" id="err" hidden></p>
  </div>
</main>
<footer><span>TOK12 &nbsp;·&nbsp; 多伦多独立教育咨询</span><span>预约遇到困难？ <a href="mailto:hello@tok12.com">hello@tok12.com</a></span></footer>
</div>`

export function mountBooking (el, run = request, demo = false) {
  const root = el.shadowRoot || el.attachShadow({ mode: 'open' })
  root.innerHTML = '<style>' + css + '</style>' + template
  const $ = s => root.querySelector(s)
  const all = s => Array.from(root.querySelectorAll(s))
  const zone = $('#zone')
  const form = $('form')
  let disposed = false
  let slots = []
  let selected = 0
  let day = 0
  let id = ''
  let sending = false
  const detected = Intl.DateTimeFormat().resolvedOptions().timeZone || HOST
  const options = [...new Set([detected, ...Object.keys(zones), ...((Intl.supportedValuesOf && Intl.supportedValuesOf('timeZone')) || [])])]
  for (const z of options) {
    try {
      if (zones[z]) fmt(Date.now(), z, {})
      const opt = document.createElement('option')
      opt.value = z
      opt.textContent = (zones[z] ? zones[z] + ' · ' : '') + z
      zone.append(opt)
    } catch { /* Ignore time zones unavailable in this browser. */ }
  }
  zone.value = detected
  if (demo) {
    $('.preview').hidden = false
    all('header a').forEach(a => a.href = 'https://tok12.com/')
    $('#submit').textContent = '模拟预约 →'
  }
  function message (s) {
    $('#err').textContent = s
    $('#err').hidden = !s
  }
  function show (section, focus = true) {
    const sections = ['choose', 'details', 'done']
    for (const key of ['status', ...sections]) $('#' + key).hidden = key !== section
    all('.steps b').forEach((b, i) => b.classList.toggle('on', i === Math.max(0, sections.indexOf(section))))
    if (focus) $('#' + section + ' h2')?.focus()
  }
  function summary () {
    $('#continue').disabled = !selected
    $('#choose .summary').hidden = !selected
    if (!selected) return
    for (const box of all('.summary')) {
      box.querySelector('strong').textContent = (zones[zone.value]?.split(' / ')[0] || zone.value) + ' · ' + fullTime(selected, zone.value)
      box.querySelector('span').textContent = zone.value === HOST
        ? '多伦多时间 · America/Toronto'
        : '多伦多 · ' + fullTime(selected, HOST)
    }
  }
  function addButton (where, lines, active, click) {
    const b = document.createElement('button')
    b.type = 'button'
    b.setAttribute('aria-pressed', String(active))
    for (const [tag, content] of lines) {
      const e = document.createElement(tag)
      e.textContent = content
      b.append(e)
    }
    b.onclick = click
    $(where).append(b)
  }
  function renderSlots () {
    const days = byDate(slots, zone.value)
    $('.dates').replaceChildren()
    $('.times').replaceChildren()
    if (!days.length) return
    days.forEach((times, i) => {
      addButton('.dates', [['small', weekday(times[0], zone.value)], ['strong', datePart(times[0], zone.value)]], day === i, () => {
        if (day !== i) { day = i; selected = 0; id = ''; renderSlots(); all('.dates button')[i].focus() }
      })
    })
    days[day].forEach((t, i) => {
      const lines = [['span', hm(t, zone.value) + ' – ' + hm(t + 1200000, zone.value)]]
      if (zone.value !== HOST) lines.push(['small', '多伦多 ' + datePart(t, HOST) + ' ' + hm(t, HOST)])
      addButton('.times', lines, selected === t, () => {
        if (selected !== t) id = ''
        selected = t
        message('')
        all('.times button').forEach((b, j) => b.setAttribute('aria-pressed', String(i === j)))
        summary()
      })
    })
    summary()
  }
  async function load () {
    message('')
    show('status', false)
    $('#status p').textContent = '正在核对多伦多的空闲时间…'
    $('#refresh').hidden = true
    try {
      const data = await run()
      if (disposed) return
      if (!data.ok) throw new Error(data.code)
      slots = data.slots
      if (!slots.length) {
        $('#status p').textContent = '未来 14 天暂时没有空位。你可以发邮件给我，另约时间。'
        $('#refresh').hidden = false
        return
      }
      day = 0
      selected = 0
      id = ''
      renderSlots()
      show('choose', false)
    } catch (err) {
      if (disposed) return
      $('#status p').textContent = err.message === 'setup' ? '线上预约暂未开放，请邮件联系我。' : '暂时无法读取日历。请稍后再试，或通过邮件联系我。'
      $('#refresh').hidden = false
    }
  }
  zone.onchange = () => {
    const anchor = selected || byDate(slots, zone.dataset.previous || detected)[day]?.[0]
    day = Math.max(0, byDate(slots, zone.value).findIndex(times => times.includes(anchor)))
    zone.dataset.previous = zone.value
    renderSlots()
  }
  $('#refresh').onclick = load
  $('#continue').onclick = () => { if (selected) { message(''); summary(); show('details') } }
  $('#edit').onclick = () => { if (!sending) { message(''); show('choose') } }
  form.onsubmit = async e => {
    e.preventDefault()
    if (sending || !selected) return
    const f = form.elements
    const name = f.namedItem('name').value.trim()
    const email = f.namedItem('email').value.trim()
    if (!/^[\p{L}\p{M} .’'·-]{1,40}$/u.test(name) || !/\p{L}/u.test(name)) return message('请填写简短的家长称呼。')
    if (!id) id = randomId()
    const body = { id, name, email, start: selected, zone: zone.value, topic: f.namedItem('topic').selectedIndex,
      website: f.namedItem('website').value, consent: f.namedItem('consent').checked }
    message('')
    sending = true
    Array.from(f).forEach(input => { input.disabled = true })
    $('#submit').textContent = '正在确认…'
    try {
      const data = await run(body)
      if (disposed) return
      if (!data.ok) {
        if (data.code === 'busy') {
          await load()
          message('这个时段刚刚被占用或已过预约截止时间，请重新选择。')
          return
        }
        const errors = {
          invalid: '请核对称呼和电子邮箱，并确认已同意预约说明。',
          duplicate: '该邮箱已有待进行的预约。如需改期，请回复之前的确认邮件。',
          limit: '今天的预约次数已达上限，请邮件联系我。',
          mail: '发信服务暂时不可用，尚未建立预约，请稍后再试。',
          setup: '预约尚未开放，请通过邮件联系我。'
        }
        if (Object.prototype.hasOwnProperty.call(errors, data.code)) { message(errors[data.code]); return }
        throw new Error('unknown')
      }
      $('#done h2').textContent = demo ? '模拟预约完成' : '时间已经为你留好'
      $('#receipt').textContent = demo ? '这是本地演示，没有保存预约或发送邮件。' :
        (data.pending ? '预约已登记，邮件正在重试。请勿重复预约。' : '确认邮件已提交发送至 ' + email + '。我会在预约前与你确认通话方式。')
      $('#reference').textContent = '预约编号 TB-' + id.slice(0, 10).toUpperCase() + ' · ' + zone.value
      show('done')
      form.reset()
    } catch {
      if (!disposed) message('暂时无法确认结果。请先查看邮箱，或保持资料不变再次提交。请勿另选时段重复预约。查询编号 TB-' + id.slice(0, 10).toUpperCase())
    } finally {
      sending = false
      if (!disposed) {
        Array.from(f).forEach(input => { input.disabled = false })
        $('#submit').textContent = demo ? '模拟预约 →' : '确认预约 →'
      }
    }
  }
  load()
  return () => { disposed = true; root.replaceChildren() }
}
