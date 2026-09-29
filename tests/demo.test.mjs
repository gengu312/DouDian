import test from 'node:test'
import assert from 'node:assert/strict'

async function load(saved) {
  globalThis.localStorage = { getItem: () => saved === undefined ? null : JSON.stringify(saved), setItem() {} }
  return import(`../src/demo.ts?case=${Math.random()}`)
}

test('首次进入后充值再重置，流水与余额恢复初始值', async () => {
  const { demo, recharge, resetDemo } = await load()
  recharge('experience', 1)
  resetDemo()
  assert.equal(demo.transactions.length, 2)
  assert.equal(demo.experienceDeposit, 20000)
  recharge('experience', 2)
  resetDemo()
  assert.equal(demo.transactions.length, 2)
})

test('旧缓存中的空金额转换为数字，充值不发生字符串拼接', async () => {
  const { demo, recharge } = await load({ experienceDeposit: '' })
  recharge('experience', 10)
  recharge('experience', 20)
  assert.equal(demo.experienceDeposit, 30)
})

test('无效缓存金额回退默认值', async () => {
  const { demo } = await load({ basicDeposit: -1, accountBalance: 'abc' })
  assert.equal(demo.basicDeposit, 500)
  assert.equal(demo.accountBalance, 15800)
})

test('连续小数充值按分累加', async () => {
  const { demo, recharge } = await load({ experienceDeposit: 0 })
  recharge('experience', 0.1)
  recharge('experience', 0.2)
  assert.equal(demo.experienceDeposit, 0.3)
})

test('设置输入清空归零、非法值保留原金额、金额统一两位小数', async () => {
  const { normalizeBalance } = await load()
  assert.equal(normalizeBalance('', 100), 0)
  assert.equal(normalizeBalance('-1', 100), 100)
  assert.equal(normalizeBalance('abc', 100), 100)
  assert.equal(normalizeBalance('12.345', 100), 12.35)
})
