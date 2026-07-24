const state = {
  points: 2450,
  rating: 0,
  serviceStatus: 2,
  selectedChild: '安安',
  activeRecordTab: '进行中'
};

const services = {
  consult: { name: '在线儿科咨询', icon: 'stethoscope', quota: '本月剩余 2 次', response: '预计 3 分钟内响应', intro: '图文或电话咨询，由对应院区医护人员提供初步判断和就医建议。' },
  escort: { name: '儿童急诊陪诊', icon: 'heart-handshake', quota: '年度剩余 1 次', response: '预计 15 分钟内响应', intro: '协助院内就医流程衔接，服务时长约 2-4 小时。' },
  transfer: { name: '危重症转运协调', icon: 'ambulance', quota: '年度剩余 1 次', response: '预计 10 分钟内响应', intro: '提供转运评估、专科通道对接和转诊协调。' },
  register: { name: '急诊挂号协助', icon: 'calendar-check-2', quota: '年度剩余 1 次', response: '预计 10 分钟内响应', intro: '协助对接目标院区，减少急诊就医中的办理环节。' }
};

const icon = (name, size = 20) => `<i data-lucide="${name}" width="${size}" height="${size}"></i>`;
const money = (value) => `¥${value}`;

function nav(active) {
  const items = [['home', '首页', 'house'], ['records', '记录', 'clipboard-list'], ['benefits', '权益', 'shield-check'], ['profile', '我的', 'user-round']];
  return `<nav class="bottom-nav" aria-label="主导航">${items.map(([route, label, glyph]) => `<button class="nav-item ${active === route ? 'active' : ''}" type="button" data-route="${route}">${icon(glyph, 20)}<span>${label}</span></button>`).join('')}</nav>`;
}

function topbar({ title = '', back = false, alert = false } = {}) {
  if (back) return `<header class="topbar"><div class="topbar-title"><button class="icon-button" type="button" data-back aria-label="返回">${icon('arrow-left')}</button><strong>${title}</strong></div>${alert ? `<button class="icon-button" type="button" data-route="messages" aria-label="查看通知">${icon('bell')}</button>` : '<span class="topbar-spacer"></span>'}</header>`;
  return `<header class="topbar"><button class="brand-button" type="button" data-action="switchChild"><span class="brand-mark">${icon('shield-plus', 19)}</span><span><strong>童安童行</strong><small>${state.selectedChild} · 6岁</small></span>${icon('chevron-down', 15)}</button><button class="icon-button notification" type="button" data-route="messages" aria-label="查看通知">${icon('bell')}</button></header>`;
}

function shell(content, { active = '', title = '', back = false, alert = false, navVisible = true, sticky = '' } = {}) {
  return `<div class="phone"><div class="screen">${topbar({ title, back, alert })}<main id="main-content" class="content">${content}</main></div>${navVisible ? nav(active) : ''}${sticky ? `<div class="sticky-action">${sticky}</div>` : ''}</div>`;
}

function notice(text, type = 'info') {
  const glyph = type === 'danger' ? 'siren' : type === 'success' ? 'badge-check' : 'circle-alert';
  return `<aside class="notice notice-${type}">${icon(glyph, 18)}<p>${text}</p></aside>`;
}

function sectionHead(title, action = '') {
  return `<div class="section-head"><h2>${title}</h2>${action ? `<button class="text-button" type="button" ${action}>${action.includes('data-route') ? '查看全部' : '服务说明'}</button>` : ''}</div>`;
}

function emptyState(title, body, action = '') {
  return `<section class="empty-state">${icon('inbox', 30)}<h2>${title}</h2><p>${body}</p>${action}</section>`;
}

