/**
 * BMI 与体重管理页
 */
const { calculateBMI, getBMICategory, getSuggestion } = require('../../utils/bmi.js')
const { getToday } = require('../../utils/date.js')
const { KEYS, get, set } = require('../../utils/storage.js')

Page({
  data: {
    height: '',
    weight: '',
    bmi: 0,
    category: null,
    suggestion: '',
    history: [],
    chartData: []
  },

  onLoad() {
    this.loadHistory()
  },

  onShow() {
    this.loadHistory()
    if (typeof this.getTabBar === 'function' && this.getTabBar()) {
      this.getTabBar().setData({ selected: 2 })
    }
  },

  loadHistory() {
    const history = get(KEYS.BMI_HISTORY, [])
    // 按日期升序
    history.sort((a, b) => new Date(a.date) - new Date(b.date))
    this.setData({
      history: history.slice(-7).reverse(),
      chartData: history.slice(-30)
    })
  },

  onHeightInput(e) {
    this.setData({ height: e.detail.value })
  },

  onWeightInput(e) {
    this.setData({ weight: e.detail.value })
  },

  onCalculate() {
    const height = parseFloat(this.data.height)
    const weight = parseFloat(this.data.weight)
    if (!height || !weight || height <= 0 || weight <= 0) {
      wx.showToast({ title: '请输入有效的身高和体重', icon: 'none' })
      return
    }
    const bmi = calculateBMI(height, weight)
    const category = getBMICategory(bmi)
    const suggestion = getSuggestion(category.code)
    this.setData({ bmi, category, suggestion })
  },

  onRecord() {
    const height = parseFloat(this.data.height)
    const weight = parseFloat(this.data.weight)
    if (!height || !weight || height <= 0 || weight <= 0) {
      wx.showToast({ title: '请先输入身高和体重', icon: 'none' })
      return
    }

    const bmi = calculateBMI(height, weight)
    const today = getToday()
    const history = get(KEYS.BMI_HISTORY, [])

    // 同一天只保留一条，覆盖
    const filtered = history.filter(item => item.date !== today)
    filtered.push({ date: today, height, weight, bmi })

    set(KEYS.BMI_HISTORY, filtered)
    this.loadHistory()
    wx.showToast({ title: '记录成功', icon: 'success' })
  },

  onDeleteRecord(e) {
    const { date } = e.currentTarget.dataset
    wx.showModal({
      title: '提示',
      content: '确定删除这条记录吗？',
      success: (res) => {
        if (res.confirm) {
          const history = get(KEYS.BMI_HISTORY, [])
          const filtered = history.filter(item => item.date !== date)
          set(KEYS.BMI_HISTORY, filtered)
          this.loadHistory()
        }
      }
    })
  }
})
