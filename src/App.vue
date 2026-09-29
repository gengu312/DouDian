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
  <header class="topbar"><div class="brand" @click="router.push('/')"><Icon icon="simple-icons:tiktok" /><strong>抖音电商·抖店</strong></div><button v-if="activeId" class="home-btn" @click="router.push('/')">返回首页</button><nav class="top-links"><span>巨量千川</span><span>精选联盟</span><span>电商罗盘</span><span>服务市场</span><span>学习中心</span></nav><div class="top-spacer"></div><div class="header-search"><Icon icon="solar:magnifer-linear" /> 智能搜索　为什么货款显示提现成功...</div><div class="header-tools"><div v-for="tool in [['solar:bell-linear', '通知中心'], ['solar:headphones-round-linear', '飞鸽客服'], ['solar:download-square-linear', '下载客户端'], ['solar:shop-linear', '更多入驻'], ['solar:add-circle-linear', '快速发布']]" :key="tool[1]"><Icon :icon="tool[0]" /><small>{{ tool[1] }}</small></div></div><ShopProfile /></header>
  <div class="app-shell"><aside class="sidebar" :class="{ compact }"><div class="side-scroll"><div class="side-ai"><Icon icon="solar:magic-stick-3-bold" /> <span>AI助手</span></div><div v-for="group in groups" :key="group.name" class="side-group"><button class="group-title" :aria-expanded="expanded.includes(group.name)" @click="toggle(group.name)"><Icon :icon="group.icon" /><span>{{ group.name }}</span><Icon :icon="expanded.includes(group.name) ? 'solar:alt-arrow-up-linear' : 'solar:alt-arrow-down-linear'" class="group-arrow" /></button><div v-if="expanded.includes(group.name) && !compact" class="group-body"><div v-for="(section, index) in group.sections" :key="index"><div v-if="section.label" class="side-section">{{ section.label }}</div><div class="side-items"><router-link v-for="item in section.items" :key="`${group.name}-${item.id}`" :to="`/page/${item.id}`" :class="{ active: activeId === item.id }">{{ item.name }}</router-link></div></div></div></div><div class="side-app">◈　应用</div></div><button class="collapse" @click="compact = !compact"><Icon icon="solar:hamburger-menu-linear" /><span v-if="!compact">收起导航</span></button></aside>
    <main class="content" :class="{ wide: compact }"><div v-if="!page" class="home-page"><div class="home-banner"><Icon icon="simple-icons:tiktok" /> 抖音商城双11　优质席位已开放　至高5倍曝光促爆发 <button @click="showMessage('暂无可报名的活动')">立即报名 ›</button></div><div class="home-layout"><div class="home-left"><section class="panel home-overview"><div class="blue-stats"><div v-for="(label, i) in ['待支付', '待发货', '异常包裹', '待处理售后', '服务工单', '待整改风险点', '待处理违规']" :key="label"><span>{{ label }}</span><strong>{{ [2, 3, 0, 1, 0, 0, 0][i] }}</strong></div></div><div class="section-header"><h3>经营数据 <small>7日店铺排行 暂无排名</small></h3><span class="tiny muted">实时　近1天　近7天　近30天</span></div><div class="home-metrics"><div v-for="(label, i) in ['成交金额', '成交订单数', '退款金额', '商品曝光人数', '商品点击人数', '成交人数', '客单价']" :key="label"><span>{{ label }} ›</span><strong>{{ ['¥12,680', '138', '¥290', '8,236', '2,145', '120', '¥105.67'][i] }}</strong><small>较昨日　持平</small></div></div></section><div class="home-card-row"><section class="panel"><h3>新商近30天动销成交任务</h3><div class="soft-pink">一分钱运费险　100 单 <button @click="showMessage('领取成功')">去领取</button></div><p>店铺发货金额达标，享专属激励</p><p>挂小黄车自播时长≥20小时</p><p>完成以下任意2个任务</p></section><section class="panel"><h3>提升商品信息质量</h3><div class="soft-blue">60-84分商品数 <b>0</b>　85-100分商品数 <b>1</b></div><p>轻奢风手链　质量分 88</p><button class="btn" @click="router.push('/page/product-growth')">立即优化</button></section><section class="panel"><h3>短视频　图文　直播</h3><div class="soft-blue">发第一条短视频，争做爆款助力带货</div><p>每日拆解一条爆款带货视频</p><button class="btn primary" @click="router.push('/page/short-video')">立即发布</button></section></div></div><aside class="panel home-right"><h3>豆鲨包</h3><div class="home-right-block"><h4>商家体验分　<small>暂未获得</small></h4><p>获得体验分，可解锁活动报名等权益</p></div><div class="home-right-block"><h4>店铺资金</h4><div class="right-finance"><div>基础保证金 <b>{{ money(demo.basicDeposit) }}</b></div><div>体验保证金 <b>{{ money(demo.experienceDeposit) }}</b></div><div>账户资金 <b>{{ money(demo.accountBalance) }}</b></div></div></div><div class="home-right-block"><h4>开店必备</h4><p>开通多种支付方式</p><p>设置子账号</p><p>设置运费模板</p></div></aside></div></div><AccountPage v-else-if="page.id === 'account'" /><DepositPage v-else-if="page.id === 'deposit'" /><GenericPage v-else :page="page" /></main>
  </div>
  <button class="demo-settings" @click="settings = true"><Icon icon="solar:settings-linear" /> 数据设置</button><div v-if="notify" class="toast">{{ notify }}</div>
  <div v-if="settings" class="overlay" @click.self="settings = false"><div class="modal settings-modal"><button class="close" aria-label="关闭" @click="settings = false">×</button><h3>数据设置</h3><p class="muted tiny">修改后会同步显示在账户中心、保证金账户和首页。数据只保存在当前浏览器。</p><div class="settings-grid"><label v-for="field in ([['accountBalance','货款账户余额'],['pendingBalance','待结算金额'],['reservedBalance','售后预留金额'],['frozenBalance','已冻结金额'],['basicDeposit','基础保证金'],['experienceDeposit','体验保证金']] as const)" :key="field[0]">{{ field[1] }}<input  :value="demo[field[0]]" @change="updateBalance(field[0], $event)" type="number" min="0" step="0.01" /></label></div><div class="modal-foot"><button class="btn" @click="resetDemo">恢复初始数据</button><button class="btn primary" @click="settings = false">完成</button></div></div></div>
</template>
