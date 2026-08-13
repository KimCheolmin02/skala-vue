<template>
  <div style="text-align: center; padding: 80px 20px">
    <h1 style="font-size: 60px; color: #e74c3c; margin-bottom: 10px; margin-top: 0">404</h1>
    <h2 style="color: #2c3e50">페이지를 찾을 수 없습니다.</h2>
    <p style="color: #909399">요청하신 주소가 존재하지 않거나 삭제되었습니다.</p>

    <RouterLink to="/">
      <button
        style="
          margin-top: 30px;
          padding: 12px 24px;
          background-color: #409eff;
          color: white;
          border: none;
          border-radius: 4px;
          cursor: pointer;
          font-size: 16px;
        "
      >
        날씨 홈으로 이동
      </button>
    </RouterLink>
  </div>
</template>
