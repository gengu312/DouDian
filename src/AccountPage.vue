<script setup lang="ts">
import { ref } from 'vue'
import { Icon } from '@iconify/vue'
import { useRouter } from 'vue-router'
import { demo, money } from './demo'

const router = useRouter()
const dialog = ref('')
const dialogText: Record<string, string> = {
  '余额明细': '账户余额由可提现金额、售后预留金额与已冻结金额组成。此处为演示数据。',
  '提现记录': '暂无新的提现申请。当前内容仅供演示。',
  '预留明细': '售后预留金额将在满足结算条件后释放。',
  '冻结记录': '冻结记录及原因以平台实际数据为准。',
  '待结算明细': '待结算货款会在模拟的结算账期后转入账户余额。',
  '绑卡详情': '此演示站不会采集或保存银行卡信息。',
  '代扣授权': '此演示站不会发起真实代扣授权。',
  '止提记录': '暂无记录。',
  '账户历史余额': '历史余额以演示数据展示。',
  '常见问题': '本页仅演示账户中心的常见问题入口。',
}
const open = (name: string) => { dialog.value = name }
</script>

<template>
  <div class="page-title-card">账户中心</div>
  <section class="panel account-main">
    <div class="panel-heading">
      <div><span class="heading">货款账户</span><span class="tag-alert">限制提现</span><button class="text-link" @click="open('止提记录')">立即解除 ›</button></div>
      <div class="sub-actions"><button v-for="name in ['止提记录', '绑卡详情', '代扣授权', '账户历史余额']" :key="name" @click="open(name)">{{ name }}</button></div>
    </div>
    <div class="account-grid">
      <div class="balance-card">
        <div class="balance-top"><span class="muted">账户余额 <Icon icon="solar:question-circle-linear" /></span><strong>{{ money(demo.accountBalance) }}</strong><button class="text-link muted" @click="open('余额明细')">余额明细 ›</button><span class="account-count">◉ 共 1 个支付账户</span></div>
        <div class="balance-details">
          <div><span class="muted">可提现金额 ⓘ</span><b>{{ money(Math.max(0, demo.accountBalance - demo.reservedBalance - demo.frozenBalance)) }}</b><button class="btn primary" :disabled="demo.accountBalance <= demo.reservedBalance + demo.frozenBalance" @click="open('提现记录')">去提现</button><button class="btn" @click="open('提现记录')">提现记录</button></div>
          <div><span class="muted">售后预留金额 ⓘ</span><b>{{ money(demo.reservedBalance) }}</b><button class="btn" @click="open('预留明细')">预留明细</button></div>
          <div><span class="muted">已冻结金额 ⓘ</span><b>{{ money(demo.frozenBalance) }}</b><button class="btn" @click="open('冻结记录')">冻结记录</button></div>
        </div>
      </div>
      <div class="pending-card"><span class="muted">待结算金额 ⓘ</span><strong>{{ money(demo.pendingBalance) }}</strong><div class="settle-line">您的店铺货款结算账期为 <b>21</b> 天 ›</div><p class="tiny muted">如想查询经营类目费率，可点击 <button class="text-link" @click="open('待结算明细')">类目费率查询</button></p><button class="btn" @click="open('待结算明细')">明细</button></div>
    </div>
  </section>
  <section class="account-cards">
    <div class="panel feature-card"><div class="feature-heading"><span>保证金账户</span><small>用于保障商家日常经营及消费者售后体验</small></div><div class="deposit-stats"><div><small>基础保证金 ⓘ</small><b>{{ money(demo.basicDeposit) }}</b></div><div><small>体验保证金 ⓘ</small><b>{{ money(demo.experienceDeposit) }}</b></div><button class="btn" @click="router.push('/page/deposit')">详情</button></div><p class="muted tiny">若余额不足，平台将自动划扣货款进行充值</p></div>
    <div class="panel feature-card"><div class="feature-heading"><span>抖店钱包</span><small>用于物流、小额打款费用抵扣</small></div><small>账户余额</small><strong>¥—</strong><button class="btn float-btn" @click="open('抖店钱包')">去开通</button><p class="muted tiny">多种方式充值和提现，不收取手续费</p></div>
    <div class="panel feature-card"><div class="feature-heading"><span>抖店生意贷</span><small>抖音集团旗下贷款服务</small></div><small>可借额度</small><strong>¥10,027</strong><button class="btn float-btn" @click="open('抖店生意贷')">去借款</button><p class="muted tiny">贷款信息仅为演示展示</p></div>
  </section>
  <section class="panel faq"><h3><Icon icon="solar:question-circle-bold" /> 常见问题</h3><div><button v-for="q in ['营业执照注销之后提现规则是什么？', '主体变更后，旧主体的钱怎么提现？', '对公账户无法使用，货款怎么提现？', '没有对公账户，可以提到法人卡吗？', '提现收不到验证码，怎么办？', '提现成功但没到账，怎么办？']" :key="q" @click="open('常见问题')">•　{{ q }}</button></div></section>
  <div v-if="dialog" class="overlay" @click.self="dialog = ''"><div class="modal small-modal"><button class="close" aria-label="关闭" @click="dialog = ''">×</button><h3>{{ dialog }}</h3><p>{{ dialogText[dialog] || '此功能仅作演示，不会连接真实账户或发起交易。' }}</p><div class="modal-foot"><button class="btn primary" @click="dialog = ''">我知道了</button></div></div></div>
</template>
