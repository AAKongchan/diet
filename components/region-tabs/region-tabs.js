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

  data: {
    scrollLeft: 0
  },

  observers: {
    'activeId': function (id) {
      this.scrollToCenter(id)
    }
  },

  methods: {
    onTap(e) {
      const { id } = e.currentTarget.dataset
      if (id === this.data.activeId) return
      // 不修改内部 activeId，由父页面通过 props 控制
      this.triggerEvent('change', { id })
    },

    scrollToCenter(id) {
      if (!id) return
      // 延迟到下次渲染后执行，确保节点已布局
      wx.nextTick(() => {
        const query = wx.createSelectorQuery().in(this)
        query.select('.region-tabs').boundingClientRect()
        query.select('#tab-' + id).boundingClientRect()
        query.exec(res => {
          const viewRect = res[0]
          const tabRect = res[1]
          if (!viewRect || !tabRect) return
          const target = tabRect.left + tabRect.width / 2 - viewRect.width / 2
          this.setData({ scrollLeft: Math.max(0, target) })
        })
      })
    }
  }
})
