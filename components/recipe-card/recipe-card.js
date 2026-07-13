/**
 * 食谱卡片组件
 */
Component({
  properties: {
    mealType: {
      type: String,
      value: '早餐'
    },
    mealColor: {
      type: String,
      value: '#4CAF50'
    },
    recipe: {
      type: Object,
      value: {}
    }
  }
})
