<script setup>
import { RouterLink, RouterView } from 'vue-router'
// 방금 만든 토글 컴포넌트를 불러옵니다.
import UnitToggler from './components/weather/UnitToggler.vue'
</script>

<template>
  <div id="app">
    <nav class="navbar">
      <div class="nav-links">
        <RouterLink to="/" class="nav-link">🏠 날씨 대시보드</RouterLink>
        <RouterLink to="/about" class="nav-link">ℹ️ 서비스 소개</RouterLink>
      </div>

      <!-- 🌟 네비게이션 바 우측에 토글 버튼 배치 -->
      <UnitToggler />
    </nav>

    <main class="main-content">
      <RouterView />
    </main>
  </div>
</template>

<style scoped>
.navbar {
  background-color: #ffffff;
  padding: 15px 30px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.05);
  display: flex;
  justify-content: space-between; /* 양쪽 끝으로 밀어내어 배치 */
  align-items: center; /* 수직 중앙 정렬 */
  margin-bottom: 30px;
}

.nav-links {
  display: flex;
  gap: 20px;
}

.nav-link {
  text-decoration: none;
  color: #606266;
  font-weight: bold;
  padding: 8px 16px;
  border-radius: 4px;
  transition: all 0.2s;
}

.nav-link:hover {
  background-color: #f5f7fa;
  color: #409eff;
}

.router-link-active {
  color: #409eff;
  background-color: #ecf5ff;
}

.main-content {
  max-width: 800px;
  margin: 0 auto;
  padding: 0 20px;
}
</style>