function home() {
  const serviceTiles = Object.entries(services).map(([id, service]) => `<button class="service-tile ${id === 'consult' ? 'featured' : ''}" type="button" data-route="service/${id}"><span class="tile-icon">${icon(service.icon, 18)}</span><span><strong>${service.name.replace('儿童', '')}</strong><small>${service.quota}</small></span>${icon('chevron-right', 15)}</button>`).join('');
  return shell(`
    <section class="home-hero" aria-labelledby="home-title">
      <img src="assets/member-care-hero.png" alt="家长带孩子在医院与医护人员沟通" />
      <div class="home-hero-copy"><p>儿童急症就医保障</p><h1 id="home-title">孩子突然不舒服？</h1><span>先判断紧急程度，再选择合适帮助</span></div>
    </section>
    <section class="emergency-strip"><div><span class="alert-icon">${icon('siren', 18)}</span><span><strong>危急情况请立即拨打 120</strong><small>线上服务不能替代现场急救</small></span></div><button type="button" data-action="call120">拨打</button></section>
    <section class="page-section member-summary"><div class="section-head compact"><div><p>童安童行年度会员</p><h2>权益生效中</h2></div><span class="validity">有效期至 2026.12.31</span></div><div class="quick-metrics"><div><span>在线咨询</span><strong>2 <small>次 / 本月</small></strong></div><div><span>急诊陪诊</span><strong>1 <small>次 / 年度</small></strong></div><button type="button" data-route="benefits" aria-label="查看会员权益">${icon('arrow-up-right', 18)}<small>权益</small></button></div></section>
    <section class="page-section"><div class="section-head"><h2>现在需要什么帮助？</h2><button class="text-button" type="button" data-route="help">服务说明</button></div><div class="service-grid">${serviceTiles}</div></section>
    <section class="page-section"><button class="live-service" type="button" data-route="progress"><span class="live-icon">${icon('navigation', 18)}</span><span><small>进行中的服务</small><strong>急诊陪诊已接单</strong><em>刘医生正在前往目标院区</em></span>${icon('chevron-right', 18)}</button></section>
    <section class="care-note">${icon('badge-check', 18)}<p>服务由广妇儿儿科救援网络及合作医护团队提供。转运及诊疗费用按医院标准另行结算。</p></section>
  `, { active: 'home' });
}

function serviceForm(type) {
  const service = services[type] || services.consult;
  const needsLocation = type === 'transfer';
  const consultMode = type === 'consult';
  return shell(`
    <section class="page-intro"><span class="page-kicker">${icon(service.icon, 17)} ${service.name}</span><h1>发起服务申请</h1><p>${service.intro}</p></section>
    <form class="app-form service-form" data-service-form>
      <section class="form-section"><h2>服务对象</h2><button class="child-selection selected" type="button" data-action="switchChild"><span class="avatar-square">安</span><span><strong>安安</strong><small>6岁，A型血</small></span>${icon('chevron-right', 18)}</button></section>
      <section class="form-section"><h2>目标院区</h2><div class="choice-stack"><button class="hospital-choice selected" type="button" data-choice="hospital"><span><strong>广州市妇女儿童医疗中心</strong><small>珠江新城院区，当前可提供服务</small></span>${icon('check', 18)}</button><button class="hospital-choice" type="button" data-choice="hospital"><span><strong>儿童医院院区</strong><small>可选择对应院区进行服务对接</small></span>${icon('chevron-right', 18)}</button></div></section>
      <section class="form-section"><h2>病情信息</h2><label>症状描述<textarea name="symptom" required placeholder="请简要描述孩子的症状、持续时间和当前情况"></textarea><small class="field-error"></small></label>${needsLocation ? `<label>当前位置<input name="location" required placeholder="请输入医院名称或详细地址" /><small class="field-error"></small></label>` : ''}${consultMode ? `<fieldset><legend>咨询方式</legend><div class="segmented"><button class="selected" type="button" data-choice="mode">图文咨询</button><button type="button" data-choice="mode">电话咨询</button></div></fieldset>` : ''}</section>
      <section class="form-section"><h2>联系信息</h2><label>联系人<input name="contact" required value="安安妈妈" /><small class="field-error"></small></label><label>联系电话<input name="phone" required inputmode="tel" value="138 0000 9920" /><small class="field-error"></small></label></section>
      <button class="upload-row" type="button" data-action="upload">${icon('camera', 19)}<span><strong>上传检查资料</strong><small>选填，支持图片或检查单</small></span>${icon('chevron-right', 18)}</button>
      ${type === 'transfer' ? notice('转运车辆、救治诊疗等费用由相关医院按实际标准收取。', 'info') : ''}
    </form>
  `, { title: service.name, back: true, navVisible: false, sticky: `<div><small>${service.quota} · ${service.response}</small><button class="primary-button" type="button" data-action="submitService" data-service="${type}">提交申请</button></div>` });
}

