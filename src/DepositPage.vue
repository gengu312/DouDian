<script setup lang="ts">
import { computed, ref } from 'vue'
import { Icon } from '@iconify/vue'
import { demo, money, recharge } from './demo'

type Account = 'basic' | 'experience'
const active = ref<Account>('basic')
const modal = ref<Account | ''>('')
const amount = ref('')
const method = ref('支付宝')
const success = ref(false)
const error = ref('')
const keyword = ref('')
const searched = ref('')
const type = ref('全部')
const queriedType = ref('全部')
const begin = ref('')
const end = ref('')
const queriedBegin = ref('')
const queriedEnd = ref('')
const extraDialog = ref('')
const rows = computed(() => demo.transactions.filter(row => row.account === active.value && (!searched.value || row.id.includes(searched.value)) && (queriedType.value === '全部' || row.type === queriedType.value) && (!queriedBegin.value || row.date.slice(0, 10) >= queriedBegin.value) && (!queriedEnd.value || row.date.slice(0, 10) <= queriedEnd.value)))
const openedAmount = computed(() => modal.value === 'basic' ? 500 : Number(amount.value))
function openRecharge(which: Account) { modal.value = which; amount.value = which === 'basic' ? '500' : ''; method.value = '支付宝'; error.value = '' }
function confirmRecharge() {
  const value = openedAmount.value
  if (!Number.isFinite(value) || value <= 0 || value > 1000000 || !/^(?:\d+)(?:\.\d{1,2})?$/.test(amount.value)) { error.value = '请输入 0.01 至 1,000,000 元的有效金额，最多两位小数'; return }
  recharge(modal.value as Account, value)
  active.value = modal.value as Account
  modal.value = ''
  success.value = true
}
function query() { searched.value = keyword.value.trim(); queriedType.value = type.value; queriedBegin.value = begin.value; queriedEnd.value = end.value }
function reset() { keyword.value = ''; searched.value = ''; type.value = '全部'; queriedType.value = '全部'; begin.value = ''; end.value = ''; queriedBegin.value = ''; queriedEnd.value = '' }
</script>

