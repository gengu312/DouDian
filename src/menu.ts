export type MenuItem = { id: string; name: string; source: string; kind: 'table' | 'cards' | 'dashboard' | 'form'; tabs?: string[] }
export type MenuGroup = { name: string; icon: string; sections: { label?: string; items: MenuItem[] }[] }

const item = (id: string, name: string, source: string, kind: MenuItem['kind'] = 'table', tabs?: string[]): MenuItem => ({ id, name, source, kind, tabs })

export const groups: MenuGroup[] = [
  { name: '常用', icon: 'solar:widget-2-linear', sections: [{ items: [
    item('products', '商品管理', '/ffa/g/list'), item('orders', '订单管理', '/ffa/morder/order/list'), item('aftersale', '售后工作台', '/ffa/merchant-aftersale-workbench/aftersale/list'), item('account', '账户中心', '/ffa/fund-control/account-center'),
  ] }] },
  { name: '流量', icon: 'solar:chart-square-linear', sections: [
    { label: '流量运营', items: [item('search', '搜索运营', '/ffa/mcompass/search', 'dashboard'), item('short-video', '短视频运营', '/ffa/content-tool/short-video', 'dashboard'), item('live', '直播管理', '/ffa/content-tool/shop-live', 'table'), item('image-text', '图文运营', '/ffa/content-tool/image-text-operation', 'dashboard'), item('mall', '商城运营', '/ffa/growth-common/growth-shelf', 'dashboard'), item('recommend-card', '推荐卡运营', '/ffa/recommend-card/home', 'dashboard')] },
    { label: '营销活动', items: [item('campaigns', '活动广场', '/ffa/merchant/campaign-square', 'cards'), item('price-tool', '优价推手', '/ffa/priceTool/optimizePrice', 'table'), item('marketing-tools', '营销工具', '/ffa/marketing/home', 'cards'), item('coupons', '优惠券', '/ffa/marketing/coupon/home', 'table'), item('discounts', '单品直降', '/ffa/marketing/tools/limitsales', 'table'), item('marketing', '营销管理', '/ffa/marketing/discount-query', 'table')] },
    { label: '付费推广', items: [item('qianchuan', '千川推广', '/ffa/ad/promotion-v2', 'dashboard'), item('alliance', '联盟推广', '/ffa/buyin/shop_smallshop', 'dashboard')] },
  ] },
  { name: '订单发货', icon: 'solar:box-linear', sections: [{ items: [
    item('orders', '订单管理', '/ffa/morder/order/list'), item('vouchers', '卡券管理', '/ffa/morder/o2o/poi-verify'), item('delivery', '发货中心', '/ffa/morder/logistics/ewaybill-delivery'), item('order-report', '订单报备', '/ffa/govern-order-report/order_entry'), item('parcels', '包裹中心', '/ffa/logistics/parcelCenter'), item('logistics-tools', '物流工具', '/ffa/morder/logistics/freight-list', 'cards'), item('ewaybill', '电子面单', '/ffa/logistics-project/eBill/landing'), item('logistics-service', '物流服务', '/ffa/logistics-project/logistics-service/main', 'cards'), item('logistics-diagnosis', '物流诊断', '/ffa/logistics-project/optimize', 'dashboard'), item('quality-orders', '质检订单管理', '/ffa/qic/order/quality-control/binding-code'),
  ] }] },
  { name: '售后', icon: 'solar:chat-round-dots-linear', sections: [{ items: [
    item('aftersale', '售后工作台', '/ffa/merchant-aftersale-workbench/aftersale/list', 'table', ['售后管理', '售后自动审核', '售后挽单助手']), item('service-tickets', '服务工单', '/ffa/task-order/service'), item('consumer-rights', '消费者权益', '/ffa/maftersale/privileges/consumer-rights', 'cards'), item('insurance', '保险服务', 'https://center.baohuaxia.com/', 'cards'), item('small-payment', '小额打款', '/ffa/maftersale/aftersale/part-pay'), item('intercept', '快递拦截管理', '/ffa/logistics/logistics/interceptModule'), item('after-assistant', '售后小助手', '/ffa/merchant-aftersale-assistant/home', 'cards'), item('save-order', '售后挽单助手', '/ffa/maftersale/aftersale/redeem/assistant', 'cards'),
  ] }] },
  { name: '商品', icon: 'solar:bag-2-linear', sections: [{ items: [
    item('product-create', '商品创建', '/ffa/g/create', 'form'), item('products', '商品管理', '/ffa/g/list', 'table', ['售卖中', '已下架', '审核中', '审核驳回', '草稿箱']), item('reviews', '评价管理', '/ffa/maftersale/comment'), item('stock', '库存管理', '/ffa/morder/stock-manage/list'), item('channel-products', '渠道品管理', '/ffa/g/channel-goods/list'), item('product-diagnosis', '商品诊断', '/ffa/g/diagnose', 'dashboard'), item('hosting', '商品托管', '/ffa/smart-hosting/home', 'cards'), item('business', '商机中心', '/ffa/bu/NewBusinessCenter', 'cards'), item('product-growth', '商品成长', '/ffa/pg/ProductGrowthCenter', 'dashboard'), item('product-tools', '商品工具', '/ffa/menu_tools/goods_tools', 'cards'), item('materials', '商品素材', '/ffa/creative/material-production', 'cards'), item('source-goods', '源头好货', '/ffa/distribution-selected/', 'cards'),
  ] }] },
  { name: '店铺', icon: 'solar:shop-linear', sections: [{ items: [
    item('shop', '店铺管理', '/ffa/grs-new/qualification/common-tools', 'cards', ['常用工具', '店铺信息', '店铺设置', '店铺资质', '店铺安全锁']), item('login-accounts', '账号管理', '/ffa/w/login/account'), item('experience-score', '商家体验分', '/ffa/eco/experience-score', 'dashboard'), item('violations', '违规管理', '/ffa/govern-guarantee/regulation'), item('appeals', '申诉与举报', '/ffa/govern-guarantee/appeal'), item('decoration', '店铺装修', '/ffa/shop/decorate/selection/list', 'cards'), item('merchant-rights', '商家权益', '/ffa/growth-merchant/rights', 'cards'), item('close-shop', '申请关店', '/ffa/gov/closeV2', 'form'),
  ] }] },
  { name: '用户', icon: 'solar:user-rounded-linear', sections: [{ items: [item('users', '用户运营', '/ffa/mvip/consumer', 'dashboard', ['用户运营', '购物粉丝团'])] }] },
  { name: '资金', icon: 'solar:card-linear', sections: [{ items: [
    item('account', '账户中心', '/ffa/fund-control/account-center'), item('deposit', '保证金账户', '/ffa/content/shop_deposit'), item('loans', '抖店贷款', '/ffa/ml/home', 'dashboard'), item('bills', '账单管理', '/ffa/fxg-bill/fund-detail-bill', 'table', ['资金账单', '待结算订单', '结算账单', '赔付账单', '保费扣除明细', '支付补贴账单']), item('rebate', '返佣管理', '/ffa/p-new/rebate-center'), item('invoice', '发票管理', '/ffa/m-invoice/merchant-invoice'), item('history', '历史报表', '/ffa/fxg-bill/history-report'),
  ] }] },
]

export const allItems = groups.flatMap(group => group.sections.flatMap(section => section.items))
export const uniqueItems = Array.from(new Map(allItems.map(entry => [entry.id, entry])).values())
export const findItem = (id: string) => uniqueItems.find(entry => entry.id === id)
