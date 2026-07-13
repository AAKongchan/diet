/**
 * 习惯打卡项组件
 */
Component({
  properties: {
    habit: {
      type: Object,
      value: {}
    }
  },

  methods: {
    onAdd() {
      this.triggerEvent('add', { habitId: this.data.habit.id })
    },
    onMinus() {
      this.triggerEvent('minus', { habitId: this.data.habit.id })
    },
    onEdit() {
      this.triggerEvent('edit', { habit: this.data.habit })
    },
    onDelete() {
      this.triggerEvent('delete', { habitId: this.data.habit.id })
    }
  }
})