function confirmPage(type) {
  const service = services[type] || services.consult;
  return shell(`
    <section class="page-intro"><span class="page-kicker">服务确认</span><h1>核对申请信息</h1><p>提交后，系统会匹配所选院区的在岗服务人员。</p></section>
    <section class="summary-block"><div><span>服务类型</span><strong>${service.name}</strong></div><div><span>服务对象</span><strong>安安（6岁）</strong></div><div><span>目标院区</span><strong>珠江新城院区</strong></div><div><span>预计响应</span><strong class="brand-text">${service.response.replace('预计', '')}</strong></div></section>
    <section class="charge-block"><div class="section-head compact"><h2>权益与费用</h2><span class="plain-tag">费用透明</span></div><div><span>本次权益</span><strong>${service.quota}</strong></div><div><span>平台服务费</span><strong>${money('0')}</strong></div><div><span>第三方费用</span><small>按实际发生收取</small></div></section>
    ${notice('本服务不承诺插队或优先救治。如出现危急情况，请立即拨打 120。', 'danger')}
    <label class="consent"><input type="checkbox" checked />我已阅读服务协议与费用说明</label>
  `, { title: '确认服务', back: true, navVisible: false, sticky: `<button class="primary-button full" type="button" data-route="progress">确认并发起服务</button>` });
}

function progressPage() {
  const steps = [['已提交', '系统已向对应院区发出服务请求'], ['已接单', '刘医生已确认服务申请'], ['前往院区', '服务人员正在前往目标院区'], ['到院对接', '等待与家长完成院内对接'], ['服务完成', '服务凭证归档后可提交评价']];
  return shell(`
    <section class="progress-hero"><div><span>急诊陪诊</span><h1>刘医生已接单</h1><p>珠江新城院区</p></div><button class="phone-call" type="button" data-action="contact" aria-label="联系服务人员">${icon('phone-call', 19)}</button></section>
    <section class="staff-line"><span class="avatar-square staff-avatar">刘</span><span><strong>刘医生</strong><small>服务人员，今日 14:20 接单</small></span><span class="staff-state">服务中</span></section>
    <section class="timeline-section"><h2>服务进度</h2><ol class="timeline">${steps.map(([title, detail], index) => `<li class="${index < state.serviceStatus ? 'done' : ''} ${index === state.serviceStatus ? 'current' : ''}"><span>${index < state.serviceStatus ? icon('check', 13) : index + 1}</span><div><strong>${title}</strong><p>${index <= state.serviceStatus ? detail : '等待上一步完成'}</p></div></li>`).join('')}</ol></section>
    ${notice('服务过程中如出现意识不清、呼吸困难或持续抽搐，请直接拨打 120。', 'danger')}
  `, { title: '服务进度', back: true, navVisible: false, sticky: `<div class="button-pair"><button class="secondary-button" type="button" data-action="contact">联系人员</button><button class="primary-button" type="button" data-action="complete">确认完成</button></div>` });
}

function records() {
  const active = state.activeRecordTab;
  const list = active === '进行中' ? `<button class="record-card" type="button" data-route="progress"><div><span class="record-type">急诊陪诊</span><h2>刘医生已接单</h2><p>珠江新城院区</p></div><span class="record-state">服务中</span>${icon('chevron-right', 18)}</button>` : active === '待评价' ? `<button class="record-card" type="button" data-route="record-detail"><div><span class="record-type">在线儿科咨询</span><h2>请评价本次服务</h2><p>2026年7月15日</p></div><span class="record-state neutral">待评价</span>${icon('chevron-right', 18)}</button>` : emptyState('暂无服务记录', '新的服务订单会在这里展示。', `<button class="secondary-button" type="button" data-route="home">返回首页</button>`);
  return shell(`<section class="page-intro compact-intro"><h1>服务记录</h1><p>查看服务状态和历史记录</p></section><div class="tab-switcher" data-tabs>${['进行中', '待评价', '已完成'].map(label => `<button class="${active === label ? 'selected' : ''}" type="button" data-record-tab="${label}">${label}</button>`).join('')}</div><section class="record-list">${list}</section>`, { active: 'records' });
}

