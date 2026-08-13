# 🌤️ Vue 3 Weather Dashboard

SK AX SKALA 4기 울산 캠퍼스 - Vue.js 프론트엔드 프레임워크 종합 과제입니다.

## 📌 주요 구현 기능

- **Vue Router**: SPA 환경의 부드러운 페이지 이동 (메인 대시보드 ↔ 상세 날씨 ↔ 소개 페이지)
- **Axios 통신**: OpenWeatherMap REST API를 활용한 실시간 전 세계 기상 데이터 연동
- **Pinia 전역 상태 관리**: 섭씨(°C) ↔ 화씨(°F) 온도 단위 실시간 전역 스위칭 기능
- **Element Plus**: ElMessage를 활용한 세련된 사용자 알림(Toast) UI 적용
- **환경 변수**: `.env`를 통한 API 키 은닉 및 보안 처리

Customization 한 내역

1. 섭씨로 전환 버튼을 누르면 섭씨로 전환되게끔 수정

2. 날씨를 불러올 떄 실수로 두번 눌렀을때 삭제하고 다시 추가할 수 있게 수정

3. 영어로 검색해야한다는 점에서 Seoul, London 등으로 입력하게끔 유도

4. 삭제 버튼을 누르면 삭제가 되었다는 알림이 옴

# skala-vue

This template should help get you started developing with Vue 3 in Vite.

## Recommended IDE Setup

[VS Code](https://code.visualstudio.com/) + [Vue (Official)](https://marketplace.visualstudio.com/items?itemName=Vue.volar) (and disable Vetur).

## Recommended Browser Setup

- Chromium-based browsers (Chrome, Edge, Brave, etc.):
  - [Vue.js devtools](https://chromewebstore.google.com/detail/vuejs-devtools/nhdogjmejiglipccpnnnanhbledajbpd)
  - [Turn on Custom Object Formatter in Chrome DevTools](http://bit.ly/object-formatters)
- Firefox:
  - [Vue.js devtools](https://addons.mozilla.org/en-US/firefox/addon/vue-js-devtools/)
  - [Turn on Custom Object Formatter in Firefox DevTools](https://fxdx.dev/firefox-devtools-custom-object-formatters/)

## Customize configuration

See [Vite Configuration Reference](https://vite.dev/config/).

## Project Setup

```sh
npm install
```

### Compile and Hot-Reload for Development

```sh
npm run dev
```

### Compile and Minify for Production

```sh
npm run build
```

### Lint with [ESLint](https://eslint.org/)

```sh
npm run lint
```
