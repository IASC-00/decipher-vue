import { defineStore } from 'pinia'

export const useLogicStore = defineStore('logic', {
  state: () => ({
    complexity: 1,
    nestedDepth: 2,
    activeSegments: [],
    discoveredRules: []
  }),
  actions: {
    addSegment(segment) {
      this.activeSegments.push(segment)
      if (this.activeSegments.length > this.nestedDepth) {
        this.complexity += 1
      }
    },
    discoverRule(rule) {
      if (!this.discoveredRules.includes(rule)) {
        this.discoveredRules.push(rule)
      }
    }
  }
})