function recordDetail() {
  return shell(`<section class="page-intro compact-intro"><span class="page-kicker">在线儿科咨询</span><h1>服务详情</h1><p>2026年7月15日 18:42</p></section><section class="summary-block"><div><span>服务对象</span><strong>安安（6岁）</strong></div><div><span>服务院区</span><strong>珠江新城院区</strong></div><div><span>服务人员</span><strong>王护士</strong></div><div><span>权益扣减</span><strong class="brand-text">本月咨询 1次</strong></div></section><section class="detail-note"><h2>服务凭证</h2><p>服务开始 18:45</p><p>服务结束 19:16</p><p>服务记录已归档</p></section>`, { title: '服务详情', back: true, navVisible: false, sticky: `<button class="primary-button full" type="button" data-route="evaluation">评价本次服务</button>` });
}

function evaluation() {
  const stars = (key, label) => `<fieldset class="rating-field"><legend>${label}</legend><div class="star-row" data-stars="${key}">${[1, 2, 3, 4, 5].map(value => `<button type="button" data-star="${value}" aria-label="${value} 星">${icon('star', 25)}</button>`).join('')}</div></fieldset>`;
  return shell(`<section class="page-intro compact-intro"><span class="page-kicker">在线儿科咨询</span><h1>评价本次服务</h1><p>你的反馈会用于服务质量考核。</p></section><section class="staff-line"><span class="avatar-square staff-avatar">王</span><span><strong>王护士</strong><small>2026年7月15日</small></span></section><form class="app-form evaluation-form">${stars('speed', '响应及时性')}${stars('professional', '服务专业度')}${stars('communication', '沟通体验')}<label>补充评价<textarea placeholder="请描述你的服务体验"></textarea></label><button class="upload-row" type="button" data-action="upload">${icon('image-plus', 19)}<span><strong>上传图片</strong><small>选填，最多上传 9 张</small></span>${icon('chevron-right', 18)}</button></form>`, { title: '服务评价', back: true, navVisible: false, sticky: `<button class="primary-button full" type="button" data-action="submitRating">提交评价</button>` });
}

function benefits() {
  const items = [['急诊挂号协助', '年度标准权益', '1次 / 年'], ['儿童急诊陪诊', '单次约 2-4 小时', '1次 / 年'], ['危重症转运协调', '专科资源对接', '1次 / 年'], ['24小时儿科咨询', '图文或电话咨询', '2次 / 月']];
  return shell(`<section class="benefit-cover"><div><p>童安童行年度会员</p><h1>权益生效中</h1><span>有效期至 2026.12.31</span></div><button type="button" data-route="purchase">续费</button></section><section class="page-section"><div class="section-head"><h2>可用权益</h2><button class="text-button" type="button" data-route="benefit-detail">使用规则</button></div><div class="benefit-list">${items.map(([name, note, quota]) => `<button type="button" data-route="benefit-detail"><span><strong>${name}</strong><small>${note}</small></span><em>${quota}</em>${icon('chevron-right', 17)}</button>`).join('')}</div></section><section class="page-section"><button class="point-guard" type="button" data-route="points">${icon('coins', 20)}<span><strong>零使用积分保障</strong><small>全年无核销，到期自动转换 360 积分</small></span>${icon('chevron-right', 18)}</button></section>`, { active: 'benefits' });
}

function benefitDetail() {
  const data = [['急诊挂号协助', '1次 / 年'], ['儿童急诊陪诊', '1次 / 年'], ['危重症转运协调', '1次 / 年'], ['24小时儿科咨询', '2次 / 月']];
  return shell(`<section class="page-intro compact-intro"><h1>权益使用规则</h1><p>每项权益独立计算，服务由家长自主发起。</p></section><section class="rule-grid">${data.map(([name, quota]) => `<div><span>${name}</span><strong>${quota}</strong></div>`).join('')}</section><section class="detail-note"><h2>重要说明</h2><p>超出免费次数后，可按页面价格购买单次服务。</p><p>挂号、检查、药品等第三方费用不包含在会员权益内。</p><p>本服务不替代 120 急救，不承诺插队或优先救治。</p></section>`, { title: '权益规则', back: true, navVisible: false });
}