<template>
  <div class="deposit-header panel"><div><span class="heading">保证金账户</span><span class="verified"><Icon icon="solar:verified-check-bold" /> 享受0元入驻权益中，无需缴纳保证金</span><button class="text-link" @click="extraDialog = '经营限制规则'">了解经营限制规则</button><button class="btn" @click="extraDialog = '申请结束0元入驻'">申请结束0元入驻</button></div><span class="muted tiny">了解保证金规则与高频问答请参考 <button class="text-link" @click="extraDialog = '保证金管理规范'">《保证金管理规范》</button></span></div>
  <div class="deposit-cards">
    <div v-for="which in (['basic', 'experience'] as const)" :key="which" class="panel deposit-card"><div class="feature-heading"><span>{{ which === 'basic' ? '基础保证金' : '体验保证金' }}</span><small>{{ which === 'basic' ? '用于商家经营所需的开店押金' : '货款不足时用于退款和赔付的备用资金' }}</small><button class="text-link" @click="extraDialog = '保证金详情'">查看详情 ›</button></div><span class="muted">当前余额</span><strong>{{ money(which === 'basic' ? demo.basicDeposit : demo.experienceDeposit) }}</strong><div class="deposit-line"><div>应缴金额： <b>{{ which === 'basic' ? '¥500.00' : '¥80,000.00' }}</b> <button class="text-link" @click="extraDialog = '应缴金额详情'">查看详情</button></div><div>可提现金额： <b>¥0.00</b> <button class="text-link" @click="extraDialog = '可提现金额详情'">查看详情</button></div></div><div class="deposit-bottom"><p class="tiny muted">若余额不足时，平台将自动划扣货款进行充值</p><button class="btn" disabled>提现</button><button class="btn" @click="openRecharge(which)">充值</button></div></div>
  </div>
  <section class="panel transaction"><h3>交易流水 <Icon icon="solar:question-circle-linear" /></h3><div class="tabs"><button :class="{ selected: active === 'basic' }" @click="active = 'basic'">基础保证金</button><button :class="{ selected: active === 'experience' }" @click="active = 'experience'">体验保证金</button></div><div class="filters deposit-filters"><label>交易时间 <input v-model="begin" type="date" /><span>—</span><input v-model="end" type="date" /></label><label>交易类型 <select v-model="type"><option>全部</option><option>充值</option><option>提现</option><option>扣款</option></select></label><label>交易单号 <input v-model="keyword" placeholder="请输入" /></label></div><div class="filter-actions"><button class="btn outline-blue" @click="query">查询</button><button class="btn" @click="reset">重置</button></div><div class="table-actions"><span>共 {{ rows.length }} 条</span><div><button class="btn" @click="extraDialog = '开具回单'">开具回单</button><button class="btn" @click="extraDialog = '开具收据'">开具收据</button><button class="btn" @click="extraDialog = '导出明细'">导出明细</button></div></div><div class="table-wrap"><table><thead><tr><th>交易时间</th><th>金额</th><th>交易说明</th><th>交易状态</th><th>交易类型</th><th>交易单号</th></tr></thead><tbody><tr v-for="row in rows" :key="row.id"><td>{{ row.date }}</td><td class="amount-cell">+{{ money(row.amount) }}</td><td>{{ row.note }}</td><td><span class="success-dot">●</span> {{ row.status }}</td><td>{{ row.type }}</td><td>{{ row.id }}</td></tr><tr v-if="!rows.length"><td colspan="6" class="empty">暂无数据</td></tr></tbody></table></div></section>
  <div v-if="modal" class="overlay" @click.self="modal = ''"><div class="modal recharge-modal"><button class="close" aria-label="关闭" @click="modal = ''">×</button><h3>{{ modal === 'basic' ? '基础保证金充值' : '体验保证金充值' }}</h3><p v-if="modal === 'basic'" class="warning"><Icon icon="solar:danger-triangle-bold" /> 本次需缴纳 500 元，点击“充值”后将自动退出0元试运营，请知悉！</p><label class="modal-label">充值金额</label><div class="money-input"><input v-model="amount" type="number" min="0.01" max="1000000" step="0.01" :disabled="modal === 'basic'" :placeholder="modal === 'basic' ? '' : '请输入充值金额'" /><span>元</span></div><p v-if="error" class="error">{{ error }}</p><label class="modal-label">充值方式</label><select v-model="method" class="method-select"><option>支付宝</option><option>抖音支付</option><option>网银</option></select><p class="tiny muted note">充值完成后可在交易流水中查看记录。请核对充值金额及账户类型。</p><div class="modal-foot"><button class="btn" @click="modal = ''">取消</button><button class="btn primary" @click="confirmRecharge">充值</button></div></div></div>
  <div v-if="success" class="overlay" @click.self="success = false"><div class="modal small-modal success-modal"><button class="close" aria-label="关闭" @click="success = false">×</button><Icon icon="solar:check-circle-bold" /><h3>充值成功</h3><p>已向{{ active === 'basic' ? '基础保证金' : '体验保证金' }}充值 {{ money(demo.transactions[0]?.amount || 0) }}，余额与交易流水已更新。</p><div class="modal-foot"><button class="btn primary" @click="success = false">查看流水</button></div></div></div>
  <div v-if="extraDialog" class="overlay" @click.self="extraDialog = ''"><div class="modal small-modal"><button class="close" aria-label="关闭" @click="extraDialog = ''">×</button><h3>{{ extraDialog }}</h3><p>{{ extraDialog.includes('金额') ? '金额根据账户余额、经营类目与待处理售后计算，具体明细以当前账户记录为准。' : '暂无相关记录。您可以在交易流水中查询账户收支明细。' }}</p><div class="modal-foot"><button class="btn primary" @click="extraDialog = ''">确定</button></div></div></div>
</template>
