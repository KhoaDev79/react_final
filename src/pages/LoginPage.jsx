import { useState } from 'react'
import { useRecoilState } from 'recoil'
import { userState } from '../store/atoms'

export default function LoginPage() {

  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [user, setUser] = useRecoilState(userState);

  const handleLogin = (e) => {
    e.preventDefault();
  }

  return (
    <div className="auth-wrap">
      <div className="auth-card">
        {user ? (
          <div style={{ textAlign: 'center' }}>
            <h2>👋 Xin chào!</h2>
            <p style={{ fontSize: 18, marginBottom: 8 }}>Xin chào, <b>{user.username}</b>!</p>
            <p style={{ color: '#6b7280', marginBottom: 16 }}>🕒 Đăng nhập lúc: {user.loginTime}</p>
            <button className="btn btn-danger" onClick={() => setUser(null)}>
              Đăng xuất
            </button>
          </div>
        ) : (
          <>
            <h2>🔐 Đăng nhập</h2>
            <form onSubmit={handleLogin}>
              {error && <div className="error-box">{error}</div>}
              <div className="form-group">
                <label>Tên đăng nhập</label>
                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="Nhập tên đăng nhập"
                />
              </div>
              <div className="form-group">
                <label>Mật khẩu</label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Nhập mật khẩu"
                />
              </div>
              <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
                Đăng nhập
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  )
}
