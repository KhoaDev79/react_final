import { useState, useEffect, useMemo, useCallback } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useSetRecoilState } from 'recoil'
import { cartState } from '../store/atoms'
import { mockApi } from '../api/mockApi'

export default function CourseListPage() {
  const [courses, setCourses] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)


    const [keyword, setKeyword] = useState('');
    const [levelFilter, setLevelFilter] = useState('');
    const [sortBy, setSortBy] = useState('');


   const filteredCourses= useMemo(()=>{
    let result = [...courses];
    return result;
   },[courses,keyword,levelFilter,sortBy]);


  return (
    <div>
      <h1 className="page-title">Danh sách khóa học</h1>

      <div className="toolbar">
        <input
          type="text"
          placeholder="🔍 Tìm theo tên khóa học..."
          value={keyword}
          onChange={(e) => setKeyword(e.target.value)}
        />
        <select value={levelFilter} onChange={(e) => setLevelFilter(e.target.value)}>
          <option value="">Tất cả trình độ</option>
          <option value="Cơ bản">Cơ bản</option>
          <option value="Trung bình">Trung bình</option>
          <option value="Nâng cao">Nâng cao</option>
        </select>
        <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
          <option value="">Mặc định</option>
          <option value="price-asc">Giá tăng dần</option>
          <option value="price-desc">Giá giảm dần</option>
        </select>
        <div className="spacer" />
        <span style={{ color: '#6b7280', fontSize: 14 }}>
          Hiển thị: <b>{filteredCourses.length}</b> / {courses.length} khóa học
        </span>
      </div>

      {loading && <div className="loading">⏳ Đang tải dữ liệu...</div>}
      {error && <div className="error-box">❌ {error}</div>}

      {!loading && !error && filteredCourses.length === 0 && (
        <div className="empty">😔 Không có khóa học nào phù hợp</div>
      )}

      <div className="course-grid">
        {filteredCourses.map(course => (
          <CourseCard
            key={course.id}
            course={course}
            onAddToCart={handleAddToCart}
          />
        ))}
      </div>
    </div>
  )
}

function CourseCard({ course, onAddToCart }) {

  return (
    <div className="course-card">
      <img src={course.image} alt={course.title} />
      <div className="course-card-body">
        <span className="level">{course.level}</span>
        <h3>{course.title}</h3>
        <p className="instructor">👨‍🏫 {course.instructor}</p>
        <p className="price">{formatPrice(course.price)}</p>
      </div>
      <div className="course-card-footer">
        <Link to={`/courses/${course.id}`} className="btn btn-outline btn-sm">
          Xem chi tiết
        </Link>
        <button className="btn btn-primary btn-sm" onClick={() => onAddToCart(course)}>
          Thêm vào giỏ
        </button>
      </div>
    </div>
  )
}
