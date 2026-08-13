<script setup>
import { ref, computed } from 'vue'

// 🌟 만들어둔 부품 3가지를 모두 불러옵니다!
import BaseDashboardCard from './BaseDashboardCard.vue'
import SearchBar from './SearchBar.vue'
import WeatherCard from './WeatherCard.vue'

const weatherList = ref([
  { id: 'city_01', name: '서울', temp: 28, status: '맑음' },
  { id: 'city_02', name: '수원', temp: 24, status: '비' },
  { id: 'city_03', name: '부산', temp: 26, status: '구름' },
  { id: 'city_04', name: '울산', temp: 25, status: '맑음' },
])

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

const handleClickDetail = (name, status) => {
  window.alert(`${name}의 현재 날씨는 [${status}] 상태입니다.`)
}
</script>

<template>
  <div style="padding: 20px; max-width: 600px; margin: 0 auto; font-family: sans-serif">
    <h2 style="color: #2c3e50; margin-bottom: 25px">🌤️ 지역별 날씨 대시보드</h2>

    <!-- 1번 틀: 도시 검색 (Slot 활용) -->
    <BaseDashboardCard title="🔍 도시 검색">
      <!-- SearchBar에서 쏜 이벤트를 받아 handleUpdateQuery 함수 실행 -->
      <SearchBar :query="searchQuery" @update-query="handleUpdateQuery" />
    </BaseDashboardCard>

    <!-- 2번 틀: 지역별 날씨 현황 (Slot 활용) -->
    <BaseDashboardCard title="📺 지역별 날씨 현황">
      <!-- 필터링된 배열을 v-for로 돌며 WeatherCard를 반복 생성 -->
      <WeatherCard
        v-for="city in filteredWeatherList"
        :key="city.id"
        :city="city"
        @select-card="handleSelectCard"
        @click-detail="handleClickDetail"
      />

      <!-- 검색 결과가 없을 때 방어막 역할 -->
      <div
        v-if="filteredWeatherList.length === 0"
        style="text-align: center; color: #999; padding: 20px"
      >
        검색 결과가 일치하는 도시가 없습니다.
      </div>
    </BaseDashboardCard>

    <!-- 🌟 상태 메시지를 전체 레이아웃의 가장 아래로 이동했습니다 -->
    <div style="text-align: center; margin-top: 40px; color: #7f8c8d; font-size: 15px">
      {{ selectedCityInfo }}
    </div>
  </div>
</template>