function purchase() {
  return shell(`<section class="purchase-image"><img src="assets/family-care.png" alt="一家人在公园陪伴儿童" /></section><section class="page-intro purchase-intro"><span class="page-kicker">年度会员服务</span><h1>守护孩子全年的急症就医</h1><p>365 天儿童急症支持，到期可一键续费。</p></section><section class="price-panel"><div><span>年度会员</span><strong>¥360</strong><small>日均约 1 元</small></div><span>零使用积分保障</span></section><section class="feature-lines"><p>${icon('check', 16)} 急诊陪诊 1次 / 年</p><p>${icon('check', 16)} 转运协调 1次 / 年</p><p>${icon('check', 16)} 在线儿科咨询 2次 / 月</p><p>${icon('check', 16)} 会员未使用可转换积分</p></section>${notice('会员服务不替代 120 急救。医院、转运和诊疗费用按实际标准另行结算。', 'info')}<label class="consent"><input type="checkbox" checked />我已阅读并同意会员服务协议</label>`, { title: '开通会员', back: true, navVisible: false, sticky: `<button class="primary-button full" type="button" data-action="buy">确认支付 ¥360</button>` });
}

function profile() {
  const rows = [['records', 'clipboard-list', '服务记录'], ['children', 'users-round', '儿童档案'], ['benefits', 'shield-check', '会员权益'], ['messages', 'bell', '消息通知'], ['help', 'headphones', '客服中心'], ['payments', 'receipt-text', '账单与支付'], ['points', 'coins', '积分中心'], ['promotion', 'qr-code', '推广中心'], ['settings', 'settings', '设置']];
  return shell(`<section class="profile-top"><span class="profile-avatar">安</span><div><p>监护人</p><h1>安安妈妈</h1><span>已绑定 2 名儿童</span></div><button class="icon-button" type="button" data-route="settings" aria-label="设置">${icon('settings', 19)}</button></section><button class="child-profile" type="button" data-route="children"><span class="avatar-square">安</span><span><strong>安安</strong><small>6岁，A型血，当前就诊人</small></span><span class="profile-pill">权益生效中</span>${icon('chevron-right', 18)}</button><section class="menu-list">${rows.map(([route, glyph, label]) => `<button type="button" data-route="${route}"><span class="menu-icon">${icon(glyph, 18)}</span><strong>${label}</strong>${route === 'messages' ? '<em>3</em>' : ''}${icon('chevron-right', 17)}</button>`).join('')}</section><button class="logout-button" type="button" data-action="logout">退出登录</button>`, { active: 'profile' });
}

function children() {
  return shell(`<section class="page-intro compact-intro"><h1>儿童档案</h1><p>完善信息有助于服务人员快速了解孩子情况。</p></section><section class="child-list"><button class="selected" type="button" data-action="switchChild"><span class="avatar-square">安</span><span><strong>安安</strong><small>6岁，A型血，当前就诊人</small></span>${icon('check-circle', 19)}</button><button type="button" data-action="switchChild"><span class="avatar-square muted-avatar">沐</span><span><strong>沐沐</strong><small>2岁，信息待完善</small></span>${icon('chevron-right', 19)}</button></section><button class="secondary-button full" type="button" data-route="child-edit">${icon('plus', 18)}添加儿童</button>`, { title: '儿童档案', back: true, navVisible: false });
}

function childEdit() {
  return shell(`<section class="page-intro compact-intro"><h1>添加儿童</h1><p>档案仅用于服务匹配与就医协助。</p></section><form class="app-form" data-child-form><section class="form-section"><label>姓名<input name="childName" required placeholder="请输入儿童姓名" /><small class="field-error"></small></label><div class="form-two"><label>性别<select required><option value="">请选择</option><option>男</option><option>女</option></select><small class="field-error"></small></label><label>出生日期<input type="date" required /><small class="field-error"></small></label></div><label>血型<select><option>请选择</option><option>A型</option><option>B型</option><option>O型</option><option>AB型</option></select></label></section><section class="form-section"><label>过敏史<textarea placeholder="选填，请填写已知药物或食物过敏"></textarea></label><label>既往病史<textarea placeholder="选填，请填写重要既往病史"></textarea></label></section><section class="form-section"><label>紧急联系人<input required placeholder="请输入联系人姓名" /><small class="field-error"></small></label><label>联系电话<input required inputmode="tel" placeholder="请输入联系电话" /><small class="field-error"></small></label></section></form>${notice('儿童档案将加密保存，仅在服务申请时提供给相关人员。', 'info')}`, { title: '儿童档案', back: true, navVisible: false, sticky: `<button class="primary-button full" type="button" data-action="saveChild">保存档案</button>` });
}

