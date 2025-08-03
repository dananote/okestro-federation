import { useEffect } from "react";
import "./App.css";

function App() {
  const testRemoteLoad = async () => {
    try {
      console.log("1️⃣ Remote Entry 테스트 시작...");

      // 1단계: 단순 fetch로 remoteEntry.js 확인
      const response = await fetch("http://localhost:3001/remoteEntry.js");
      console.log("remoteEntry.js 상태:", response.status);

      // 2단계: bootstrap 함수 import 테스트
      console.log("2️⃣ Bootstrap import 테스트...");
      const { mount } = await import("remoteVue/App");
      console.log("✅ Mount 함수 로드 성공:", typeof mount);

      // 3단계: Vue 컴포넌트 직접 import 테스트
      console.log("3️⃣ Vue 컴포넌트 import 테스트...");
      const VueComponent = await import("remoteVue/VueRemoteApp");
      console.log("✅ Vue 컴포넌트 로드 성공:", VueComponent);
    } catch (error) {
      console.error("❌ 어느 단계에서 실패:", error);
    }
  };

  useEffect(() => {
    testRemoteLoad();
  }, []);
  return (
    <div className="App">
      <h1>🚀 Host React Application</h1>

      {/* 
      {currentView === "react" && (
        <div style={{ padding: "20px" }}>
          <h2>⚛️ React Host Content</h2>
          <p>이것은 React/Vite/pnpm으로 만든 Host 애플리케이션입니다.</p>
          <div
            style={{
              background: "#333333",
              padding: "15px",
              borderRadius: "5px",
              marginTop: "15px",
            }}
          >
            <strong>기술 스택:</strong>
            <ul>
              <li>React 18</li>
              <li>Vite 6</li>
              <li>Module Federation</li>
              <li>pnpm 패키지 매니저</li>
            </ul>
          </div>
        </div>
      )} */}
    </div>
  );
}

export default App;
