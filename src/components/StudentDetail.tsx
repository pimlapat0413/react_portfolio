import React from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { usePortfolioStore } from '../store/portfolioStore';
import './StudentDetail.css';

export const StudentDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { getStudentById } = usePortfolioStore();
  
  if (!id) {
    return <Navigate to="/students" replace />;
  }
  
  const student = getStudentById(id);
  
  if (!student) {
    return (
      <div className="student-detail-container">
        <div className="not-found">
          <h2>ไม่พบข้อมูลนักศึกษา</h2>
          <Link to="/students" className="back-link">
            กลับไปรายชื่อนักศึกษา
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="student-detail-container">
      <div className="detail-header">
        <Link to="/students" className="back-link">
          ← กลับไปรายชื่อนักศึกษา
        </Link>
        <h2>รายละเอียดนักศึกษา</h2>
      </div>

      <div className="detail-content">
        <div className="student-card">
          <div className="profile-section">
            <div className="profile-image">
              {student.profileImage ? (
                <img src={student.profileImage} alt="รูปประจำตัว" />
              ) : (
                <div className="placeholder-image">
                  <span>{student.firstName.charAt(0)}{student.lastName.charAt(0)}</span>
                </div>
              )}
            </div>
            <div className="basic-info">
              <h3>{student.firstName} {student.lastName}</h3>
              <div className="gpa-badge">
                <span className={`gpa ${getGPAClass(student.gpa)}`}>
                  GPA: {student.gpa.toFixed(2)}
                </span>
              </div>
            </div>
          </div>

          <div className="info-grid">
            <div className="info-section">
              <h4>ข้อมูลส่วนตัว</h4>
              <div className="info-item">
                <label>ที่อยู่:</label>
                <span>{student.address}</span>
              </div>
              <div className="info-item">
                <label>หมายเลขโทรศัพท์:</label>
                <span>{student.phoneNumber}</span>
              </div>
              <div className="info-item">
                <label>โรงเรียน:</label>
                <span>{student.school}</span>
              </div>
            </div>

            <div className="info-section">
              <h4>ข้อมูลการศึกษา</h4>
              <div className="info-item">
                <label>มหาวิทยาลัยที่เลือก:</label>
                <span>{student.university}</span>
              </div>
              <div className="info-item">
                <label>สาขาที่เลือก:</label>
                <span>{student.major}</span>
              </div>
              <div className="info-item">
                <label>วันที่สมัคร:</label>
                <span>{new Date(student.createdAt).toLocaleDateString('th-TH')}</span>
              </div>
            </div>
          </div>

          <div className="description-section">
            <div className="description-item">
              <h4>ความสามารถพิเศษ</h4>
              <p>{student.specialSkills}</p>
            </div>

            <div className="description-item">
              <h4>เหตุผลในการสมัครเข้าเรียน</h4>
              <p>{student.applicationReason}</p>
            </div>
          </div>

          {/* Challenge Features - Image Gallery */}
          <div className="gallery-section">
            {student.activityImages && student.activityImages.length > 0 && (
              <div className="gallery-item">
                <h4>รูปกิจกรรม</h4>
                <div className="image-grid">
                  {student.activityImages.map((image, index) => (
                    <img key={index} src={image} alt={`กิจกรรม ${index + 1}`} />
                  ))}
                </div>
              </div>
            )}

            {student.awardImages && student.awardImages.length > 0 && (
              <div className="gallery-item">
                <h4>รูปรางวัล</h4>
                <div className="image-grid">
                  {student.awardImages.map((image, index) => (
                    <img key={index} src={image} alt={`รางวัล ${index + 1}`} />
                  ))}
                </div>
              </div>
            )}

            {student.workImages && student.workImages.length > 0 && (
              <div className="gallery-item">
                <h4>รูปผลงาน</h4>
                <div className="image-grid">
                  {student.workImages.map((image, index) => (
                    <img key={index} src={image} alt={`ผลงาน ${index + 1}`} />
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

const getGPAClass = (gpa: number): string => {
  if (gpa >= 3.5) return 'excellent';
  if (gpa >= 3.0) return 'good';
  if (gpa >= 2.5) return 'fair';
  return 'poor';
};