function messages() {
  return shell(`<section class="page-intro compact-intro"><h1>消息通知</h1><p>重要服务进展会优先提醒。</p></section><section class="message-list"><button type="button" data-route="progress"><span class="message-icon urgent">${icon('siren', 18)}</span><span><strong>服务已接单</strong><small>刘医生已接诊，正在前往珠江新城院区</small><em>刚刚</em></span></button><button type="button" data-route="benefits"><span class="message-icon">${icon('shield-check', 18)}</span><span><strong>会员权益提醒</strong><small>本月儿科咨询还剩 2 次</small><em>昨天</em></span></button><button type="button" data-route="points"><span class="message-icon">${icon('coins', 18)}</span><span><strong>积分已到账</strong><small>邀请注册奖励已发放 10 积分</small><em>7月15日</em></span></button></section>`, { title: '消息通知', back: true, navVisible: false });
}

function help() {
  const questions = ['如何判断是否需要拨打 120', '权益如何扣减', '第三方费用说明', '退款与取消规则'];
  return shell(`<section class="help-image"><img src="assets/care-team.png" alt="儿科医护团队在医院交流服务方案" /></section><section class="page-intro compact-intro"><h1>客服中心</h1><p>遇到问题，我们会协助你处理。</p></section><section class="contact-grid"><button type="button" data-action="contact">${icon('messages-square', 21)}<span><strong>在线客服</strong><small>工作日 9:00-22:00</small></span></button><button type="button" data-action="callService">${icon('phone', 21)}<span><strong>客服电话</strong><small>400-800-1200</small></span></button></section><section class="faq-list">${questions.map(question => `<button type="button" data-action="faq"><span>${question}</span>${icon('chevron-down', 17)}<small>点击查看说明。紧急情况请优先拨打 120。</small></button>`).join('')}</section>${notice('如出现意识不清、呼吸困难或持续抽搐，请不要等待客服回复，立即拨打 120。', 'danger')}`, { title: '客服中心', back: true, navVisible: false });
}

function points() {
  return shell(`<section class="points-cover"><p>当前可用积分</p><h1>${state.points.toLocaleString()}</h1><span>积分永久有效</span><button type="button" data-route="mall">进入积分商城 ${icon('arrow-up-right', 17)}</button></section><section class="metric-pair"><div><span>本月获得</span><strong>+10</strong></div><div><span>本月使用</span><strong>0</strong></div></section><section class="flow-list"><div class="section-head compact"><h2>积分流水</h2><span>永久有效</span></div><article><span><strong>邀请注册奖励</strong><small>2026年7月15日</small></span><em class="positive">+10</em></article><article><span><strong>年度零使用保障</strong><small>预计 2026年12月31日到账</small></span><em>待判定</em></article></section>`, { title: '积分中心', back: true, navVisible: false });
}

function mall() {
  const products = [['儿童电子体温计', '快速测温，家庭常备', 'thermometer', '2,500'], ['家庭急救包', '儿童家庭应急常备', 'briefcase-medical', '5,200'], ['儿童复合维生素', '日常营养支持', 'pill', '1,800'], ['保温水杯', '12小时保温', 'cup-soda', '3,100']];
  return shell(`<section class="page-intro compact-intro"><span class="page-kicker">可用 ${state.points.toLocaleString()} 积分</span><h1>积分商城</h1><p>积分可兑换儿童健康护理与家庭应急用品。</p></section><section class="product-grid">${products.map(([name, note, glyph, points]) => `<article><span class="product-visual">${icon(glyph, 34)}</span><h2>${name}</h2><p>${note}</p><footer><strong>${points} 积分</strong><button type="button" data-action="redeem" data-product="${name}">兑换</button></footer></article>`).join('')}</section>`, { title: '积分商城', back: true, navVisible: false });
}

