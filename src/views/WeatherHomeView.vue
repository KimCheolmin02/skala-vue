<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import axios from 'axios'

import BaseDashboardCard from '../components/weather/BaseDashboardCard.vue'
import SearchBar from '../components/weather/SearchBar.vue'
import WeatherCard from '../components/weather/WeatherCard.vue'
import { ElMessage } from 'element-plus'

const router = useRouter()

const API_KEY = import.meta.env.VITE_API_KEY

const weatherList = ref([])
const isLoading = ref(false)

const fetchCityWeather = async (cityName) => {
  try {
    const URL = `https://api.openweathermap.org/data/2.5/weather?q=${cityName}&appid=${API_KEY}&units=metric&lang=kr`
    const response = await axios.get(URL)
    const data = response.data

    weatherList.value.push({
      id: data.id,
      name: data.name,
      temp: Math.round(data.main.temp),
      status: data.weather[0].description,
    })
  } catch (error) {
    console.error(`${cityName} 날씨를 가져오는데 실패했습니다:`, error)
  }
}

onMounted(async () => {
  isLoading.value = true
  const defaultCities = ['Seoul', 'Suwon', 'Busan', 'Ulsan']
  await Promise.all(defaultCities.map((city) => fetchCityWeather(city)))
  isLoading.value = false
})

const searchQuery = ref('')
const selectedCityInfo = ref('카드를 클릭하거나 검색해 보세요.')

const filteredWeatherList = computed(() => {
  if (!searchQuery.value) return weatherList.value
  return weatherList.value.filter((city) => city.name.includes(searchQuery.value))
})

const handleUpdateQuery = (query) => {
  searchQuery.value = query
}

const handleSelectCard = (name) => {
  selectedCityInfo.value = `${name}이(가) 선택되었습니다.`
}

// 🌟 상세보기 함수 (1개만 존재해야 합니다)
const handleClickDetail = (cityId) => {
  router.push('/weather/' + cityId)
}

// 🌟 삭제 함수
const handleDeleteCard = (targetId) => {
  weatherList.value = weatherList.value.filter((city) => city.id !== targetId)

  // 🌟 밋밋한 텍스트 대신 Element Plus의 성공 알림창을 띄웁니다!
  ElMessage({
    message: '선택한 도시의 카드가 삭제되었습니다.',
    type: 'success',
    duration: 2000,
  })
}
</script>

<template>
  <div style="padding: 20px; max-width: 600px; margin: 0 auto; font-family: sans-serif">
    <h2 style="color: #2c3e50; margin-bottom: 25px">🌤️ 실시간 지역별 날씨 대시보드</h2>

    <BaseDashboardCard title="🔍 도시 검색 (새로운 도시 추가)">
      <SearchBar :query="searchQuery" @update-query="handleUpdateQuery" />

      <!-- 🌟 입력한 도시의 날씨를 외부 API에서 실시간으로 당겨오는 버튼 추가 -->
      <button
        @click="fetchCityWeather(searchQuery)"
        style="
          width: 100%;
          margin-top: 10px;
          padding: 10px;
          background-color: #409eff;
          color: white;
          border: none;
          border-radius: 4px;
          cursor: pointer;
        "
      >
        API 서버에서 날씨 불러오기 ⚡
      </button>
    </BaseDashboardCard>

    <BaseDashboardCard title="📺 지역별 실시간 날씨 현황">
      <div v-if="isLoading" style="text-align: center; color: #409eff; padding: 20px">
        위성 데이터를 수신 중입니다... 📡
      </div>

      <template v-else>
        <WeatherCard
          v-for="city in filteredWeatherList"
          :key="city.id"
          :city="city"
          @select-card="handleSelectCard"
          @click-detail="handleClickDetail"
          @delete-card="handleDeleteCard"
        />

        <div
          v-if="filteredWeatherList.length === 0"
          style="text-align: center; color: #999; padding: 20px"
        >
          목록에 없는 도시입니다. 검색창에 영어(예: London) 또는 한글로 입력 후 '불러오기'를
          눌러보세요.
        </div>
      </template>
    </BaseDashboardCard>

    <div style="text-align: center; margin-top: 40px; color: #7f8c8d; font-size: 15px">
      {{ selectedCityInfo }}
    </div>
  </div>
</template>
