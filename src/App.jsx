import { useEffect } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import About from "./pages/About";
import User from "./pages/User";
import "./App.css";

function App() {
  return (
    <Router>
      {/* 全局公共导航（可选） */}
      <nav style={{ padding: "1rem", borderBottom: "1px solid #eee" }}>
        <a href="/" style={{ marginRight: "1rem" }}>
          首页
        </a>
        <a href="/about" style={{ marginRight: "1rem" }}>
          关于
        </a>
        <a href="/user/456">用户456</a>
      </nav>

      {/* 路由规则配置 */}
      <div style={{ padding: "1rem" }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/user/:id" element={<User />} /> {/* 动态路由 */}
        </Routes>
      </div>
    </Router>
  );
}

export default App;
