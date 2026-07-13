/**
 * 地区切换 Tab 组件
 */
Component({
  properties: {
    regions: {
      type: Array,
      value: []
    },
    activeId: {
      type: String,
      value: ''
    }
  },

  methods: {
    onTap(e) {
      const { id } = e.currentTarget.dataset
      if (id === this.data.activeId) return
      this.setData({ activeId: id })
      this.triggerEvent('change', { id })
    }
  }
})
