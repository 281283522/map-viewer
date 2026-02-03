// src/pages/About.jsx
import { Link, useNavigate } from "react-router-dom";

function About() {
  // 编程式导航
  const navigate = useNavigate();

  const goBack = () => {
    navigate(-1); // 返回上一页
  };

  return (
    <div className="page-container">
      <h1>关于页</h1>
      <p>测试路由跳转 - 关于页</p>
      <div className="link-group">
        <Link to="/">返回首页</Link>
        <br />
        <button onClick={goBack}>通过按钮返回上一页</button>
      </div>
    </div>
  );
}

export default About;
