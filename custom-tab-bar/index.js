/**
 * 自定义底部 TabBar
 */
Component({
  data: {
    selected: 0,
    color: '#999999',
    selectedColor: '#4CAF50',
    list: [
      { pagePath: '/pages/index/index', text: '指南', icon: '📖' },
      { pagePath: '/pages/lottery/lottery', text: '转盘', icon: '🎯' },
      { pagePath: '/pages/bmi/bmi', text: 'BMI', icon: '⚖️' },
      { pagePath: '/pages/habits/habits', text: '习惯', icon: '✅' },
      { pagePath: '/pages/more/more', text: '更多', icon: '⋮' }
    ]
  },

  methods: {
    switchTab(e) {
      const { index } = e.currentTarget.dataset
      const url = this.data.list[index].pagePath
      wx.switchTab({ url })
    }
  }
})
