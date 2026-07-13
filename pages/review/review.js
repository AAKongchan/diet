/**
 * 复盘页：日 / 周 / 月 / 季度复盘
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
    content: '',
    currentKey: ''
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
    const reviews = get(KEYS.REVIEWS, {})
    const content = (reviews[key] && reviews[key][currentKey]) || ''
    this.setData({ activeTab: key, currentKey, content })
  },

  onInput(e) {
    this.setData({ content: e.detail.value })
  },

  onSave() {
    const { activeTab, currentKey, content } = this.data
    const reviews = get(KEYS.REVIEWS, {})
    if (!reviews[activeTab]) reviews[activeTab] = {}
    reviews[activeTab][currentKey] = content
    set(KEYS.REVIEWS, reviews)
    wx.showToast({ title: '保存成功', icon: 'success' })
  },

  goToPlan() {
    wx.navigateTo({ url: '/pages/plan/plan' })
  }
})
