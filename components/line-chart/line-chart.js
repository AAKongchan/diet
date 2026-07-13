/**
 * 体重折线图组件（基于 Canvas 2D）
 */
Component({
  properties: {
    data: {
      type: Array,
      value: []
    }
  },

  observers: {
    'data': function(data) {
      if (data && data.length > 0) {
        this.drawChart(data)
      }
    }
  },

  data: {
    pixelRatio: 1
  },

  lifetimes: {
    attached() {
      const sysInfo = wx.getWindowInfo ? wx.getWindowInfo() : wx.getSystemInfoSync()
      this.setData({ pixelRatio: sysInfo.pixelRatio || 1 })
    },

    ready() {
      if (this.data.data && this.data.data.length > 0) {
        this.drawChart(this.data.data)
      }
    }
  },

  methods: {
    drawChart(rawData) {
      const query = this.createSelectorQuery()
      query.select('#lineCanvas')
        .fields({ node: true, size: true })
        .exec((res) => {
          if (!res[0]) return
          const canvas = res[0].node
          const ctx = canvas.getContext('2d')
          const { width, height } = res[0]
          const dpr = this.data.pixelRatio

          canvas.width = width * dpr
          canvas.height = height * dpr
          ctx.scale(dpr, dpr)

          const data = rawData.slice(-30)
          const padding = { top: 30, right: 20, bottom: 40, left: 44 }
          const chartWidth = width - padding.left - padding.right
          const chartHeight = height - padding.top - padding.bottom

          ctx.clearRect(0, 0, width, height)

          const weights = data.map(d => d.weight)
          let minW = Math.min(...weights)
          let maxW = Math.max(...weights)
          if (minW === maxW) {
            minW -= 2
            maxW += 2
          }
          const range = maxW - minW

          // 网格线
          ctx.strokeStyle = '#E8E8E8'
          ctx.lineWidth = 1
          for (let i = 0; i <= 4; i++) {
            const y = padding.top + chartHeight * i / 4
            ctx.beginPath()
            ctx.moveTo(padding.left, y)
            ctx.lineTo(width - padding.right, y)
            ctx.stroke()

            const label = (maxW - range * i / 4).toFixed(1)
            ctx.fillStyle = '#999999'
            ctx.font = '10px sans-serif'
            ctx.textAlign = 'right'
            ctx.fillText(label, padding.left - 8, y + 3)
          }

          // 坐标轴
          ctx.strokeStyle = '#CCCCCC'
          ctx.lineWidth = 1
          ctx.beginPath()
          ctx.moveTo(padding.left, padding.top)
          ctx.lineTo(padding.left, height - padding.bottom)
          ctx.lineTo(width - padding.right, height - padding.bottom)
          ctx.stroke()

          // 数据点
          const points = data.map((item, index) => {
            const x = padding.left + chartWidth * index / (data.length - 1 || 1)
            const y = padding.top + chartHeight * (1 - (item.weight - minW) / range)
            return { x, y, ...item }
          })

          // 折线
          if (points.length > 1) {
            ctx.strokeStyle = '#4CAF50'
            ctx.lineWidth = 2
            ctx.beginPath()
            ctx.moveTo(points[0].x, points[0].y)
            for (let i = 1; i < points.length; i++) {
              ctx.lineTo(points[i].x, points[i].y)
            }
            ctx.stroke()
          }

          // 点和标签
          points.forEach((p, index) => {
            ctx.fillStyle = '#FFFFFF'
            ctx.beginPath()
            ctx.arc(p.x, p.y, 4, 0, Math.PI * 2)
            ctx.fill()

            ctx.strokeStyle = '#4CAF50'
            ctx.lineWidth = 2
            ctx.beginPath()
            ctx.arc(p.x, p.y, 4, 0, Math.PI * 2)
            ctx.stroke()

            // 仅显示首尾及中间部分日期
            if (index === 0 || index === points.length - 1 || index % Math.ceil(points.length / 4) === 0) {
              const dateStr = p.date.slice(5)
              ctx.fillStyle = '#999999'
              ctx.font = '10px sans-serif'
              ctx.textAlign = 'center'
              ctx.fillText(dateStr, p.x, height - padding.bottom + 18)
            }
          })
        })
    }
  }
})
