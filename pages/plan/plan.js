/**
 * 计划页：日 / 周 / 月 / 季度计划
 */
const { getToday, getWeekRange, getMonthRange, getQuarterRange } = require('../../utils/date.js')
const { KEYS, get, set } = require('../../utils/storage.js')

const TABS = [
  { key: 'daily', name: '日' },
  { key: 'weekly', name: '周' },
  { key: 'monthly', name: '月' },
  { key: 'quarterly', name: '季' }
]

Page({
  data: {
    tabs: TABS,
    activeTab: 'daily',
    currentKey: '',
    items: [],
    newPlan: ''
  },

  onLoad() {
    this.switchTab('daily')
  },

  onTabTap(e) {
    const { key } = e.currentTarget.dataset
    this.switchTab(key)
  },

  switchTab(key) {
    const keyMap = {
      daily: getToday(),
      weekly: getWeekRange().start,
      monthly: getMonthRange().start.slice(0, 7),
      quarterly: getQuarterRange().key
    }
    const currentKey = keyMap[key]
    const plans = get(KEYS.PLANS, {})
    const items = (plans[key] && plans[key][currentKey]) || []
    this.setData({ activeTab: key, currentKey, items, newPlan: '' })
  },

  onInput(e) {
    this.setData({ newPlan: e.detail.value })
  },

  addPlan() {
    const { activeTab, currentKey, newPlan, items } = this.data
    const text = newPlan.trim()
    if (!text) return

    const plans = get(KEYS.PLANS, {})
    if (!plans[activeTab]) plans[activeTab] = {}
    if (!plans[activeTab][currentKey]) plans[activeTab][currentKey] = []

    plans[activeTab][currentKey].push({
      id: 'p_' + Date.now(),
      text,
      done: false
    })

    set(KEYS.PLANS, plans)
    this.setData({ newPlan: '' })
    this.switchTab(activeTab)
  },

  togglePlan(e) {
    const { id } = e.currentTarget.dataset
    const { activeTab, currentKey, items } = this.data
    const plans = get(KEYS.PLANS, {})
    const list = plans[activeTab][currentKey] || []
    const item = list.find(i => i.id === id)
    if (item) {
      item.done = !item.done
      set(KEYS.PLANS, plans)
      this.setData({ items: list })
    }
  },

  deletePlan(e) {
    const { id } = e.currentTarget.dataset
    const { activeTab, currentKey } = this.data
    wx.showModal({
      title: '提示',
      content: '确定删除这条计划吗？',
      success: (res) => {
        if (res.confirm) {
          const plans = get(KEYS.PLANS, {})
          if (plans[activeTab] && plans[activeTab][currentKey]) {
            plans[activeTab][currentKey] = plans[activeTab][currentKey].filter(i => i.id !== id)
            set(KEYS.PLANS, plans)
            this.switchTab(activeTab)
          }
        }
      }
    })
  }
})
