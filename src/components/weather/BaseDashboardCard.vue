<script setup>
// 부모로부터 카드 제목을 전달받습니다.
defineProps({
  title: String,
})
</script>

<template>
  <div class="dashboard-card">
    <div class="card-header">
      <!-- 전달받은 제목을 출력합니다 -->
      <h3>{{ title }}</h3>
    </div>
    <div class="card-body">
      <!-- 🌟 핵심: 부모 컴포넌트가 HTML 알맹이를 찔러넣을 수 있는 빈 공간(Slot)입니다 -->
      <slot>기본 콘텐츠가 들어가는 자리입니다.</slot>
    </div>
  </div>
</template>

<style scoped>
/* 카드 디자인을 공통화합니다 */
.dashboard-card {
  border: 1px solid #dcdfe6;
  border-radius: 8px;
  margin-bottom: 20px;
  background-color: #ffffff;
  box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.05);
}

.card-header {
  padding: 15px 20px;
  border-bottom: 1px solid #ebeef5;
  background-color: #fcfcfd;
  border-top-left-radius: 8px;
  border-top-right-radius: 8px;
}

.card-header h3 {
  margin: 0;
  color: #303133;
  font-size: 16px;
}

.card-body {
  padding: 20px;
}
</style>
