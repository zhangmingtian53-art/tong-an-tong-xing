const state = {
  child: { name: '安安', age: 6, blood: 'A型' },
  service: null,
  serviceStatus: 2,
  rating: 0,
  points: 2450,
  selectedChild: '安安'
};

const services = {
  consult: { name: '24小时儿科咨询', short: '在线图文或电话咨询', icon: 'stethoscope', quota: '本月剩余 2 次', time: '预计3分钟内响应' },
  escort: { name: '儿童急诊陪诊', short: '专业人员协助就医', icon: 'hand-heart', quota: '年度剩余 1 次', time: '预计15分钟内响应' },
  transfer: { name: '危重症转运协调', short: '专科资源调度中心', icon: 'ambulance', quota: '年度剩余 1 次', time: '预计10分钟内响应' },
  register: { name: '急诊挂号协助', short: '缩短排队与办理时间', icon: 'clipboard-pen-line', quota: '年度剩余 1 次', time: '预计10分钟内响应' }
};

const icon = (name, size = '') => `<i data-lucide="${name}"${size ? ` width="${size}" height="${size}"` : ''}></i>`;
const esc = (value) => String(value).replace(/[&<>"']/g, (m) => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' }[m]));

function nav(active) {
  const items = [
    ['home', '首页', 'house'], ['records', '记录', 'clipboard-list'], ['benefits', '权益', 'shield-check'], ['profile', '我的', 'user-round']
  ];
  return `<nav class="bottom-nav">${items.map(([id, label, ico]) => `<button class="nav-item ${active === id ? 'active' : ''}" data-route="${id}"><span>${icon(ico)}</span><span>${label}</span></button>`).join('')}</nav>`;
}

function topbar({ title = '', back = false, notification = false } = {}) {
  if (back) return `<header class="topbar"><div class="back-title"><button class="icon-btn" data-back>${icon('arrow-left')}</button><span>${title}</span></div>${notification ? `<button class="icon-btn" data-route="messages">${icon('bell')}</button>` : '<span></span>'}</header>`;
  return `<header class="topbar"><div class="user-chip"><div class="avatar">安</div><div><div class="strong">安安 · 6岁</div><div class="tiny muted">儿童档案 · 默认就诊人</div></div></div><button class="icon-btn" data-route="messages">${icon('bell')}</button></header>`;
}

function shell(content, active = '', options = {}) {
  return `<div class="phone"><div class="screen">${options.header === false ? '' : topbar(options)}<main class="content">${content}</main></div>${options.noNav ? '' : nav(active)}${options.sticky ? `<div class="sticky-action">${options.sticky}</div>` : ''}</div>`;
}

function home() {
  return shell(`
    <section>
      <h1 class="page-title">孩子现在不舒服吗？</h1>
      <p class="page-subtitle">先判断紧急程度，再选择合适的帮助</p>
    </section>
    <section class="section stack">
      <button class="btn emergency btn-block" data-action="call120">${icon('siren')} 紧急情况，立即拨打120</button>
      <button class="btn btn-outline btn-block" data-route="service/consult">${icon('stethoscope')} 咨询儿科医护</button>
      <div class="notice">如出现意识不清、呼吸困难、持续抽搐等危急情况，请立即拨打120。线上咨询、陪诊与转运协调服务不能替代120急救。</div>
    </section>
    <section class="section">
      <div class="section-head"><h2 class="section-title">当前服务</h2><span class="status-pill">进行中</span></div>
      <div class="card card-pad active-card">
        <div class="row"><div><div class="blue strong small">急诊陪诊</div><div class="strong" style="font-size:17px;margin-top:5px">刘医生 已接诊</div></div><span class="tiny muted">服务单 240716</span></div>
        <div class="row small muted" style="margin-top:12px"><span>${icon('map-pin', 15)} 上海市儿童医学中心</span><span>${icon('clock-3', 15)} 14:20</span></div>
        <div class="service-progress"><span class="active"></span><span class="active"></span><span class="active"></span><span></span><span></span><span></span></div>
        <button class="btn btn-soft btn-block" style="margin-top:14px" data-route="progress">查看实时进度</button>
      </div>
    </section>
    <section class="section">
      <div class="section-head"><h2 class="section-title">需要哪种帮助？</h2><button class="section-link" data-route="help">查看说明</button></div>
      <div class="grid-2">${Object.entries(services).map(([id, s]) => `<button class="card service-card" data-route="service/${id}"><span class="service-icon">${icon(s.icon)}</span><span><h3>${s.name}</h3><p>${s.short}</p></span></button>`).join('')}</div>
    </section>
    <section class="section"><div class="section-head"><h2 class="section-title">会员权益摘要</h2><button class="section-link" data-route="benefits">查看全部</button></div>
      <div class="card card-pad member-card"><div class="row"><div><div class="muted small">童安童行 · 年度会员</div><div class="member-price" style="margin-top:4px">权益生效中</div></div><span class="status-pill" style="background:rgba(255,255,255,.18);color:#fff">黄金会员</span></div><div class="row" style="margin-top:22px"><div><div class="muted tiny">陪诊剩余</div><strong style="font-size:24px">01 <span class="small">次</span></strong></div><div><div class="muted tiny">有效期至</div><strong>2026.12.31</strong></div></div></div>
    </section>`, 'home');
}

function formPage(type) {
  const s = services[type] || services.escort;
  const isConsult = type === 'consult';
  const isTransfer = type === 'transfer';
  const isRegister = type === 'register';
  const symptom = isTransfer ? '请描述病情、当前所在医院及需要协调的转诊信息' : isRegister ? '请描述需要协助挂号的科室与症状' : '请描述孩子的症状，如发烧时长、最高温度等';
  return shell(`<div class="stack">
    <div><h1 class="page-title" style="font-size:22px">${s.name}申请</h1><p class="page-subtitle">${s.time} · ${s.quota}</p></div>
    <section class="section" style="margin-top:8px"><div class="section-head"><h2 class="section-title">选择患儿</h2><button class="section-link" data-route="children">管理档案</button></div><div class="child-select"><button class="child-chip selected"><div class="avatar child" style="margin:auto">安</div><div class="small strong" style="margin-top:6px">安安（6岁）</div></button><button class="child-chip" data-route="child-edit"><div class="avatar child" style="margin:auto;background:#eef1f5;color:#8894a6">+</div><div class="small">添加儿童</div></button></div></section>
    <div class="field"><label>症状描述</label><textarea placeholder="${symptom}"></textarea></div>
    ${!isRegister ? `<div class="field"><label>紧急程度</label><div class="choice-grid"><button class="choice selected" data-choice="普通">${icon('clock-3',16)} 普通</button><button class="choice" data-choice="紧急">${icon('circle-alert',16)} 紧急</button></div></div>` : ''}
    ${isTransfer ? `<div class="field"><label>当前所在位置</label><input placeholder="请输入当前医院或详细地址" value="上海市儿童医学中心" /></div>` : ''}
    <div class="field"><label>目标医院 / 院区</label><button class="hospital selected" data-choice="上海儿童医学中心"><div class="row"><span class="strong">上海儿童医学中心</span><span class="status-pill" style="font-size:11px">推荐</span></div><div class="small muted" style="margin-top:6px">浦东新区 · 距离2.4km</div><div class="hospital-status">● 当前可服务 · 预计等待 15-20 分钟</div></button><button class="hospital" style="margin-top:10px" data-choice="复旦大学附属儿科医院"><div class="row"><span class="strong">复旦大学附属儿科医院</span></div><div class="small muted" style="margin-top:6px">闵行区 · 距离8.1km</div><div class="small amber" style="margin-top:7px">● 运力紧张 · 预计等待45分钟+</div></button></div>
    ${isConsult ? `<div class="field"><label>咨询方式</label><div class="choice-grid"><button class="choice selected" data-choice="图文咨询">${icon('message-circle',16)} 图文咨询</button><button class="choice" data-choice="电话咨询">${icon('phone',16)} 电话咨询</button></div></div>` : ''}
    <div class="field"><label>资料上传 <span class="muted tiny">（选填）</span></label><button class="upload" data-action="upload">${icon('camera')} <span>上传图片或检查资料</span></button></div>
    <div class="field"><label>联系人信息</label><input placeholder="联系人姓名" value="沐沐爸爸" /><input placeholder="联系电话" value="138 **** 9920" /></div>
    <div class="field"><label>备注信息 <span class="muted tiny">（选填）</span></label><textarea style="min-height:72px" placeholder="如有其他特殊要求请备注"></textarea></div>
    ${isTransfer ? `<div class="notice">本服务提供转运评估、专科通道对接和转诊协调，不替代120现场急救。车辆、诊疗等费用由相关机构按实际标准收取。</div>` : ''}
  </div>`, '', { back:true, title:s.name + '申请', noNav:true, sticky:`<div class="row"><div><div class="tiny muted">本次权益</div><div class="strong blue">${s.quota.includes('剩余') ? '使用1次免费权益' : '按次服务，明码标价'}</div></div><button class="btn btn-primary" style="min-width:148px" data-route="confirm/${type}">下一步，确认服务</button></div>` });
}

function confirmPage(type) {
  const s = services[type] || services.escort;
  const third = type === 'transfer' ? '转运车辆、救治诊疗等费用按医院标准另行结算' : '挂号费、检查费、药费等由医院按实际情况收取';
  return shell(`<div class="stack"><div><h1 class="page-title" style="font-size:22px">确认服务</h1><p class="page-subtitle">请核对信息，确认后我们会开始匹配服务人员</p></div><div class="card card-pad"><div class="row"><span class="muted">服务类型</span><strong>${s.name}</strong></div><div class="divider"></div><div class="row"><span class="muted">服务对象</span><span>安安 · 6岁</span></div><div class="row" style="margin-top:12px"><span class="muted">目标院区</span><span>上海儿童医学中心</span></div><div class="row" style="margin-top:12px"><span class="muted">预计响应</span><span class="green">${s.time.replace('预计','')}</span></div></div><div class="card card-pad"><div class="section-head" style="margin:0"><h2 class="section-title" style="font-size:16px">权益与费用</h2><span class="status-pill">费用透明</span></div><div class="benefit-row"><span>当前剩余权益</span><strong class="blue">${s.quota}</strong></div><div class="benefit-row"><span>本次扣减</span><span>1次免费权益</span></div><div class="benefit-row"><span>平台服务费</span><strong>¥0.00</strong></div><div class="benefit-row"><span>第三方费用</span><span class="small muted">按实际发生收取</span></div><div class="divider"></div><div class="row"><strong>预计支付</strong><strong class="blue" style="font-size:22px">¥0.00</strong></div></div><div class="notice">${third}。本服务不承诺插队或优先救治，紧急情况请直接拨打120。</div><label class="small muted"><input type="checkbox" checked /> 我已阅读并同意服务协议与费用说明</label></div>`, '', { back:true, title:'订单确认', noNav:true, sticky:'<button class="btn btn-primary btn-block" data-route="progress">确认并发起服务</button>' });
}

function progressPage() {
  const steps = [['待匹配','系统正在为你匹配对应院区的在岗人员'],['已接单','刘医生已接诊你的服务申请'],['前往中','服务人员正在前往院区'],['已到院','服务人员已到达目标院区'],['服务中','正在协助完成就医流程'],['待确认','请确认本次服务已完成'],['已完成','服务记录已归档']];
  const active = state.serviceStatus;
  return shell(`<div class="stack"><div class="row"><div><h1 class="page-title" style="font-size:22px;margin-bottom:3px">服务进度</h1><p class="page-subtitle">急诊陪诊 · 服务单 240716</p></div><span class="status-pill">${steps[active][0]}</span></div><div class="card card-pad"><div class="row"><div class="row-start"><div class="avatar child">刘</div><div><strong>刘医生</strong><div class="small muted">上海儿童医学中心 · 服务人员</div></div></div><button class="icon-btn" data-action="contact">${icon('phone-call')}</button></div><div class="row small muted" style="margin-top:16px"><span>${icon('map-pin',15)} 目标院区：上海儿童医学中心</span><span>${icon('clock-3',15)} 14:20</span></div></div><div class="card card-pad"><div class="section-head"><h2 class="section-title" style="font-size:16px">服务时间线</h2><span class="small muted">实时更新</span></div><div class="timeline">${steps.map((step, i) => `<div class="timeline-item ${i < active ? 'done' : ''} ${i === active ? 'active' : ''}"><div class="timeline-dot">${i < active ? icon('check',15) : i === active ? icon('circle',12) : (i+1)}</div><div><h4>${step[0]} ${i === active ? '<span class="blue tiny"> · 当前</span>' : ''}</h4><p>${i <= active ? step[1] : '等待上一节点完成'}</p>${i === active ? '<p class="blue" style="margin-top:5px">刚刚更新</p>' : ''}</div></div>`).join('')}</div></div><div class="notice">如情况出现意识不清、呼吸困难、持续抽搐等变化，请立即拨打120。</div></div>`, '', { back:true, title:'服务进度', noNav:true, sticky:`<div class="row"><button class="btn btn-outline" data-action="contact">${icon('phone')} 联系服务人员</button><button class="btn btn-soft" data-action="complete">确认服务完成</button></div>` });
}

function records() {
  return shell(`<div><h1 class="page-title" style="font-size:22px">服务记录</h1><div class="tabs"><button class="tab active">进行中</button><button class="tab">待评价</button><button class="tab">已完成</button><button class="tab">已取消</button></div><div class="section stack"><button class="card card-pad active-card" style="text-align:left" data-route="progress"><div class="row"><div><div class="blue strong small">急诊陪诊</div><div class="strong" style="margin-top:5px">刘医生 已接诊</div></div><span class="status-pill">服务中</span></div><div class="row small muted" style="margin-top:12px"><span>安安 · 6岁</span><span>上海儿童医学中心</span></div><div class="service-progress"><span class="active"></span><span class="active"></span><span class="active"></span><span></span><span></span></div></button><button class="card card-pad" style="text-align:left" data-route="record-detail"><div class="row"><div><div class="strong">24小时儿科咨询</div><div class="small muted" style="margin-top:5px">安安 · 图文咨询</div></div><span class="status-pill warn">待评价</span></div><div class="row small muted" style="margin-top:12px"><span>上海儿童医学中心</span><span>2026年7月15日</span></div><button class="btn btn-soft" style="width:100%;margin-top:12px" data-route="evaluation">去评价</button></button></div></div>`, 'records');
}

function recordDetail() { return shell(`<div class="stack"><div><h1 class="page-title" style="font-size:22px">服务详情</h1><p class="page-subtitle">24小时儿科咨询 · 服务单 240705</p></div><div class="card card-pad"><div class="row"><span class="status-pill warn">待评价</span><span class="small muted">2026年7月15日 18:42</span></div><div class="divider"></div><div class="benefit-row"><span>服务对象</span><span>安安 · 6岁</span></div><div class="benefit-row"><span>服务院区</span><span>上海儿童医学中心</span></div><div class="benefit-row"><span>服务人员</span><span>王护士</span></div><div class="benefit-row"><span>权益扣减</span><span class="blue">本月咨询 1次</span></div></div><div class="card card-pad"><h2 class="section-title" style="font-size:16px">服务凭证</h2><div class="row small muted" style="margin-top:12px"><span>服务开始</span><span>18:45</span></div><div class="row small muted" style="margin-top:9px"><span>服务结束</span><span>19:16</span></div><div class="row small muted" style="margin-top:9px"><span>服务记录</span><span>已归档</span></div></div></div>`, '', {back:true,title:'服务详情',noNav:true,sticky:'<button class="btn btn-primary btn-block" data-route="evaluation">去评价本次服务</button>'}); }

function evaluation() { return shell(`<div class="stack"><div><h1 class="page-title" style="font-size:22px">评价本次服务</h1><p class="page-subtitle">你的反馈会帮助我们持续改进服务</p></div><div class="card card-pad"><div class="row-start"><div class="avatar child">王</div><div><strong>王护士</strong><div class="small muted">24小时儿科咨询 · 2026年7月15日</div></div></div><div class="divider"></div><div class="field"><label>响应及时性</label><div class="star-row" data-stars="speed">${[1,2,3,4,5].map(i=>`<button data-star="${i}">${icon('star',27)}</button>`).join('')}</div></div><div class="field"><label>服务专业度</label><div class="star-row" data-stars="pro">${[1,2,3,4,5].map(i=>`<button data-star="${i}">${icon('star',27)}</button>`).join('')}</div></div><div class="field"><label>沟通体验</label><div class="star-row" data-stars="com">${[1,2,3,4,5].map(i=>`<button data-star="${i}">${icon('star',27)}</button>`).join('')}</div></div><div class="field"><label>补充评价 <span class="muted tiny">（选填）</span></label><textarea placeholder="说说这次服务中让你印象深刻的地方"></textarea></div><button class="upload" data-action="upload">${icon('image-plus')} 上传图片</button></div></div>`, '', {back:true,title:'服务评价',noNav:true,sticky:'<button class="btn btn-primary btn-block" data-action="submitRating">提交评价</button>'}); }

function benefits() { return shell(`<div class="stack"><div class="row"><div><h1 class="page-title" style="font-size:22px">会员权益</h1><p class="page-subtitle">365天儿童急症就医支持</p></div><button class="section-link" data-route="purchase">续费</button></div><div class="card card-pad member-card"><div class="row"><div><div class="muted small">童安童行 · 年度会员</div><div class="member-price">生效中</div></div><span class="status-pill" style="background:rgba(255,255,255,.18);color:#fff">黄 金会员</span></div><div class="row" style="margin-top:18px"><span class="muted small">有效期至 2026.12.31</span><span class="muted small">剩余 167 天</span></div></div><div class="card card-pad"><div class="section-head"><h2 class="section-title" style="font-size:16px">权益使用情况</h2><button class="section-link" data-route="benefit-detail">使用规则</button></div><div class="benefit-row"><div><strong>急诊挂号协助</strong><div class="tiny muted">年度标准权益</div></div><div class="quota">01 <span class="small">次</span></div></div><div class="benefit-row"><div><strong>儿童急诊陪诊</strong><div class="tiny muted">单次约2-4小时</div></div><div class="quota">01 <span class="small">次</span></div></div><div class="benefit-row"><div><strong>转运协调</strong><div class="tiny muted">提供专科资源对接</div></div><div class="quota">01 <span class="small">次</span></div></div><div class="benefit-row"><div><strong>24小时儿科咨询</strong><div class="tiny muted">每月免费2次</div></div><div class="quota">02 <span class="small">次</span></div></div></div><button class="card list-row" data-route="points"><span class="row-icon">${icon('coins')}</span><span><strong>零使用积分兜底</strong><small class="muted" style="display:block;margin-top:3px">全年无核销，到期自动获得360积分</small></span><span class="chev">${icon('chevron-right')}</span></button></div>`, 'benefits'); }

function benefitDetail() { return shell(`<div class="stack"><div><h1 class="page-title" style="font-size:22px">权益使用规则</h1><p class="page-subtitle">每项权益独立计算，规则清晰可查</p></div><div class="card card-pad"><div class="benefit-row"><span>急诊挂号协助</span><strong>1次/年</strong></div><div class="benefit-row"><span>儿童急诊陪诊</span><strong>1次/年</strong></div><div class="benefit-row"><span>危重症转运协调</span><strong>1次/年</strong></div><div class="benefit-row"><span>24小时儿科咨询</span><strong>2次/月</strong></div></div><div class="card card-pad"><h2 class="section-title" style="font-size:16px">重要说明</h2><ul class="small muted" style="padding-left:20px;line-height:1.9"><li>所有服务必须由家长自主发起。</li><li>超出免费次数后，可按页面展示价格购买单次服务。</li><li>挂号费、检查费、药费等第三方费用不包含在会员权益内。</li><li>本服务不替代120急救，不承诺插队或优先救治。</li></ul></div></div>`, '', {back:true,title:'权益规则',noNav:true}); }

function purchase() { return shell(`<div class="stack"><div><h1 class="page-title" style="font-size:22px">开通童安童行</h1><p class="page-subtitle">一张卡，守护孩子全年的急症就医</p></div><div class="card card-pad member-card"><div class="row"><div><div class="muted small">年度会员服务</div><div class="member-price">¥360 <span class="small">/年</span></div></div><span class="small">日均约1元</span></div><div class="divider" style="background:rgba(255,255,255,.22)"></div><div class="small">服务周期365天 · 到期可一键续费</div></div><div class="card card-pad"><h2 class="section-title" style="font-size:16px">包含权益</h2><div class="benefit-row"><span>急诊陪诊</span><span>1次/年</span></div><div class="benefit-row"><span>危重症转运协调</span><span>1次/年</span></div><div class="benefit-row"><span>24小时儿科咨询</span><span>2次/月</span></div><div class="benefit-row"><span>零使用积分兜底</span><span>360积分</span></div></div><div class="notice">会员服务不替代120急救，不承诺插队、优先救治或医疗结果。医院、120车辆、诊疗等费用按实际标准另行结算。</div><label class="small muted"><input type="checkbox" checked /> 我已阅读并同意会员服务协议与费用说明</label></div>`, '', {back:true,title:'开通会员',noNav:true,sticky:'<button class="btn btn-primary btn-block" data-action="buy">确认支付 ¥360</button>'}); }

function profile() { return shell(`<div class="stack"><div class="row"><div class="row-start"><div class="avatar">艾</div><div><h1 class="page-title" style="font-size:22px;margin:0">艾琳·范斯</h1><div class="small muted">监护人编号：TA-88291</div></div></div><button class="btn btn-outline" style="min-height:40px;padding:0 12px" data-route="settings">编辑资料</button></div><button class="card card-pad" style="text-align:left" data-route="children"><div class="row-start"><div class="avatar child">安</div><div><div class="row-start"><strong>安安（6岁）</strong><span class="status-pill" style="font-size:11px">当前就诊人</span></div><div class="small muted" style="margin-top:5px">血型：A型 · 最近就诊：2026年7月15日</div></div><span class="chev" style="margin-left:auto">${icon('chevron-right')}</span></div></button><button class="card card-pad active-card" style="text-align:left" data-route="progress"><div class="row-start"><span class="red">${icon('circle-alert')}</span><div><div class="strong">进行中的服务</div><div class="red strong" style="margin-top:4px">急诊陪诊进行中</div></div><span class="chev" style="margin-left:auto">${icon('chevron-right')}</span></div></button><div class="card list-card">${[['records','clipboard-list','服务记录'],['children','users-round','儿童档案'],['benefits','shield-check','会员权益'],['messages','bell','消息通知'],['help','headphones','客服中心'],['payments','receipt-text','账单与支付']].map(([r,i,l])=>`<button class="list-row" data-route="${r}"><span class="row-icon">${icon(i)}</span><span>${l}${l==='消息通知'?'<em class="status-pill" style="float:right;background:#fff0f0;color:#d64545;font-style:normal">3</em>':''}</span><span class="chev">${icon('chevron-right')}</span></button>`).join('')}</div><div class="small muted" style="margin:8px 4px 0">奖励与系统</div><div class="card list-card">${[['points','coins','积分中心','2,450积分'],['promotion','qr-code','推广中心',''],['settings','settings','设置','']].map(([r,i,l,extra])=>`<button class="list-row" data-route="${r}"><span class="row-icon" style="background:#f0f1f5;color:#6c7482">${icon(i)}</span><span>${l}</span>${extra?`<strong style="margin-left:auto;margin-right:8px">${extra}</strong>`:''}<span class="chev">${icon('chevron-right')}</span></button>`).join('')}</div><button class="btn btn-outline btn-block" style="color:var(--red);border-color:var(--red);margin-top:16px" data-action="logout">${icon('log-out')} 退出登录</button></div>`, 'profile'); }

function children() { return shell(`<div class="stack"><div><h1 class="page-title" style="font-size:22px">儿童档案</h1><p class="page-subtitle">完善信息有助于医护人员快速了解孩子情况</p></div><button class="card card-pad" style="text-align:left;border:2px solid var(--blue)"><div class="row-start"><div class="avatar child">安</div><div><strong>安安</strong><div class="small muted">6岁 · A型 · 当前就诊人</div><div class="tiny blue" style="margin-top:6px">会员权益绑定中</div></div><span class="chev" style="margin-left:auto">${icon('check-circle')}</span></div></button><button class="card card-pad" style="text-align:left"><div class="row-start"><div class="avatar child" style="background:#f0f2f5;color:#8894a6">沐</div><div><strong>沐沐</strong><div class="small muted">2岁 · 信息待完善</div></div><span class="chev" style="margin-left:auto">${icon('chevron-right')}</span></div></button><button class="btn btn-outline btn-block" data-route="child-edit">${icon('plus')} 添加儿童</button></div>`, '', {back:true,title:'儿童档案',noNav:true}); }

function childEdit() { return shell(`<div class="stack"><div><h1 class="page-title" style="font-size:22px">添加儿童</h1><p class="page-subtitle">仅用于服务匹配和就医协助</p></div><div class="card card-pad stack"><div class="field"><label>姓名</label><input placeholder="请输入儿童姓名" /></div><div class="choice-grid"><div class="field"><label>性别</label><select><option>请选择</option><option>男</option><option>女</option></select></div><div class="field"><label>出生日期</label><input type="date" /></div></div><div class="field"><label>血型 <span class="muted tiny">（选填）</span></label><select><option>请选择</option><option>A型</option><option>B型</option><option>O型</option><option>AB型</option></select></div><div class="field"><label>过敏史 <span class="muted tiny">（选填）</span></label><textarea style="min-height:70px" placeholder="请填写已知药物或食物过敏"></textarea></div><div class="field"><label>既往病史 <span class="muted tiny">（选填）</span></label><textarea style="min-height:70px" placeholder="请填写重要既往病史"></textarea></div><div class="field"><label>紧急联系人</label><input placeholder="姓名" /><input placeholder="联系电话" /></div></div><div class="notice">儿童档案信息将加密保存，仅在发起服务时向相关服务人员展示。</div></div>`, '', {back:true,title:'儿童档案',noNav:true,sticky:'<button class="btn btn-primary btn-block" data-action="saveChild">保存档案</button>'}); }

function messages() { return shell(`<div class="stack"><div><h1 class="page-title" style="font-size:22px">消息通知</h1><p class="page-subtitle">重要服务进展会优先提醒</p></div><div class="tabs"><button class="tab active">全部</button><button class="tab">服务通知</button><button class="tab">权益提醒</button></div><div class="card list-card"><button class="list-row" data-route="progress"><span class="row-icon" style="background:#fff0f0;color:var(--red)">${icon('siren')}</span><span><strong>服务已接单</strong><small class="muted" style="display:block;margin-top:4px">刘医生已接诊，正在前往上海儿童医学中心</small><small class="tiny muted" style="display:block;margin-top:4px">刚刚</small></span></button><button class="list-row" data-route="benefits"><span class="row-icon">${icon('shield-check')}</span><span><strong>会员权益提醒</strong><small class="muted" style="display:block;margin-top:4px">本月儿科咨询还剩2次</small><small class="tiny muted" style="display:block;margin-top:4px">昨天</small></span></button><button class="list-row"><span class="row-icon" style="background:#fff5df;color:#a76800">${icon('coins')}</span><span><strong>积分已到账</strong><small class="muted" style="display:block;margin-top:4px">你获得了10积分邀请注册奖励</small><small class="tiny muted" style="display:block;margin-top:4px">7月15日</small></span></button></div></div>`, '', {back:true,title:'消息通知',noNav:true}); }

function help() { return shell(`<div class="stack"><div><h1 class="page-title" style="font-size:22px">客服中心</h1><p class="page-subtitle">遇到问题，我们会协助你处理</p></div><div class="grid-2"><button class="card service-card" data-action="contact"><span class="service-icon">${icon('headphones')}</span><span><h3>在线客服</h3><p>工作日 9:00-22:00</p></span></button><button class="card service-card" data-action="callService"><span class="service-icon">${icon('phone')}</span><span><h3>客服电话</h3><p>400-800-1200</p></span></button></div><div class="card list-card"><button class="list-row"><span>如何判断是否拨打120</span><span class="chev">${icon('chevron-right')}</span></button><button class="list-row"><span>权益如何扣减</span><span class="chev">${icon('chevron-right')}</span></button><button class="list-row"><span>第三方费用说明</span><span class="chev">${icon('chevron-right')}</span></button><button class="list-row"><span>退款与取消规则</span><span class="chev">${icon('chevron-right')}</span></button></div><div class="notice">如出现意识不清、呼吸困难、持续抽搐等危急情况，请不要等待客服回复，立即拨打120。</div></div>`, '', {back:true,title:'客服中心',noNav:true}); }

function points() { return shell(`<div class="stack"><div class="card card-pad member-card"><div class="small muted">当前可用积分</div><div style="font-size:34px;font-weight:700;margin:6px 0">${state.points.toLocaleString()} <span class="small">积分</span></div><div class="row"><button class="btn" style="background:#fff;color:var(--blue);min-height:40px" data-route="mall">积分商城</button><button class="btn" style="border-color:rgba(255,255,255,.5);color:#fff;min-height:40px" data-action="toast" data-message="积分永久有效">积分规则</button></div></div><div class="metric-grid"><div class="metric"><span class="small muted">本月获得</span><strong>+10</strong></div><div class="metric"><span class="small muted">本月使用</span><strong>-0</strong></div></div><div class="card card-pad"><div class="section-head"><h2 class="section-title" style="font-size:16px">积分流水</h2><span class="small muted">永久有效</span></div><div class="benefit-row"><div><strong>邀请注册奖励</strong><div class="tiny muted">2026年7月15日</div></div><strong class="green">+10</strong></div><div class="benefit-row"><div><strong>年度零使用兜底</strong><div class="tiny muted">预计2026年12月31日到账</div></div><span class="small muted">待判定</span></div></div></div>`, '', {back:true,title:'积分中心',noNav:true}); }

function mall() { const products=[['儿童电子体温计','快速、准确测量体温','thermometer','2,500积分'],['家庭急救包','儿童家庭应急常备','briefcase-medical','5,200积分'],['儿童复合维生素','日常营养支持','pill','1,800积分'],['保温水杯','12小时保温','cup-soda','3,100积分'],['会员续费抵扣','可抵扣年度续费','badge-check','10,000积分'],['医用护理湿巾','无酒精、医用级洁净','package','950积分']]; return shell(`<div class="stack"><div class="row"><div><h1 class="page-title" style="font-size:22px">积分商城</h1><p class="page-subtitle">当前可用 ${state.points.toLocaleString()} 积分</p></div><button class="icon-btn" data-route="points">${icon('scroll-text')}</button></div><div class="tabs"><button class="tab active">全部商品</button><button class="tab">健康护理</button><button class="tab">家庭急救</button><button class="tab">续费抵扣</button></div><div class="product-grid">${products.map(([n,d,i,p])=>`<article class="card product"><div class="product-image">${icon(i,42)}</div><div class="product-content"><h3>${n}</h3><p>${d}</p><div class="row"><strong class="blue">${p}</strong><button class="btn btn-soft" style="min-height:34px;padding:0 9px;font-size:12px" data-action="redeem" data-product="${n}">兑换</button></div></div></article>`).join('')}</div></div>`, 'benefits', {back:true,title:'积分商城'}); }

function promotion() { return shell(`<div class="stack"><div><h1 class="page-title" style="font-size:22px">推广中心</h1><p class="page-subtitle">邀请亲友注册，可获得积分奖励</p></div><div class="card card-pad member-card"><div class="row"><div><div class="muted small">累计邀请注册</div><div class="member-price">12 <span class="small">人</span></div></div><div style="text-align:right"><div class="muted small">累计获得积分</div><strong style="font-size:22px">120</strong></div></div><button class="btn" style="background:#fff;color:var(--blue);width:100%;margin-top:18px" data-action="share">${icon('qr-code')} 生成我的推广二维码</button></div><div class="card card-pad"><div class="section-head"><h2 class="section-title" style="font-size:16px">推广规则</h2><span class="status-pill">仅一级邀请</span></div><p class="small muted" style="line-height:1.8;margin:0">每邀请1名新用户完成注册，可获得10积分。仅支持一级直接邀请关系，不支持多级分销。医护人员推广关系仅用于后台业绩统计。</p></div><div class="card list-card"><button class="list-row"><span>已邀请用户</span><strong style="margin-left:auto;margin-right:8px">12人</strong><span class="chev">${icon('chevron-right')}</span></button><button class="list-row"><span>积分奖励明细</span><span class="chev">${icon('chevron-right')}</span></button><button class="list-row"><span>一级分佣明细</span><span class="chev">${icon('chevron-right')}</span></button></div></div>`, '', {back:true,title:'推广中心',noNav:true}); }

function payments() { return shell(`<div class="stack"><div><h1 class="page-title" style="font-size:22px">账单与支付</h1><p class="page-subtitle">平台订单、权益核销和第三方费用分开记录</p></div><div class="tabs"><button class="tab active">全部</button><button class="tab">会员</button><button class="tab">服务</button><button class="tab">商城</button></div><div class="card list-card"><button class="list-row" data-action="toast" data-message="已打开订单详情"><span class="row-icon">${icon('crown')}</span><span><strong>童安童行年度会员</strong><small class="muted" style="display:block;margin-top:4px">2026年1月1日 · 微信支付</small></span><strong style="margin-left:auto">¥360</strong></button><button class="list-row"><span class="row-icon">${icon('stethoscope')}</span><span><strong>24小时儿科咨询</strong><small class="muted" style="display:block;margin-top:4px">权益核销 · 2026年7月15日</small></span><strong style="margin-left:auto">¥0</strong></button></div><div class="notice">挂号费、检查费、药费、转运车辆等第三方费用由相关机构按实际情况收取，不包含在平台账单内。</div></div>`, '', {back:true,title:'账单与支付',noNav:true}); }

function settings() { return shell(`<div class="stack"><div><h1 class="page-title" style="font-size:22px">设置</h1><p class="page-subtitle">管理账号、通知和隐私</p></div><div class="card list-card">${[['user-round','账号与手机号'],['bell','消息通知设置'],['lock-keyhole','隐私管理'],['file-text','用户协议与服务协议'],['trash-2','注销账号']].map(([i,l])=>`<button class="list-row" data-action="toast" data-message="${l}已打开"><span class="row-icon" style="background:#f0f1f5;color:#6c7482">${icon(i)}</span><span>${l}</span><span class="chev">${icon('chevron-right')}</span></button>`).join('')}</div><button class="btn btn-outline btn-block" style="color:var(--red);border-color:var(--red)" data-action="logout">退出登录</button></div>`, '', {back:true,title:'设置',noNav:true}); }

function page(route) {
  const [name, param] = route.split('/');
  if (name === 'home' || !name) return home();
  if (name === 'records') return records();
  if (name === 'benefits') return benefits();
  if (name === 'profile') return profile();
  if (name === 'service') return formPage(param);
  if (name === 'confirm') return confirmPage(param);
  if (name === 'progress') return progressPage();
  if (name === 'record-detail') return recordDetail();
  if (name === 'evaluation') return evaluation();
  if (name === 'benefit-detail') return benefitDetail();
  if (name === 'purchase') return purchase();
  if (name === 'children') return children();
  if (name === 'child-edit') return childEdit();
  if (name === 'messages') return messages();
  if (name === 'help') return help();
  if (name === 'points') return points();
  if (name === 'mall') return mall();
  if (name === 'promotion') return promotion();
  if (name === 'payments') return payments();
  if (name === 'settings') return settings();
  return home();
}

function currentRoute() { return (location.hash || '#home').slice(1); }
function render() { document.querySelector('#app').innerHTML = page(currentRoute()); if (window.lucide) lucide.createIcons({ attrs: { 'stroke-width': 2 } }); window.scrollTo({top:0, behavior:'instant'}); }
function go(route) { location.hash = route; }
function toast(message) { const el = document.querySelector('#toast'); el.textContent = message; el.classList.add('show'); clearTimeout(window.__toast); window.__toast = setTimeout(()=>el.classList.remove('show'), 2200); }
function modal(title, body, buttons='') { document.querySelector('#modal-root').innerHTML = `<div class="modal-backdrop" data-close-modal><div class="modal"><h3>${title}</h3><p>${body}</p><div class="row" style="margin-top:16px">${buttons || '<button class="btn btn-primary btn-block" data-close-modal>知道了</button>'}</div></div></div>`; if (window.lucide) lucide.createIcons(); }

document.addEventListener('click', (event) => {
  const routeEl = event.target.closest('[data-route]');
  if (routeEl) { event.preventDefault(); go(routeEl.dataset.route); return; }
  if (event.target.closest('[data-back]')) { history.back(); return; }
  const choice = event.target.closest('[data-choice]');
  if (choice) { const group = choice.parentElement; group.querySelectorAll('[data-choice]').forEach(el=>el.classList.remove('selected')); choice.classList.add('selected'); return; }
  const star = event.target.closest('[data-star]');
  if (star) { const group = star.closest('[data-stars]'); const n = Number(star.dataset.star); group.querySelectorAll('[data-star]').forEach(el=>el.classList.toggle('active', Number(el.dataset.star)<=n)); state.rating=n; return; }
  const action = event.target.closest('[data-action]');
  if (action) {
    const act = action.dataset.action;
    if (act === 'call120') modal('紧急情况拨打120', '如果孩子出现意识不清、呼吸困难、持续抽搐等危急情况，请立即拨打120。童安童行的线上咨询、陪诊和转运协调服务不能替代120急救。', '<button class="btn btn-outline" data-close-modal>取消</button><button class="btn btn-danger" data-action="confirmCall">拨打120</button>');
    if (act === 'confirmCall') { document.querySelector('#modal-root').innerHTML=''; toast('正在拨打120'); }
    if (act === 'contact') modal('联系服务人员', '刘医生正在前往目标院区。如需紧急救治，请直接拨打120。', '<button class="btn btn-outline" data-close-modal>稍后联系</button><button class="btn btn-primary" data-action="toast" data-message="正在呼叫刘医生">拨打电话</button>');
    if (act === 'callService') modal('客服电话', '客服工作时间为每日9:00-22:00。', '<button class="btn btn-outline" data-close-modal>取消</button><button class="btn btn-primary" data-action="toast" data-message="正在拨打400-800-1200">拨打400-800-1200</button>');
    if (act === 'upload') toast('图片上传功能已打开');
    if (act === 'complete') { state.serviceStatus=6; go('evaluation'); }
    if (act === 'submitRating') { toast('评价已提交，感谢你的反馈'); setTimeout(()=>go('records'),650); }
    if (act === 'buy') { modal('支付成功', '年度会员权益已生效，有效期至2027年7月23日。', '<button class="btn btn-primary btn-block" data-close-modal data-route="benefits">查看会员权益</button>'); }
    if (act === 'saveChild') { toast('儿童档案已保存'); setTimeout(()=>go('children'),650); }
    if (act === 'share') modal('我的推广二维码', '保存二维码后，可分享给亲友注册。每成功邀请1名新用户完成注册，可获得10积分。', '<button class="btn btn-primary btn-block" data-action="toast" data-message="二维码已保存">保存二维码</button>');
    if (act === 'redeem') modal('确认兑换', `是否使用积分兑换「${action.dataset.product}」？`, '<button class="btn btn-outline" data-close-modal>取消</button><button class="btn btn-primary" data-action="toast" data-message="兑换申请已提交">确认兑换</button>');
    if (act === 'logout') modal('退出登录', '退出后仍可使用微信重新登录。', '<button class="btn btn-outline" data-close-modal>取消</button><button class="btn btn-danger" data-action="toast" data-message="已退出登录">确认退出</button>');
    if (act === 'toast') { toast(action.dataset.message || '操作已完成'); }
  }
  if (event.target.closest('[data-close-modal]')) document.querySelector('#modal-root').innerHTML='';
});

window.addEventListener('hashchange', render);
window.addEventListener('load', render);
