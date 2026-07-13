/**
 * 小习惯打卡页
 */
const { getToday } = require('../../utils/date.js')
const { KEYS, get, set } = require('../../utils/storage.js')

const DEFAULT_HABITS = [
  { id: 'water', name: '喝水', icon: '💧', unit: '杯', target: 8, isDefault: true },
  { id: 'toilet', name: '上厕所', icon: '🚽', unit: '次', target: 1, isDefault: true }
]

Page({
  data: {
    habits: [],
    records: {},
    today: '',
    showAddModal: false,
    newHabitName: '',
    newHabitUnit: '次',
    newHabitTarget: '',
    editingId: ''
  },

  onShow() {
    this.setData({ today: getToday() })
    this.initHabits()
    this.checkDailyReset()
    this.loadRecords()
    if (typeof this.getTabBar === 'function' && this.getTabBar()) {
      this.getTabBar().setData({ selected: 3 })
    }
  },

  initHabits() {
    let habits = get(KEYS.HABITS, null)
    if (!habits || habits.length === 0) {
      habits = DEFAULT_HABITS
      set(KEYS.HABITS, habits)
    }
    this.setData({ habits })
  },

  checkDailyReset() {
    const today = getToday()
    const lastReset = get(KEYS.HABIT_RESET_DATE, '')
    if (lastReset !== today) {
      // 新的一天，清空今日记录（保留习惯本身）
      set(KEYS.HABIT_RECORDS, {})
      set(KEYS.HABIT_RESET_DATE, today)
    }
  },

  loadRecords() {
    const records = get(KEYS.HABIT_RECORDS, {})
    const today = getToday()
    const habits = this.data.habits.map(h => ({
      ...h,
      count: records[h.id] && records[h.id][today] ? records[h.id][today] : 0
    }))
    this.setData({ habits, records })
  },

  updateCount(habitId, delta) {
    const today = getToday()
    const records = get(KEYS.HABIT_RECORDS, {})
    if (!records[habitId]) records[habitId] = {}
    const current = records[habitId][today] || 0
    const next = Math.max(0, current + delta)
    records[habitId][today] = next
    set(KEYS.HABIT_RECORDS, records)
    this.loadRecords()
  },

  onAdd(e) {
    const { habitId } = e.detail
    this.updateCount(habitId, 1)
  },

  onMinus(e) {
    const { habitId } = e.detail
    this.updateCount(habitId, -1)
  },

  onEdit(e) {
    const { habit } = e.detail
    if (habit.isDefault) return
    this.setData({
      showAddModal: true,
      newHabitName: habit.name,
      newHabitUnit: habit.unit,
      newHabitTarget: String(habit.target),
      editingId: habit.id
    })
  },

  onDelete(e) {
    const { habitId } = e.detail
    wx.showModal({
      title: '提示',
      content: '确定删除这个习惯吗？',
      success: (res) => {
        if (res.confirm) {
          const habits = get(KEYS.HABITS, []).filter(h => h.id !== habitId)
          set(KEYS.HABITS, habits)
          this.initHabits()
          this.loadRecords()
        }
      }
    })
  },

  openAddModal() {
    this.setData({
      showAddModal: true,
      newHabitName: '',
      newHabitUnit: '次',
      newHabitTarget: '',
      editingId: ''
    })
  },

  closeAddModal() {
    this.setData({ showAddModal: false })
  },

  onNameInput(e) {
    this.setData({ newHabitName: e.detail.value })
  },

  onUnitInput(e) {
    this.setData({ newHabitUnit: e.detail.value })
  },

  onTargetInput(e) {
    this.setData({ newHabitTarget: e.detail.value })
  },

  saveHabit() {
    const { newHabitName, newHabitUnit, newHabitTarget, editingId } = this.data
    const target = parseInt(newHabitTarget, 10)
    if (!newHabitName || !newHabitUnit || !target || target <= 0) {
      wx.showToast({ title: '请填写完整信息', icon: 'none' })
      return
    }

    const habits = get(KEYS.HABITS, [])
    if (editingId) {
      const index = habits.findIndex(h => h.id === editingId)
      if (index > -1) {
        habits[index] = { ...habits[index], name: newHabitName, unit: newHabitUnit, target }
      }
    } else {
      habits.push({
        id: 'h_' + Date.now(),
        name: newHabitName,
        icon: '✨',
        unit: newHabitUnit,
        target,
        isDefault: false
      })
    }

    set(KEYS.HABITS, habits)
    this.setData({ showAddModal: false })
    this.initHabits()
    this.loadRecords()
  }
})
