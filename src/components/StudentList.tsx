import React, { useState } from 'react';
import { usePortfolioStore } from '../store/portfolioStore';
import type { Student } from '../types';
import { Link } from 'react-router-dom';
import './StudentList.css';

type SortField = 'firstName' | 'lastName' | 'gpa' | 'university' | 'major';
type SortDirection = 'asc' | 'desc';

export const StudentList: React.FC = () => {
  const { students } = usePortfolioStore();
  const [sortField, setSortField] = useState<SortField>('firstName');
  const [sortDirection, setSortDirection] = useState<SortDirection>('asc');

  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortDirection('asc');
    }
  };

  const sortedStudents = [...students].sort((a, b) => {
    let aValue: string | number = a[sortField];
    let bValue: string | number = b[sortField];

    // Convert to string for comparison if needed
    if (typeof aValue === 'string') {
      aValue = aValue.toLowerCase();
    }
    if (typeof bValue === 'string') {
      bValue = bValue.toLowerCase();
    }

    if (sortDirection === 'asc') {
      return aValue < bValue ? -1 : aValue > bValue ? 1 : 0;
    } else {
      return aValue > bValue ? -1 : aValue < bValue ? 1 : 0;
    }
  });

  const getSortIcon = (field: SortField) => {
    if (sortField !== field) return '↕️';
    return sortDirection === 'asc' ? '↑' : '↓';
  };

  if (students.length === 0) {
    return (
      <div className="student-list-container">
        <div className="header">
          <h2>รายชื่อนักศึกษา TCAS69</h2>
          <p className="subtitle">สำหรับอาจารย์</p>
        </div>
        <div className="empty-state">
          <p>ยังไม่มีข้อมูลนักศึกษา</p>
          <Link to="/" className="add-student-link">
            เพิ่มข้อมูลนักศึกษา
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="student-list-container">
      <div className="header">
        <h2>รายชื่อนักศึกษา TCAS69</h2>
        <p className="subtitle">สำหรับอาจารย์ ({students.length} คน)</p>
      </div>

      <div className="table-container">
        <table className="student-table">
          <thead>
            <tr>
              <th 
                onClick={() => handleSort('firstName')} 
                className="sortable"
              >
                ชื่อ {getSortIcon('firstName')}
              </th>
              <th 
                onClick={() => handleSort('lastName')} 
                className="sortable"
              >
                นามสกุล {getSortIcon('lastName')}
              </th>
              <th 
                onClick={() => handleSort('gpa')} 
                className="sortable"
              >
                GPA {getSortIcon('gpa')}
              </th>
              <th 
                onClick={() => handleSort('university')} 
                className="sortable"
              >
                มหาวิทยาลัย {getSortIcon('university')}
              </th>
              <th 
                onClick={() => handleSort('major')} 
                className="sortable"
              >
                สาขา {getSortIcon('major')}
              </th>
              <th>รายละเอียด</th>
            </tr>
          </thead>
          <tbody>
            {sortedStudents.map((student) => (
              <tr key={student.id} className="student-row">
                <td>{student.firstName}</td>
                <td>{student.lastName}</td>
                <td>
                  <span className={`gpa ${getGPAClass(student.gpa)}`}>
                    {student.gpa.toFixed(2)}
                  </span>
                </td>
                <td>{student.university}</td>
                <td>{student.major}</td>
                <td>
                  <Link 
                    to={`/student/${student.id}`} 
                    className="detail-link"
                  >
                    ดูรายละเอียด
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="actions">
        <Link to="/" className="add-student-btn">
          + เพิ่มนักศึกษาใหม่
        </Link>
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