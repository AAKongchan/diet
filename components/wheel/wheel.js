/**
 * 转盘组件
 * items: 转盘项数组，每项包含 name、color
 */
Component({
  properties: {
    items: {
      type: Array,
      value: []
    }
  },

  data: {
    rotation: 0,
    isSpinning: false
  },

  methods: {
    /**
     * 开始旋转
     * @param {number} targetIndex 目标索引
     * @param {number} duration 动画时长（毫秒）
     */
    spin(targetIndex, duration = 3000) {
      const { items, rotation, isSpinning } = this.data
      if (isSpinning || items.length === 0) return

      const count = items.length
      const baseDeg = 360 / count
      // 目标扇区中心角度（从顶部 0 度顺时针计算）
      const targetCenterDeg = targetIndex * baseDeg + baseDeg / 2
      // 转盘需要逆时针旋转，使目标项停在顶部指针处
      // 多转 2 圈（720°）加目标偏移
      const extraRounds = 720
      const newRotation = rotation + extraRounds + targetCenterDeg

      this.setData({ isSpinning: true, rotation: newRotation })

      setTimeout(() => {
        this.setData({ isSpinning: false })
        this.triggerEvent('finish', { item: items[targetIndex], index: targetIndex })
      }, duration)
    }
  }
})
