import { createRouter, createWebHistory } from 'vue-router'
import WeatherHomeView from '../views/WeatherHomeView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'Home',
      component: WeatherHomeView, // 메인 대시보드 화면
    },
    {
      path: '/about',
      name: 'About',
      // 지연 로딩 (Lazy Loading): 이 페이지에 접속할 때만 컴포넌트를 불러옵니다.
      component: () => import('../views/WeatherAboutView.vue'),
    },
    {
      path: '/weather/:cityId',
      name: 'WeatherDetail',
      // 동적 경로 매칭 (:cityId)
      component: () => import('../views/WeatherDetailView.vue'),
    },
    {
      path: '/:pathMatch(.*)*',
      name: 'NotFound',
      // 정의되지 않은 경로로 접근 시 처리 (Catch-all Route)
      component: () => import('../views/NotFoundView.vue'),
    },
  ],
})

export default router
