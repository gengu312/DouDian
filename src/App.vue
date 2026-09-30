<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { Icon } from '@iconify/vue'
import { useRoute, useRouter } from 'vue-router'
import { groups, findItem } from './menu'
import { demo, money, resetDemo, normalizeBalance } from './demo'
import AccountPage from './AccountPage.vue'
import DepositPage from './DepositPage.vue'
import GenericPage from './GenericPage.vue'
import ShopProfile from './ShopProfile.vue'

const route = useRoute()
const router = useRouter()
const activeId = computed(() => String(route.params.id || ''))
const page = computed(() => findItem(activeId.value))
const expanded = ref<string[]>(['常用', '流量', '商品', '资金'])
const compact = ref(false)
const settings = ref(false)
const notify = ref('')
const activeTopMenu = ref('')
const activeTool = ref('')
const topMenus = [
  { name: '巨量千川', items: [['去投广告', '设置广告投放营销目标及推广方式等，提升订单'], ['推广管理', '支持广告投放计划的复制、编辑等操作'], ['广告数据', '展示广告账户整体数据，分营销目标及详细数据'], ['资金管理', '可快速查看、充值广告投放账户余额等']] },
  { name: '精选联盟', items: [['去推广', '多样化推广方式，灵活佣金设置'], ['找合作', '海量达人资源，精准匹配、高效建联'], ['管合作', '高效管理达人，跟进合作进度'], ['看数据', '联盟经营数据分析，助力提升经营水平']] },
  { name: '电商罗盘', items: [['经营概览', '实时监控全店流量、成交、退款、体验数据表现'], ['货架运营', '识别问题商品，落地优化动作，提升商品卡销量'], ['内容运营', '实时直播大屏及一站式数据诊断，提升直播成交'], ['服务体验', '诊断服务问题，提升服务体验水平']] },
  { name: '服务市场', items: [['服务市场', '进入服务市场首页选购服务'], ['已购服务', '管理和使用已订购的服务'], ['我的订单', '查看我在服务市场的交易订单']] },
  { name: '学习中心', items: [['规则中心', '担心违规受罚？电商规则看这里'], ['功能中心', '新功能怎么操作？查看电商功能大全'], ['课程中心', '对电商缺乏了解？经营系列课在此'], ['案例中心', '赚钱灵感消失？来取同行生意经'], ['最新直播', '平台官方讲师直播讲课，学习如何高效经营']] },
]
const headerTools = [
  { icon: 'solar:bell-linear', name: '通知中心' },
  { icon: 'solar:headphones-round-linear', name: '飞鸽客服' },
  { icon: 'solar:download-square-linear', name: '下载客户端' },
  { icon: 'solar:shop-linear', name: '更多入驻' },
  { icon: 'solar:add-circle-linear', name: '快速发布' },
]
const admissionItems = [
  ['抖音商家中心', '抖音企业经营管理一站式平台，纵览生意全景'],
  ['抖音境内电商', '境内商家在抖音开店卖货带来生意增长'],
  ['抖音跨境电商', '境外商家在抖音开店卖货提供海外品牌入华新路径'],
  ['抖音即时零售', '入驻抖音小时达，同城蓝海流量等你拿'],
]
const publishItems = [
  ['去发品', '获得更多销量', 'solar:bag-4-bold-duotone'],
  ['发视频', '有机会享流量扶持', 'solar:videocamera-record-bold-duotone'],
  ['发AI图文', '还有15条免费AI额度', 'solar:gallery-bold-duotone'],
  ['无货源铺货', '零库存经营无压力', 'solar:box-bold-duotone'],
]
watch(activeId, id => {
  if (!id) return
  const group = groups.find(group => group.sections.some(section => section.items.some(item => item.id === id)))
  if (group && !expanded.value.includes(group.name)) expanded.value.push(group.name)
})
function updateBalance(field: Exclude<keyof typeof demo, 'transactions'>, event: Event) {
  const input = event.target as HTMLInputElement
  demo[field] = normalizeBalance(input.value, demo[field])
  input.value = String(demo[field])
}
function toggle(name: string) { expanded.value = expanded.value.includes(name) ? expanded.value.filter(item => item !== name) : [...expanded.value, name] }
function showMessage(message: string) { notify.value = message; setTimeout(() => notify.value = '', 2300) }
</script>

