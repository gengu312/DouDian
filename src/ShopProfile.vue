<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { Icon } from '@iconify/vue'
const router = useRouter()
const open = ref(false)
let closeTimer: ReturnType<typeof setTimeout>
function show() { clearTimeout(closeTimer); open.value = true }
function hide() { closeTimer = setTimeout(() => open.value = false, 140) }
function go(id: string) { open.value = false; router.push(`/page/${id}`) }
</script>

<template>
  <div class="profile-wrap" @mouseenter="show" @mouseleave="hide" @keydown.esc="open = false" @focusout="hide">
    <button class="shop-profile" :aria-expanded="open" aria-label="豆鲨包 店铺资料" @focus="show" @click="show">
      <img class="avatar" src="/assets/shop-avatar.jpg" alt="豆鲨包头像" />
      <span class="profile-label"><b>豆鲨包 <Icon :icon="open ? 'solar:alt-arrow-up-linear' : 'solar:alt-arrow-down-linear'" /></b><small>个人店　|　正常营业</small></span>
    </button>
    <section v-if="open" class="profile-popover" aria-label="店铺资料" @focusin="show">
      <div class="profile-summary"><img class="avatar" src="/assets/shop-avatar.jpg" alt="" /><div><strong>豆鲨包</strong><p>个人店　|　正常营业</p></div></div>
      <div class="profile-section"><button @click="go('shop')">店铺信息 <span>›</span></button><dl><dt>店铺ID</dt><dd>305208816</dd><dt>管理人</dt><dd>豆鲨包</dd><dt>开店时间</dt><dd>2026-09-08</dd></dl></div>
      <div class="profile-section"><button @click="go('login-accounts')">抖音官方账号 <span>›</span></button><dl><dt>抖音号</dt><dd class="profile-account"><img src="/assets/shop-avatar.jpg" alt="" /> 豆鲨包</dd></dl></div>
      <div class="profile-section"><button @click="go('login-accounts')">登录账号 <small>主账号</small><span>›</span></button><dl><dt>手机号</dt><dd>未绑定</dd></dl></div>
      <button class="profile-exit" @click="open = false">退出</button>
    </section>
  </div>
</template>
