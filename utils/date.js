/**
 * 日期与周期处理工具
 */

/**
 * 格式化日期为 yyyy-mm-dd
 */
function formatDate(date) {
  const d = date instanceof Date ? date : new Date(date)
  const year = d.getFullYear()
  const month = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

/**
 * 获取今天的日期字符串
 */
function getToday() {
  return formatDate(new Date())
}

/**
 * 获取本周起始和结束日期（周一为起点）
 */
function getWeekRange(date = new Date()) {
  const d = new Date(date)
  const day = d.getDay() || 7
  const start = new Date(d)
  start.setDate(d.getDate() - day + 1)
  const end = new Date(start)
  end.setDate(start.getDate() + 6)
  return { start: formatDate(start), end: formatDate(end) }
}

/**
 * 获取本月起始和结束日期
 */
function getMonthRange(date = new Date()) {
  const year = date.getFullYear()
  const month = date.getMonth() + 1
  const lastDay = new Date(year, month, 0).getDate()
  return {
    start: `${year}-${String(month).padStart(2, '0')}-01`,
    end: `${year}-${String(month).padStart(2, '0')}-${String(lastDay).padStart(2, '0')}`
  }
}

/**
 * 获取本季度信息
 */
function getQuarterRange(date = new Date()) {
  const year = date.getFullYear()
  const month = date.getMonth()
  const quarter = Math.floor(month / 3) + 1
  const startMonth = quarter * 3 - 2
  const endMonth = quarter * 3
  const lastDay = new Date(year, endMonth, 0).getDate()
  return {
    year,
    quarter,
    start: `${year}-${String(startMonth).padStart(2, '0')}-01`,
    end: `${year}-${String(endMonth).padStart(2, '0')}-${String(lastDay).padStart(2, '0')}`,
    key: `${year}-Q${quarter}`
  }
}

/**
 * 判断是否为同一天
 */
function isSameDay(date1, date2) {
  return formatDate(date1) === formatDate(date2)
}

/**
 * 判断是否为同一周
 */
function isSameWeek(date1, date2) {
  const r1 = getWeekRange(date1)
  const d2 = formatDate(date2)
  return d2 >= r1.start && d2 <= r1.end
}

/**
 * 判断是否为同一月
 */
function isSameMonth(date1, date2) {
  const d1 = new Date(date1)
  const d2 = new Date(date2)
  return d1.getFullYear() === d2.getFullYear() && d1.getMonth() === d2.getMonth()
}

/**
 * 判断是否为同一季度
 */
function isSameQuarter(date1, date2) {
  const r1 = getQuarterRange(date1)
  const d2 = formatDate(date2)
  return d2 >= r1.start && d2 <= r1.end
}

module.exports = {
  formatDate,
  getToday,
  getWeekRange,
  getMonthRange,
  getQuarterRange,
  isSameDay,
  isSameWeek,
  isSameMonth,
  isSameQuarter
}
