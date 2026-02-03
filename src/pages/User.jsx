// src/pages/User.jsx
import { Link, useParams } from "react-router-dom";

function User() {
  // 获取动态路由参数
  const { id } = useParams();

  return (
    <div className="page-container">
      <h1>用户详情页</h1>
      <p>当前用户ID：{id}</p>
      <div className="link-group">
        <Link to="/">返回首页</Link>
        <br />
        <Link to="/about">跳转到关于页</Link>
      </div>
    </div>
  );
}

export default User;
