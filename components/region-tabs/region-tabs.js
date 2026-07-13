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
      // 不修改内部 activeId，由父页面通过 props 控制
      this.triggerEvent('change', { id })
    }
  }
})
