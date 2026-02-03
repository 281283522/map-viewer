// API基础URL，根据实际情况修改
const BASE_URL = "http://192.168.1.93:3000/api";

// 通用请求函数
async function request(url, options = {}) {
  try {
    const response = await fetch(url, {
      headers: {
        "Content-Type": "application/json",
        ...options.headers,
      },
      ...options,
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.error("请求错误:", error);
    throw error;
  }
}

// API服务对象
const apiService = {
  // GET /hello
  getHello() {
    return request(`${BASE_URL}/hello`);
  },

  // POST /create
  create(data) {
    return request(`${BASE_URL}/create`, {
      method: "POST",
      body: JSON.stringify(data),
    });
  },

  // PUT /update/:id
  update(id, data) {
    return request(`${BASE_URL}/update/${id}`, {
      method: "PUT",
      body: JSON.stringify(data),
    });
  },

  // DELETE /delete/:id
  delete(id) {
    return request(`${BASE_URL}/delete/${id}`, {
      method: "DELETE",
    });
  },

  // PATCH /patch/:id
  patch(id, data) {
    return request(`${BASE_URL}/patch/${id}`, {
      method: "PATCH",
      body: JSON.stringify(data),
    });
  },
};

export default apiService;
