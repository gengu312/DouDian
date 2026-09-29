<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { Icon } from '@iconify/vue'
import type { MenuItem } from './menu'

const props = defineProps<{ page: MenuItem }>()
const tab = ref('')
const term = ref('')
const searched = ref('')
const status = ref('全部')
const dialog = ref('')
const toast = ref('')
watch(() => props.page.id, () => { tab.value = ''; term.value = ''; searched.value = ''; status.value = '全部'; dialog.value = '' }, { immediate: true })

const section = computed(() => {
  const p = props.page.source
  if (p.includes('morder') || p.includes('logistics') || p.includes('parcel') || props.page.id === 'quality-orders') return '订单发货'
  if (p.includes('aftersale') || p.includes('insurance') || props.page.id === 'service-tickets') return '售后'
  if (p.includes('/g/') || p.includes('goods') || p.includes('ProductGrowth') || p.includes('material') || p.includes('hosting')) return '商品'
  if (p.includes('marketing') || p.includes('campaign') || p.includes('priceTool')) return '营销'
  if (p.includes('fund') || p.includes('invoice') || p.includes('rebate') || props.page.id === 'history') return '资金'
  if (p.includes('shop') || p.includes('qualification') || p.includes('govern')) return '店铺'
  if (p.includes('consumer') || p.includes('mvip')) return '用户'
  return '经营'
})
const columns = computed(() => ({
  订单发货: ['订单编号', '商品信息', '买家信息', '订单金额', '订单状态', '操作'],
  售后: ['售后编号', '商品信息', '售后类型', '退款金额', '处理状态', '操作'],
  商品: ['商品信息', '商品ID', '售价', '库存', '状态', '操作'],
  营销: ['活动名称', '活动类型', '参与商品', '活动时间', '状态', '操作'],
  资金: ['流水编号', '业务类型', '金额', '创建时间', '状态', '操作'],
  店铺: ['项目名称', '业务说明', '更新时间', '状态', '处理情况', '操作'],
  用户: ['用户信息', '来源', '消费次数', '最近访问', '状态', '操作'],
  经营: ['项目名称', '数据指标', '更新时间', '状态', '处理情况', '操作'],
})[section.value])
const sampleRows = computed(() => ({
  订单发货: [['DD202609290001', '轻奢风手链', '李**', '¥89.00', '待发货'], ['DD202609280002', '百搭银色项链', '王**', '¥129.00', '已完成'], ['DD202609270003', '简约耳饰', '陈**', '¥59.00', '待支付']],
  售后: [['SH202609290001', '轻奢风手链', '仅退款', '¥89.00', '待处理'], ['SH202609270002', '百搭银色项链', '退货退款', '¥129.00', '已完成']],
  商品: [['轻奢风手链', '305200101', '¥89.00', '88', '售卖中'], ['百搭银色项链', '305200102', '¥129.00', '24', '售卖中'], ['简约耳饰', '305200103', '¥59.00', '0', '已下架']],
  营销: [['秋季上新券', '优惠券', '3 件商品', '2026-09-28', '进行中'], ['新品直降', '单品直降', '2 件商品', '2026-09-25', '已结束']],
  资金: [['ZJ202609290001', '保证金充值', '¥500.00', '2026-09-29', '成功'], ['ZJ202609280002', '货款结算', '¥1,580.00', '2026-09-28', '成功']],
  店铺: [['店铺基本信息', '店铺资料与经营信息', '2026-09-29', '正常', '可查看'], ['资质信息', '主体及类目资质', '2026-09-28', '正常', '可查看']],
  用户: [['李**', '商品详情页', '2', '2026-09-29', '活跃'], ['王**', '直播间', '1', '2026-09-28', '活跃']],
  经营: [['搜索曝光人数', '1,268', '2026-09-29', '正常', '可查看'], ['商品点击人数', '356', '2026-09-29', '正常', '可查看']],
})[section.value])
const rows = computed(() => sampleRows.value.filter(row => (!searched.value || row.join(' ').includes(searched.value)) && (status.value === '全部' || row[4] === status.value) && (props.page.id !== 'products' || row[4] === (tab.value || props.page.tabs?.[0]))))
const cards = computed(() => {
  if (section.value === '店铺') return ['店铺信息管理', '资质信息管理', '资金相关', '账号管理', '其他配置', '经营设置']
  if (section.value === '营销') return ['活动广场', '优惠券', '单品直降', '营销管理', '热门活动', '推广建议']
  if (section.value === '商品') return ['商品信息', '商品成长', '素材制作', '经营诊断', '商机推荐', '常用工具']
  if (section.value === '售后') return ['售后规则', '自动审核', '消费者权益', '服务保障', '处理建议', '常见问题']
  return ['数据概览', '经营分析', '常用工具', '热门推荐', '操作指南', '更多服务']
})
function action(name: string) { dialog.value = name }
function showToast(name: string) { toast.value = `${name}已更新`; setTimeout(() => toast.value = '', 2400) }
</script>

