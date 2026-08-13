<template>
  <div
    style="
      text-align: center;
      padding: 50px;
      background-color: white;
      border-radius: 8px;
      box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.05);
    "
  >
    <h2 style="color: #2c3e50">서비스 소개</h2>
    <hr style="border: 0; border-top: 1px solid #ebeef5; margin: 20px 0" />

    <p style="color: #606266; line-height: 1.6">
      본 앱은 Vue 3 및 Vue Router를 활용한 날씨 대시보드 시스템입니다.<br />
      SPA(Single Page Application) 라우팅을 통한 부드러운 화면 전환과<br />
      컴포넌트 단위의 UI 구성을 학습하기 위해 제작되었습니다.
    </p>

    <!-- RouterLink를 사용해 홈으로 이동하는 버튼 -->
    <RouterLink to="/">
      <button
        style="
          margin-top: 30px;
          padding: 10px 20px;
          background-color: #409eff;
          color: white;
          border: none;
          border-radius: 4px;
          cursor: pointer;
        "
      >
        메인 대시보드로 돌아가기
      </button>
    </RouterLink>
  </div>
</template>
