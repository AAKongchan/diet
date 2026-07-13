/**
 * 转盘页：随机抽取各地区食谱
 */
const { getRegions } = require('../../utils/recipe-data.js')

const COLORS = ['#4CAF50', '#2196F3', '#FF9800', '#9C27B0', '#F44336']
const MEAL_TYPES = [
  { key: 'all', name: '全部' },
  { key: 'breakfast', name: '早餐' },
  { key: 'lunch', name: '午餐' },
  { key: 'dinner', name: '晚餐' }
]

Page({
  data: {
    meals: MEAL_TYPES,
    activeMeal: 'all',
    items: [],
    isSpinning: false,
    showResult: false,
    resultRecipe: null
  },

  onLoad() {
    this.buildItems('all')
  },

  onShow() {
    if (typeof this.getTabBar === 'function' && this.getTabBar()) {
      this.getTabBar().setData({ selected: 1 })
    }
  },

  buildItems(mealType) {
    const regions = getRegions()
    const meals = mealType === 'all'
      ? ['breakfast', 'lunch', 'dinner']
      : [mealType]

    const items = regions.map((region, index) => {
      const recipes = []
      meals.forEach(meal => {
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
    this.setData({ items, activeMeal: mealType, showResult: false, resultRecipe: null })
  },

  onMealChange(e) {
    if (this.data.isSpinning) return
    const { key } = e.currentTarget.dataset
    if (key === this.data.activeMeal) return
    this.buildItems(key)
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
