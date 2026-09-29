import { reactive, watch } from 'vue'

export type Transaction = {
  id: string
  date: string
  amount: number
  account: 'basic' | 'experience'
  type: string
  status: string
  note: string
}

export type DemoState = {
  accountBalance: number
  pendingBalance: number
  frozenBalance: number
  reservedBalance: number
  basicDeposit: number
  experienceDeposit: number
  transactions: Transaction[]
}

const defaults: DemoState = {
  accountBalance: 15800,
  pendingBalance: 4600,
  frozenBalance: 3200,
  reservedBalance: 500,
  basicDeposit: 500,
  experienceDeposit: 20000,
  transactions: [
    { id: 'B202609290001', date: '2026-09-29 15:08:23', amount: 500, account: 'basic', type: '充值', status: '成功', note: '基础保证金充值' },
    { id: 'E202609290001', date: '2026-09-29 15:02:11', amount: 20000, account: 'experience', type: '充值', status: '成功', note: '体验保证金充值' },
  ],
}

const key = 'doudian-demo-state-v1'
let saved: Partial<DemoState> = {}
try { saved = JSON.parse(localStorage.getItem(key) || '{}') as Partial<DemoState> } catch { /* invalid local demo data */ }
export const balanceFields = ['accountBalance', 'pendingBalance', 'frozenBalance', 'reservedBalance', 'basicDeposit', 'experienceDeposit'] as const
export function normalizeBalance(value: unknown, fallback = 0): number {
  const number = typeof value === 'number' || typeof value === 'string' ? Number(value) : NaN
  return Number.isFinite(number) && number >= 0 && number <= Number.MAX_SAFE_INTEGER / 100 ? Math.round(number * 100) / 100 : fallback
}
const initial = structuredClone(defaults)
for (const field of balanceFields) initial[field] = normalizeBalance(saved?.[field], defaults[field])
if (Array.isArray(saved?.transactions)) initial.transactions = saved.transactions
export const demo = reactive<DemoState>(initial)
watch(demo, value => localStorage.setItem(key, JSON.stringify(value)), { deep: true })

export const money = (value: number) => '¥' + value.toLocaleString('zh-CN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })

export function recharge(account: Transaction['account'], amount: number) {
  const field = account === 'basic' ? 'basicDeposit' : 'experienceDeposit'
  demo[field] = (Math.round(normalizeBalance(demo[field]) * 100) + Math.round(amount * 100)) / 100
  demo.transactions.unshift({
    id: `${account === 'basic' ? 'B' : 'E'}${Date.now()}`,
    date: new Date().toLocaleString('sv-SE', { hour12: false }),
    amount,
    account,
    type: '充值',
    status: '成功',
    note: account === 'basic' ? '基础保证金充值' : '体验保证金充值',
  })
}

export function resetDemo() {
  Object.assign(demo, structuredClone(defaults))
}
