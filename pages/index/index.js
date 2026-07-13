/**
 * 首页：地区健康饮食指南
 */
const { getRegions, getRegionById } = require('../../utils/recipe-data.js')

Page({
  data: {
    regions: [],
    activeRegionId: '',
    currentRegion: null,
    meals: [
      { key: 'breakfast', name: '早餐', color: '#FF9800', icon: '🌅' },
      { key: 'lunch', name: '午餐', color: '#4CAF50', icon: '☀️' },
      { key: 'dinner', name: '晚餐', color: '#2196F3', icon: '🌙' }
    ]
  },

  onLoad() {
    const regions = getRegions()
    const activeRegionId = regions[0].id
    this.setData({
      regions,
      activeRegionId,
      currentRegion: getRegionById(activeRegionId)
    })
  },

  onShow() {
    if (typeof this.getTabBar === 'function' && this.getTabBar()) {
      this.getTabBar().setData({ selected: 0 })
    }
  },

  onRegionChange(e) {
    const { id } = e.detail
    this.setData({
      activeRegionId: id,
      currentRegion: getRegionById(id)
    })
  }
})
