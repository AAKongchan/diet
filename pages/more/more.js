/**
 * 更多页：复盘与计划入口
 */
Page({
  data: {
    menus: [
      { id: 'review', name: '每日复盘', desc: '日 / 周 / 月 / 季度回顾', icon: '📝', color: '#4CAF50', url: '/pages/review/review' },
      { id: 'plan', name: '制定计划', desc: '日 / 周 / 月 / 季度目标', icon: '🎯', color: '#2196F3', url: '/pages/plan/plan' }
    ]
  },

  onShow() {
    if (typeof this.getTabBar === 'function' && this.getTabBar()) {
      this.getTabBar().setData({ selected: 4 })
    }
  },

  onNavigate(e) {
    const { url } = e.currentTarget.dataset
    wx.navigateTo({ url })
  }
})
