<script setup>
import { computed } from 'vue'
import { useConfigStore } from '../../stores/configStore'

const props = defineProps({
  city: Object,
})

// 🌟 부모에게 보낼 이벤트에 'delete-card'를 추가합니다.
const emit = defineEmits(['select-card', 'click-detail', 'delete-card'])

const configStore = useConfigStore()

const displayTemp = computed(() => {
  const rawTemp = props.city.temp
  if (configStore.unit === 'fahrenheit') {
    return Math.round((rawTemp * 9) / 5 + 32)
  }
  return rawTemp
})
</script>

<template>
  <div class="weather-card" @click="emit('select-card', city.name)">
    <div class="info">
      <h4 class="city-name">{{ city.name }} ({{ city.status }})</h4>
      <p class="temp">현재 기온: {{ displayTemp }}{{ configStore.unitSymbol }}</p>
      <span v-if="city.temp >= 25" class="badge hot">더움 (25도 이상)</span>
      <span v-else class="badge cool">선선함 (25도 미만)</span>
    </div>

    <!-- 🌟 버튼들을 나란히 배치하기 위해 div로 묶어줍니다 -->
    <div class="actions">
      <button class="detail-btn" @click.stop="emit('click-detail', city.id)">상세보기</button>

      <!-- 🌟 삭제 버튼 추가 (이벤트 버블링 방지를 위해 .stop 사용) -->
      <button class="delete-btn" @click.stop="emit('delete-card', city.id)">삭제 🗑️</button>
    </div>
  </div>
</template>

<style scoped>
.weather-card {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 15px;
  border: 1px solid #ebeef5;
  border-radius: 8px;
  margin-bottom: 10px;
  cursor: pointer;
  transition: background-color 0.2s;
}
.weather-card:hover {
  background-color: #f5f7fa;
}
.city-name {
  margin: 0 0 5px 0;
  font-size: 16px;
  color: #303133;
}
.temp {
  margin: 0 0 8px 0;
  font-size: 14px;
  color: #606266;
}
.badge {
  font-size: 12px;
  padding: 3px 8px;
  border-radius: 12px;
  color: white;
}
.badge.hot {
  background-color: #f56c6c;
}
.badge.cool {
  background-color: #409eff;
}

/* 🌟 버튼 영역 스타일 추가 */
.actions {
  display: flex;
  gap: 8px;
}
.detail-btn {
  padding: 8px 12px;
  background-color: #ffffff;
  border: 1px solid #dcdfe6;
  border-radius: 4px;
  cursor: pointer;
}
.detail-btn:hover {
  border-color: #c0c4cc;
  background-color: #ecf5ff;
}

/* 🌟 삭제 버튼 전용 스타일 추가 */
.delete-btn {
  padding: 8px 12px;
  background-color: #ff4d4f;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}
.delete-btn:hover {
  background-color: #ff7875;
}
</style>
