import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { PortfolioForm } from './components/PortfolioForm';
import { StudentList } from './components/StudentList';
import { StudentDetail } from './components/StudentDetail';
import './App.css';

function App() {
  return (
    <Router>
      <div className="App">
        <Navbar />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<PortfolioForm />} />
            <Route path="/students" element={<StudentList />} />
            <Route path="/student/:id" element={<StudentDetail />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
