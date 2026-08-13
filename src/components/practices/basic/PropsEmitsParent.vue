<script setup>
import { ref } from 'vue'
import PropsEmitsChild from './PropsEmitsChild.vue'

// 1. 상위 컴포넌트의 로컬 반응형 상태 정의
const message = ref('Parent 초기 메시지')

// 2. 하위 컴포넌트의 커스텀 이벤트를 수신했을 때 실행될 핸들러 함수
// 인자(newValue)로 하위 컴포넌트가 보낸 페이로드가 자동 주입됩니다.
const handleUpdateRequest = (newValue) => {
  message.value = newValue
}
</script>

<template>
  <div class="practice-section" style="padding: 20px; font-family: sans-serif">
    <h2>Props & Emits 실습</h2>

    <div
      class="parent-container"
      style="border: 2px solid #bdc3c7; padding: 20px; border-radius: 8px"
    >
      <h3 style="color: #2c3e50">상위 컴포넌트 (Parent)</h3>
      <p>
        현재 로컬 데이터(State): <strong style="color: #27ae60">{{ message }}</strong>
      </p>
      <br />

      <!-- 자식 컴포넌트 호출 및 Props 전달, Emit 이벤트 수신 대기 -->
      <PropsEmitsChild :parent-data="message" @update-request="handleUpdateRequest" />
    </div>
  </div>
</template>