<template>
  <header class="topbar" @mouseleave="activeTopMenu = ''; activeTool = ''" @keydown.esc="activeTopMenu = ''; activeTool = ''"><div class="brand" @click="router.push('/')"><Icon icon="simple-icons:tiktok" /><strong>抖音电商·抖店</strong></div><button v-if="activeId" class="home-btn" @click="router.push('/')">返回首页</button><nav class="top-links" aria-label="顶部导航"><button v-for="menu in topMenus" :key="menu.name" type="button" :class="{ active: activeTopMenu === menu.name }" :aria-expanded="activeTopMenu === menu.name" @mouseenter="activeTopMenu = menu.name; activeTool = ''" @focus="activeTopMenu = menu.name; activeTool = ''">{{ menu.name }}</button></nav><div class="top-spacer"></div><div class="header-search" @mouseenter="activeTopMenu = ''; activeTool = ''"><Icon icon="solar:magnifer-linear" /> 智能搜索　为什么货款显示提现成功...</div><div class="header-tools"><div v-for="tool in headerTools" :key="tool.name" class="header-tool-wrap" @mouseenter="activeTool = tool.name; activeTopMenu = ''" @mouseleave="activeTool = ''"><button type="button" class="header-tool" :class="{ active: activeTool === tool.name }" :aria-expanded="['下载客户端', '更多入驻', '快速发布'].includes(tool.name) ? activeTool === tool.name : undefined" @focus="activeTool = tool.name; activeTopMenu = ''"><Icon :icon="tool.icon" /><small>{{ tool.name }}</small></button><div v-if="activeTool === tool.name && tool.name === '下载客户端'" class="tool-popover download-popover"><div class="download-column"><strong>抖店APP</strong><small>生意一手掌握</small><div class="download-tile"><Icon icon="simple-icons:tiktok" class="download-app-icon" /><span>扫码下载手机版</span><small>最新版本：V14.5.0</small></div></div><div class="download-column"><strong>抖音客户端（抖店+飞鸽）</strong><small>一站式商家工作台</small><div class="download-tile"><Icon icon="solar:shop-bold" class="download-app-icon blue" /><span>最新Windows应用 <button type="button">下载</button></span><small>最新版本：V1.1.9</small></div></div></div><div v-if="activeTool === tool.name && tool.name === '更多入驻'" class="tool-popover admission-popover"><div v-for="item in admissionItems" :key="item[0]"><strong>{{ item[0] }}</strong><p>{{ item[1] }}</p><button type="button">立即入驻</button></div></div><div v-if="activeTool === tool.name && tool.name === '快速发布'" class="tool-popover publish-popover"><button v-for="item in publishItems" :key="item[0]" type="button"><span><strong>{{ item[0] }}</strong><small>{{ item[1] }}</small></span><Icon :icon="item[2]" /></button></div></div></div><ShopProfile /><div v-if="activeTopMenu" class="top-mega"><div class="top-mega-inner"><button v-for="item in topMenus.find(menu => menu.name === activeTopMenu)?.items" :key="item[0]" type="button"><strong>{{ item[0] }}</strong><small>{{ item[1] }}</small></button></div></div></header>
  <div class="app-shell"><aside class="sidebar" :class="{ compact }"><div class="side-scroll"><div class="side-ai"><Icon icon="solar:magic-stick-3-bold" /> <span>AI助手</span></div><div v-for="group in groups" :key="group.name" class="side-group"><button class="group-title" :aria-expanded="expanded.includes(group.name)" @click="toggle(group.name)"><Icon :icon="group.icon" /><span>{{ group.name }}</span><Icon :icon="expanded.includes(group.name) ? 'solar:alt-arrow-up-linear' : 'solar:alt-arrow-down-linear'" class="group-arrow" /></button><div v-if="expanded.includes(group.name) && !compact" class="group-body"><div v-for="(section, index) in group.sections" :key="index"><div v-if="section.label" class="side-section">{{ section.label }}</div><div class="side-items"><router-link v-for="item in section.items" :key="`${group.name}-${item.id}`" :to="`/page/${item.id}`" :class="{ active: activeId === item.id }">{{ item.name }}</router-link></div></div></div></div><div class="side-app">◈　应用</div></div><div class="sidebar-footer"><button class="collapse" @click="compact = !compact"><Icon icon="solar:hamburger-menu-linear" /><span v-if="!compact">收起导航</span></button><button class="sidebar-settings" aria-label="数据设置" title="数据设置" @click="settings = true"><Icon icon="solar:settings-linear" /></button></div></aside>
    <main class="content" :class="{ wide: compact }"><div v-if="!page" class="home-page"><div class="home-banner"><Icon icon="simple-icons:tiktok" /> 抖音商城双11　优质席位已开放　至高5倍曝光促爆发 <button @click="showMessage('暂无可报名的活动')">立即报名 ›</button></div><div class="home-layout"><div class="home-left"><section class="panel home-overview"><div class="blue-stats"><div v-for="(label, i) in ['待支付', '待发货', '异常包裹', '待处理售后', '服务工单', '待整改风险点', '待处理违规']" :key="label"><span>{{ label }}</span><strong>{{ [2, 3, 0, 1, 0, 0, 0][i] }}</strong></div></div><div class="section-header"><h3>经营数据 <small>7日店铺排行 暂无排名</small></h3><span class="tiny muted">实时　近1天　近7天　近30天</span></div><div class="home-metrics"><div v-for="(label, i) in ['成交金额', '成交订单数', '退款金额', '商品曝光人数', '商品点击人数', '成交人数', '客单价']" :key="label"><span>{{ label }} ›</span><strong>{{ ['¥12,680', '138', '¥290', '8,236', '2,145', '120', '¥105.67'][i] }}</strong><small>较昨日　持平</small></div></div></section><div class="home-card-row"><section class="panel"><h3>新商近30天动销成交任务</h3><div class="soft-pink">一分钱运费险　100 单 <button @click="showMessage('领取成功')">去领取</button></div><p>店铺发货金额达标，享专属激励</p><p>挂小黄车自播时长≥20小时</p><p>完成以下任意2个任务</p></section><section class="panel"><h3>提升商品信息质量</h3><div class="soft-blue">60-84分商品数 <b>0</b>　85-100分商品数 <b>1</b></div><p>轻奢风手链　质量分 88</p><button class="btn" @click="router.push('/page/product-growth')">立即优化</button></section><section class="panel"><h3>短视频　图文　直播</h3><div class="soft-blue">发第一条短视频，争做爆款助力带货</div><p>每日拆解一条爆款带货视频</p><button class="btn primary" @click="router.push('/page/short-video')">立即发布</button></section></div></div><aside class="panel home-right"><h3>豆鲨包</h3><div class="home-right-block"><h4>商家体验分　<small>暂未获得</small></h4><p>获得体验分，可解锁活动报名等权益</p></div><div class="home-right-block"><h4>店铺资金</h4><div class="right-finance"><div>基础保证金 <b>{{ money(demo.basicDeposit) }}</b></div><div>体验保证金 <b>{{ money(demo.experienceDeposit) }}</b></div><div>账户资金 <b>{{ money(demo.accountBalance) }}</b></div></div></div><div class="home-right-block"><h4>开店必备</h4><p>开通多种支付方式</p><p>设置子账号</p><p>设置运费模板</p></div></aside></div></div><AccountPage v-else-if="page.id === 'account'" /><DepositPage v-else-if="page.id === 'deposit'" /><GenericPage v-else :page="page" /></main>
  </div>
  <div v-if="notify" class="toast">{{ notify }}</div>
  <div v-if="settings" class="overlay" @click.self="settings = false"><div class="modal settings-modal"><button class="close" aria-label="关闭" @click="settings = false">×</button><h3>数据设置</h3><p class="muted tiny">修改后会同步显示在账户中心、保证金账户和首页。数据只保存在当前浏览器。</p><div class="settings-grid"><label v-for="field in ([['accountBalance','货款账户余额'],['pendingBalance','待结算金额'],['reservedBalance','售后预留金额'],['frozenBalance','已冻结金额'],['basicDeposit','基础保证金'],['experienceDeposit','体验保证金']] as const)" :key="field[0]">{{ field[1] }}<input  :value="demo[field[0]]" @change="updateBalance(field[0], $event)" type="number" min="0" step="0.01" /></label></div><div class="modal-foot"><button class="btn" @click="resetDemo">恢复初始数据</button><button class="btn primary" @click="settings = false">完成</button></div></div></div>
</template>
