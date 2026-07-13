/**
 * 转盘页：随机抽取各地区食谱
 */
const { getRegions } = require('../../utils/recipe-data.js')

const COLORS = ['#4CAF50', '#2196F3', '#FF9800', '#9C27B0', '#F44336']

Page({
  data: {
    items: [],
    isSpinning: false,
    showResult: false,
    resultRecipe: null
  },

  onLoad() {
    const regions = getRegions()
    // 按地区分扇区，每个地区携带其全部食谱，结果再随机选一套
    const items = regions.map((region, index) => {
      const recipes = []
      ;['breakfast', 'lunch', 'dinner'].forEach(meal => {
        region.recipes[meal].forEach(recipe => {
          recipes.push({
            ...recipe,
            regionId: region.id,
            regionName: region.name,
            mealType: meal,
            mealName: meal === 'breakfast' ? '早餐' : meal === 'lunch' ? '午餐' : '晚餐'
          })
        })
      })
      return {
        id: region.id,
        name: region.name,
        color: COLORS[index % COLORS.length],
        recipes
      }
    })
    this.setData({ items })
  },

  onStart() {
    if (this.data.isSpinning || this.data.items.length === 0) return

    const targetIndex = Math.floor(Math.random() * this.data.items.length)
    this.setData({ isSpinning: true, showResult: false })

    const wheel = this.selectComponent('#recipeWheel')
    if (wheel) {
      wheel.spin(targetIndex, 3000)
    }
  },

  onWheelFinish(e) {
    const { item } = e.detail
    const recipes = item.recipes || []
    const recipe = recipes.length > 0
      ? recipes[Math.floor(Math.random() * recipes.length)]
      : null
    this.setData({
      isSpinning: false,
      resultRecipe: recipe,
      showResult: true
    })
  },

  closeResult() {
    this.setData({ showResult: false })
  }
})
