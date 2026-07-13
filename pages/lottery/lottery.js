/**
 * 转盘页：随机抽取各地区食谱
 */
const { getAllRecipes } = require('../../utils/recipe-data.js')

const COLORS = ['#4CAF50', '#2196F3', '#FF9800', '#9C27B0', '#F44336', '#00BCD4', '#8BC34A', '#FF5722', '#3F51B5', '#009688']

Page({
  data: {
    items: [],
    isSpinning: false,
    showResult: false,
    resultRecipe: null
  },

  onLoad() {
    const recipes = getAllRecipes()
    const items = recipes.map((item, index) => ({
      ...item,
      name: item.name,
      color: COLORS[index % COLORS.length]
    }))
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
    this.setData({
      isSpinning: false,
      resultRecipe: item,
      showResult: true
    })
  },

  closeResult() {
    this.setData({ showResult: false })
  }
})
