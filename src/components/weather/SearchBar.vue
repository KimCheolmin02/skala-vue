<script setup>
// 부모로부터 검색어 데이터를 받습니다.
defineProps({
  query: String,
})

// 부모에게 보낼 커스텀 이벤트(update-query)를 등록합니다.
defineEmits(['update-query'])
</script>

<template>
  <div class="search-container">
    <!-- placeholder 부분을 영어 예시로 변경했습니다. -->
    <input
      type="text"
      :value="query"
      @input="$emit('update-query', $event.target.value)"
      placeholder="검색할 도시 이름 입력 (예: Seoul)"
      class="search-input"
    />
    <p class="search-help">
      검색 중인 도시: <strong>{{ query }}</strong>
    </p>
  </div>
</template>

<style scoped>
.search-container {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.search-input {
  padding: 10px 15px;
  font-size: 16px;
  border: 1px solid #dcdfe6;
  border-radius: 4px;
  outline: none;
}

.search-input:focus {
  border-color: #409eff;
}

.search-help {
  margin: 0;
  font-size: 13px;
  color: #606266;
}
</style>