function promotion() {
  return shell(`<section class="promotion-hero"><p>累计邀请注册</p><h1>12 <small>人</small></h1><span>累计获得 120 积分</span><button type="button" data-action="share">${icon('qr-code', 18)}生成我的推广码</button></section><section class="detail-note"><h2>推广规则</h2><p>每邀请 1 名新用户完成注册，可获得 10 积分。</p><p>仅支持一级直接邀请关系，不支持多级分销。</p><p>医护人员推广关系仅用于后台业绩统计。</p></section><section class="menu-list compact-menu"><button type="button" data-action="toast" data-message="已打开邀请用户列表"><strong>已邀请用户</strong><em>12人</em>${icon('chevron-right', 17)}</button><button type="button" data-action="toast" data-message="已打开积分奖励明细"><strong>积分奖励明细</strong>${icon('chevron-right', 17)}</button><button type="button" data-action="toast" data-message="已打开一级分佣明细"><strong>一级分佣明细</strong>${icon('chevron-right', 17)}</button></section>`, { title: '推广中心', back: true, navVisible: false });
}

function payments() {
  return shell(`<section class="page-intro compact-intro"><h1>账单与支付</h1><p>平台订单、权益核销和第三方费用分开记录。</p></section><section class="payment-list"><button type="button" data-action="toast" data-message="订单详情已打开"><span class="menu-icon">${icon('badge-check', 18)}</span><span><strong>童安童行年度会员</strong><small>2026年1月1日，微信支付</small></span><em>${money('360')}</em></button><button type="button"><span class="menu-icon">${icon('stethoscope', 18)}</span><span><strong>在线儿科咨询</strong><small>权益核销，2026年7月15日</small></span><em>${money('0')}</em></button></section>${notice('挂号、检查、药品和转运车辆等第三方费用不包含在平台账单内。', 'info')}`, { title: '账单与支付', back: true, navVisible: false });
}

function settings() {
  const items = [['账号与手机号', 'user-round'], ['消息通知设置', 'bell'], ['隐私管理', 'lock-keyhole'], ['用户协议与服务协议', 'file-text'], ['注销账号', 'trash-2']];
  return shell(`<section class="page-intro compact-intro"><h1>设置</h1><p>管理账号、通知和隐私。</p></section><section class="menu-list settings-list">${items.map(([label, glyph]) => `<button type="button" data-action="toast" data-message="${label}已打开"><span class="menu-icon">${icon(glyph, 18)}</span><strong>${label}</strong>${icon('chevron-right', 17)}</button>`).join('')}</section><button class="logout-button" type="button" data-action="logout">退出登录</button>`, { title: '设置', back: true, navVisible: false });
}

function page(route) {
  const [name, param] = route.split('/');
  const routes = { home, records, benefits, profile, progress: progressPage, 'record-detail': recordDetail, evaluation, 'benefit-detail': benefitDetail, purchase, children, 'child-edit': childEdit, messages, help, points, mall, promotion, payments, settings };
  if (name === 'service') return serviceForm(param);
  if (name === 'confirm') return confirmPage(param);
  return (routes[name] || home)();
}

function currentRoute() { return (location.hash || '#home').slice(1); }

function loading() {
  return `<div class="phone loading-screen"><div class="loading-brand"><span>${icon('shield-plus', 24)}</span><strong>童安童行</strong><i></i><i></i><i></i></div></div>`;
}

function render() {
  const root = document.querySelector('#app');
  root.innerHTML = page(currentRoute());
  if (window.lucide) window.lucide.createIcons({ attrs: { 'stroke-width': 1.8 } });
  window.scrollTo({ top: 0, behavior: 'auto' });
}

function go(route) { location.hash = route; }

function toast(message) {
  const element = document.querySelector('#toast');
  element.textContent = message;
  element.classList.add('show');
  window.clearTimeout(window.__toast);
  window.__toast = window.setTimeout(() => element.classList.remove('show'), 2200);
}

function modal(title, body, actions = '') {
  document.querySelector('#modal-root').innerHTML = `<div class="modal-backdrop" data-close-modal><section class="modal" role="dialog" aria-modal="true" aria-labelledby="modal-title"><span class="modal-icon">${icon('circle-alert', 20)}</span><h2 id="modal-title">${title}</h2><p>${body}</p><div class="modal-actions">${actions || '<button class="primary-button full" type="button" data-close-modal>知道了</button>'}</div></section></div>`;
  if (window.lucide) window.lucide.createIcons({ attrs: { 'stroke-width': 1.8 } });
}

function validateForm(form) {
  let valid = true;
  form.querySelectorAll('[required]').forEach((input) => {
    const error = input.closest('label')?.querySelector('.field-error');
    const empty = !input.value.trim();
    input.classList.toggle('invalid', empty);
    if (error) error.textContent = empty ? '请填写此项' : '';
    if (empty) valid = false;
  });
  return valid;
}

