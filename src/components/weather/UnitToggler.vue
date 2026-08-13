<script setup>
// Pinia 스토어 불러오기
import { useConfigStore } from '../../stores/configStore'

const configStore = useConfigStore()
</script>

<template>
  <div class="toggler-container">
    <span class="label">온도 단위: </span>
    <!-- 현재가 섭씨면 '화씨' 글자를, 화씨면 '섭씨' 글자를 보여줍니다 -->
    <button class="toggle-btn" @click="configStore.toggleUnit">
      {{ configStore.unit === 'celsius' ? '화씨(°F)' : '섭씨(°C)' }}로 전환 🔄
    </button>
  </div>
</template>

<style scoped>
.toggler-container {
  display: flex;
  align-items: center;
  gap: 10px;
}

.label {
  font-size: 14px;
  color: #606266;
  font-weight: bold;
}

.toggle-btn {
  padding: 8px 16px;
  background-color: #67c23a;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-size: 13px;
  font-weight: bold;
  transition: background-color 0.2s;
}

.toggle-btn:hover {
  background-color: #85ce61;
}
</style>
