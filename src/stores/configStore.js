import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useConfigStore = defineStore('config', () => {
  // 1. State: 현재 온도 단위를 저장 (기본값 'celsius')
  const unit = ref('celsius')

  // 2. Getters: 현재 상태에 맞는 온도 기호를 반환
  const unitSymbol = computed(() => {
    return unit.value === 'celsius' ? '°C' : '°F'
  })

  // 3. Actions: 섭씨와 화씨를 토글(스위칭)하는 함수
  const toggleUnit = () => {
    unit.value = unit.value === 'celsius' ? 'fahrenheit' : 'celsius'
  }

  return { unit, unitSymbol, toggleUnit }
})
