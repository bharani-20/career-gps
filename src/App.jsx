import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import Layout from './components/Layout';
import ProtectedRoute from './components/ProtectedRoute';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Dashboard from './pages/student/Dashboard';
import Onboarding from './pages/student/Onboarding';
import SkillTest from './pages/student/SkillTest';
import Internships from './pages/student/Internships';
import ResumeBuilder from './pages/student/ResumeBuilder';
import ApplicationTracker from './pages/student/ApplicationTracker';
import CompanyDashboard from './pages/company/CompanyDashboard';
import CompanyRegistration from './pages/company/CompanyRegistration';
import PostInternship from './pages/company/PostInternship';
import ViewStudents from './pages/company/ViewStudents';
import ManageQuestions from './pages/company/ManageQuestions';

export default function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />

          {/* Student Routes */}
          <Route path="/student" element={<ProtectedRoute role="student"><Layout /></ProtectedRoute>}>
            <Route path="dashboard" element={<Dashboard />} />
            <Route path="onboarding" element={<Onboarding />} />
            <Route path="skill-test" element={<SkillTest />} />
            <Route path="internships" element={<Internships />} />
            <Route path="resume" element={<ResumeBuilder />} />
            <Route path="applications" element={<ApplicationTracker />} />
          </Route>

          {/* Company Routes */}
          <Route path="/company" element={<ProtectedRoute role="company"><Layout /></ProtectedRoute>}>
            <Route path="dashboard" element={<CompanyDashboard />} />
            <Route path="register" element={<CompanyRegistration />} />
            <Route path="post-internship" element={<PostInternship />} />
            <Route path="manage-questions" element={<ManageQuestions />} />
            <Route path="view-students" element={<ViewStudents />} />
          </Route>

          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
      </BrowserRouter>
    </AppProvider>
  );
}
