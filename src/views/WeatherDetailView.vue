<script setup>
import { ref, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import axios from 'axios' // 🌟 axios 추가

const route = useRoute()
const router = useRouter()

const cityData = ref(null)
const isLoading = ref(true)

const API_KEY = import.meta.env.VITE_API_KEY

onMounted(async () => {
  // 메인 화면에서 넘어온 도시 고유 ID (예: 1835848)
  const targetId = route.params.cityId

  try {
    // 🌟 이름(q=) 대신 정확한 도시 아이디(id=)로 API 통신
    const URL = `https://api.openweathermap.org/data/2.5/weather?id=${targetId}&appid=${API_KEY}&units=metric&lang=kr`
    const response = await axios.get(URL)
    const data = response.data

    // 받아온 실시간 데이터를 화면 변수에 예쁘게 매핑
    cityData.value = {
      name: data.name,
      temp: Math.round(data.main.temp),
      status: data.weather[0].description,
      humidity: data.main.humidity + '%',
      wind: data.wind.speed + 'm/s',
    }
  } catch (error) {
    console.error('상세 날씨 API 호출 실패:', error)
  } finally {
    isLoading.value = false
  }
})
</script>

<template>
  <div
    style="
      padding: 30px;
      background-color: white;
      border-radius: 8px;
      box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.05);
    "
  >
    <h2 style="color: #2c3e50; margin-top: 0">지역별 실시간 기상 관측 정보</h2>
    <hr style="border: 0; border-top: 1px solid #ebeef5; margin: 20px 0" />

    <div v-if="isLoading" style="text-align: center; color: #409eff; padding: 40px 0">
      상세 기상 데이터를 로딩 중입니다... ⏳
    </div>

    <div v-else-if="cityData" style="color: #606266; line-height: 1.8">
      <h3 style="color: #409eff; font-size: 20px">📍 {{ cityData.name }}</h3>
      <p><strong>실시간 기온:</strong> {{ cityData.temp }}°C</p>
      <p><strong>기상 현황:</strong> {{ cityData.status }}</p>
      <p><strong>대기 습도:</strong> {{ cityData.humidity }}</p>
      <p><strong>현재 풍속:</strong> {{ cityData.wind }}</p>
    </div>

    <div v-else style="color: #f56c6c; padding: 20px 0">
      데이터를 불러올 수 없습니다. 네트워크 상태나 API 키를 확인해 주세요.
    </div>

    <button
      @click="router.push('/')"
      style="
        margin-top: 30px;
        padding: 10px 15px;
        border: 1px solid #dcdfe6;
        background-color: #fff;
        cursor: pointer;
        border-radius: 4px;
        color: #606266;
      "
    >
      ⬅️ 메인 대시보드로 돌아가기
    </button>
  </div>
</template>