document.addEventListener('click', (event) => {
  const route = event.target.closest('[data-route]');
  if (route) { event.preventDefault(); go(route.dataset.route); return; }
  if (event.target.closest('[data-back]')) { history.back(); return; }
  if (event.target.closest('[data-close-modal]')) { document.querySelector('#modal-root').innerHTML = ''; return; }

  const choice = event.target.closest('[data-choice]');
  if (choice) { choice.parentElement.querySelectorAll('[data-choice]').forEach((item) => item.classList.remove('selected')); choice.classList.add('selected'); return; }
  const star = event.target.closest('[data-star]');
  if (star) { const group = star.closest('[data-stars]'); state.rating = Number(star.dataset.star); group.querySelectorAll('[data-star]').forEach((item) => item.classList.toggle('active', Number(item.dataset.star) <= state.rating)); return; }
  const recordTab = event.target.closest('[data-record-tab]');
  if (recordTab) { state.activeRecordTab = recordTab.dataset.recordTab; render(); return; }

  const action = event.target.closest('[data-action]');
  if (!action) return;
  const type = action.dataset.action;
  if (type === 'call120') modal('确认拨打 120', '若孩子出现意识不清、呼吸困难或持续抽搐，请优先联系急救中心。', '<button class="secondary-button" type="button" data-close-modal>取消</button><a class="primary-button" href="tel:120">立即拨打</a>');
  if (type === 'switchChild') toast('已切换儿童档案');
  if (type === 'contact') modal('联系服务人员', '刘医生正在前往目标院区。如有紧急救治需求，请直接拨打 120。', '<button class="secondary-button" type="button" data-close-modal>稍后联系</button><button class="primary-button" type="button" data-action="toast" data-message="正在呼叫刘医生">拨打电话</button>');
  if (type === 'callService') modal('客服电话', '客服工作时间为每日 9:00-22:00。', '<button class="secondary-button" type="button" data-close-modal>取消</button><a class="primary-button" href="tel:4008001200">拨打电话</a>');
  if (type === 'upload') toast('资料上传功能已打开');
  if (type === 'submitService') { const form = document.querySelector('[data-service-form]'); if (validateForm(form)) go(`confirm/${action.dataset.service}`); else toast('请补充必填信息'); }
  if (type === 'complete') { state.serviceStatus = 4; go('evaluation'); }
  if (type === 'submitRating') { if (!state.rating) { toast('请先完成评分'); return; } toast('评价已提交'); window.setTimeout(() => go('records'), 500); }
  if (type === 'buy') modal('支付成功', '年度会员权益已生效，有效期至 2027年7月24日。', '<button class="primary-button full" type="button" data-close-modal data-route="benefits">查看会员权益</button>');
  if (type === 'saveChild') { const form = document.querySelector('[data-child-form]'); if (validateForm(form)) { toast('儿童档案已保存'); window.setTimeout(() => go('children'), 500); } else toast('请补充必填信息'); }
  if (type === 'redeem') modal('确认兑换', `是否使用积分兑换${action.dataset.product}？`, '<button class="secondary-button" type="button" data-close-modal>取消</button><button class="primary-button" type="button" data-action="toast" data-message="兑换申请已提交">确认兑换</button>');
  if (type === 'share') modal('我的推广码', '保存推广码后可分享给亲友。每邀请 1 名新用户完成注册，可获得 10 积分。', '<button class="primary-button full" type="button" data-action="toast" data-message="推广码已保存">保存推广码</button>');
  if (type === 'logout') modal('确认退出登录', '退出后仍可通过微信重新登录。', '<button class="secondary-button" type="button" data-close-modal>取消</button><button class="danger-button" type="button" data-action="toast" data-message="已退出登录">确认退出</button>');
  if (type === 'faq') { const item = action; item.classList.toggle('expanded'); }
  if (type === 'toast') toast(action.dataset.message || '操作已完成');
});

document.addEventListener('input', (event) => {
  if (event.target.matches('[required]')) { event.target.classList.remove('invalid'); const error = event.target.closest('label')?.querySelector('.field-error'); if (error) error.textContent = ''; }
});

window.addEventListener('hashchange', render);
document.querySelector('#app').innerHTML = loading();
window.addEventListener('load', () => window.setTimeout(render, 140));
