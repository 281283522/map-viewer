// src/pages/Home.jsx
import { Link } from "react-router-dom";
import { useState, useEffect } from "react";
import apiService from "../api/apiService";

function Home() {
  const [response, setResponse] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [formData, setFormData] = useState({ name: "", value: "" });
  const [id, setId] = useState("1");

  // 测试GET请求
  const testGetHello = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await apiService.getHello();
      setResponse(res);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // 测试POST请求
  const testCreate = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await apiService.create(formData);
      setResponse(res);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // 测试PUT请求
  const testUpdate = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await apiService.update(id, formData);
      setResponse(res);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // 测试DELETE请求
  const testDelete = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await apiService.delete(id);
      setResponse(res);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // 测试PATCH请求
  const testPatch = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await apiService.patch(id, formData);
      setResponse(res);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page-container">
      <h1>首页</h1>
      <p>测试路由跳转 - 首页</p>
      <div className="link-group">
        <Link to="/about">跳转到关于页</Link>
        <br />
        <Link to="/user/123">跳转到用户详情页（动态路由）</Link>
      </div>

      <hr />

      <h2>API请求测试</h2>

      <div className="api-test-container">
        <div className="form-group">
          <label>ID: </label>
          <input
            type="text"
            value={id}
            onChange={(e) => setId(e.target.value)}
            style={{ marginRight: "1rem" }}
          />
        </div>

        <div className="form-group">
          <label>Name: </label>
          <input
            type="text"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            style={{ marginRight: "1rem" }}
          />
        </div>

        <div className="form-group">
          <label>Value: </label>
          <input
            type="text"
            value={formData.value}
            onChange={(e) =>
              setFormData({ ...formData, value: e.target.value })
            }
          />
        </div>

        <div className="button-group">
          <button onClick={testGetHello} disabled={loading}>
            测试GET /hello
          </button>
          <button onClick={testCreate} disabled={loading}>
            测试POST /create
          </button>
          <button onClick={testUpdate} disabled={loading}>
            测试PUT /update/:id
          </button>
          <button onClick={testDelete} disabled={loading}>
            测试DELETE /delete/:id
          </button>
          <button onClick={testPatch} disabled={loading}>
            测试PATCH /patch/:id
          </button>
        </div>

        {loading && <p>加载中...</p>}
        {error && <p style={{ color: "red" }}>错误: {error}</p>}
        {response && (
          <div className="response-container">
            <h3>响应结果:</h3>
            <pre>{JSON.stringify(response, null, 2)}</pre>
          </div>
        )}
      </div>
    </div>
  );
}

export default Home;
