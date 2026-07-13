/**
 * 本地存储封装
 * 统一 StorageKey，集中处理读写与默认值
 */

const KEYS = {
  BMI_HISTORY: 'bmi_history',         // 体重历史 { date, weight, height, bmi }
  HABITS: 'habits',                   // 习惯列表 { id, name, icon, unit, target }
  HABIT_RECORDS: 'habit_records',     // 习惯每日记录 { habitId, date, count }
  REVIEWS: 'reviews',                 // 复盘内容 { daily/weekly/monthly/quarterly: { key: content } }
  PLANS: 'plans',                     // 计划内容 { daily/weekly/monthly/quarterly: { key: [items] } }
  HABIT_RESET_DATE: 'habit_reset_date' // 习惯最后重置日期
}

/**
 * 读取本地存储
 * @param {string} key
 * @param {*} defaultValue
 */
function get(key, defaultValue = null) {
  try {
    const value = wx.getStorageSync(key)
    return value !== undefined && value !== '' ? value : defaultValue
  } catch (e) {
    console.error('Storage get error:', e)
    return defaultValue
  }
}

/**
 * 写入本地存储
 * @param {string} key
 * @param {*} value
 */
function set(key, value) {
  try {
    wx.setStorageSync(key, value)
    return true
  } catch (e) {
    console.error('Storage set error:', e)
    return false
  }
}

/**
 * 删除本地存储
 * @param {string} key
 */
function remove(key) {
  try {
    wx.removeStorageSync(key)
    return true
  } catch (e) {
    console.error('Storage remove error:', e)
    return false
  }
}

module.exports = {
  KEYS,
  get,
  set,
  remove
}