<template>
  <div class="page-title-card"><div><h2>{{ page.name }}</h2></div><button class="btn" @click="action('使用指南')">使用指南</button></div>
  <div v-if="page.tabs?.length" class="panel generic-tabs"><div class="tabs"><button v-for="t in page.tabs" :key="t" :class="{ selected: (tab || page.tabs[0]) === t }" @click="tab = t">{{ t }}</button></div></div>
  <section v-if="page.kind === 'dashboard'" class="panel dashboard-page"><div class="section-header"><h3>经营数据</h3><span class="muted tiny">数据更新至 2026-09-29　 实时　近1天　近7天　近30天</span></div><div class="metric-row"><div v-for="(metric, i) in ['成交金额', '成交订单数', '商品曝光人数', '商品点击人数']" :key="metric"><span class="muted">{{ metric }}</span><strong>{{ ['¥12,680', '138', '8,236', '2,145'][i] }}</strong><small>较昨日 <span class="up">↑ 5.2%</span></small></div></div><div class="chart-placeholder"><div class="bars"><i v-for="height in [30, 52, 39, 66, 47, 80, 73, 90, 60, 82, 75, 96]" :key="height" :style="{ height: `${height}%` }"></i></div><span>近 12 日趋势</span></div></section>
  <section v-if="page.kind === 'cards'" class="generic-card-grid"><button v-for="(card, i) in cards" :key="card" class="panel tool-card" @click="action(card)"><span class="tool-icon"><Icon :icon="['solar:widget-2-linear', 'solar:document-text-linear', 'solar:wallet-linear', 'solar:users-group-rounded-linear', 'solar:settings-linear', 'solar:chart-2-linear'][i]" /></span><b>{{ card }}</b><small>查看{{ card }}相关信息和操作</small><span class="tool-arrow">›</span></button></section>
  <section v-if="page.kind === 'form'" class="panel generic-form"><h3>{{ page.name }}</h3><p class="muted">请填写以下信息，确认无误后保存。</p><label>名称 <input v-model="term" placeholder="请输入名称" /></label><label>分类 <select><option>请选择</option><option>饰品</option><option>其他</option></select></label><label>说明 <textarea placeholder="请输入说明"></textarea></label><button class="btn primary" @click="term ? showToast('信息') : action('请填写名称')">保存信息</button></section>
  <section v-if="page.kind === 'table' || page.kind === 'dashboard'" class="panel generic-list"><div class="section-header"><h3>{{ page.kind === 'dashboard' ? '数据明细' : `${page.name}列表` }}</h3><button class="btn primary" @click="action(`新建${page.name}`)">+ 新建</button></div><div class="filters"><label>关键词 <input v-model="term" :placeholder="`请输入${page.name}相关信息`" /></label><label>状态 <select v-model="status"><option>全部</option><option>售卖中</option><option>已下架</option><option>待发货</option><option>待支付</option><option>待处理</option><option>进行中</option><option>成功</option></select></label><label>时间 <input type="date" /></label></div><div class="filter-actions"><button class="btn outline-blue" @click="searched = term.trim()">查询</button><button class="btn" @click="term = ''; searched = ''; status = '全部'">重置</button></div><div class="table-actions"><span>共 {{ rows.length }} 条</span><button class="btn" @click="action('导出')">导出</button></div><div class="table-wrap"><table><thead><tr><th v-for="column in columns" :key="column">{{ column }}</th></tr></thead><tbody><tr v-for="(row, i) in rows" :key="i"><td v-for="(cell, j) in row" :key="j">{{ cell }}</td><td><button class="text-link" @click="action('查看详情')">查看详情</button></td></tr><tr v-if="!rows.length"><td :colspan="columns.length" class="empty">暂无符合条件的数据</td></tr></tbody></table></div></section>
  <div v-if="dialog" class="overlay" @click.self="dialog = ''"><div class="modal small-modal"><button class="close" aria-label="关闭" @click="dialog = ''">×</button><h3>{{ dialog }}</h3><p>{{ dialog === '使用指南' ? '可通过关键词、状态筛选列表，点击详情查看相关信息。' : '暂无更多记录。' }}</p><div class="modal-foot"><button class="btn primary" @click="dialog = ''">确定</button></div></div></div>
  <div v-if="toast" class="toast">{{ toast }}</div>
</template>
