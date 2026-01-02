import React, { useState } from 'react';
import './App.css';

function App() {
  // --- 1. State Management ---
  const [isLoginView, setIsLoginView] = useState(true); // Chuyển đổi giữa Login/Signup
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: ''
  });
  const [message, setMessage] = useState(null); // Thông báo lỗi/thành công
  const [user, setUser] = useState(null); // Lưu thông tin user sau khi đăng nhập thành công

  // --- 2. Xử lý nhập liệu ---
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  // --- 3. Giao tiếp với Backend (QUAN TRỌNG) ---
  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage(null);

    // Cấu hình URL backend của bạn ở đây (Ví dụ: chạy localhost cổng 5000)
    const BASE_URL = 'http://localhost:5000/api'; 
    const endpoint = isLoginView ? '/login' : '/register';

    try {
      const response = await fetch(`${BASE_URL}${endpoint}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Có lỗi xảy ra!');
      }

      // Nếu thành công
      if (isLoginView) {
        setUser(data.user); // Backend cần trả về object user
        setMessage({ type: 'success', text: `Chào mừng ${data.user.username} quay lại!` });
      } else {
        setMessage({ type: 'success', text: 'Đăng ký thành công! Hãy đăng nhập.' });
        setIsLoginView(true); // Chuyển sang màn hình login
        setFormData({ username: '', email: '', password: '' }); // Reset form
      }

    } catch (error) {
      setMessage({ type: 'error', text: error.message });
    }
  };

  const handleLogout = () => {
    setUser(null);
    setFormData({ username: '', email: '', password: '' });
    setMessage(null);
  };

  // --- 4. Render Giao diện ---
  
  // Nếu đã đăng nhập -> Hiện trang profile
  if (user) {
    return (
      <div className="container">
        <div className="profile-card">
          <h2>Dashboard</h2>
          <p>Xin chào, <strong>{user.username}</strong>!</p>
          <p>Email: {user.email}</p>
          <div className="message success">{message?.text}</div>
          <button onClick={handleLogout} style={{backgroundColor: '#dc3545'}}>Đăng xuất</button>
        </div>
      </div>
    );
  }

  // Nếu chưa đăng nhập -> Hiện form Login/Register
  return (
    <div className="container">
      <h2>{isLoginView ? 'Đăng Nhập' : 'Đăng Ký'}</h2>
      
      <form onSubmit={handleSubmit}>
        {/* Chỉ hiện ô Username khi Đăng ký */}
        {!isLoginView && (
          <div className="form-group">
            <label>Tên người dùng</label>
            <input 
              type="text" 
              name="username" 
              value={formData.username} 
              onChange={handleChange} 
              required 
            />
          </div>
        )}

        <div className="form-group">
          <label>Email</label>
          <input 
            type="email" 
            name="email" 
            value={formData.email} 
            onChange={handleChange} 
            required 
          />
        </div>

        <div className="form-group">
          <label>Mật khẩu</label>
          <input 
            type="password" 
            name="password" 
            value={formData.password} 
            onChange={handleChange} 
            required 
          />
        </div>

        <button type="submit">
          {isLoginView ? 'Đăng Nhập' : 'Đăng Ký'}
        </button>
      </form>

      {/* Hiển thị thông báo lỗi/thành công */}
      {message && (
        <div className={`message ${message.type}`}>
          {message.text}
        </div>
      )}

      <div className="toggle-link" onClick={() => {
        setIsLoginView(!isLoginView);
        setMessage(null);
      }}>
        {isLoginView 
          ? 'Chưa có tài khoản? Đăng ký ngay' 
          : 'Đã có tài khoản? Đăng nhập ngay'}
      </div>
    </div>
  );
}

export default App;