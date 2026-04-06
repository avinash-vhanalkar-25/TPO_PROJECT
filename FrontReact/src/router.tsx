import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { lazy } from 'react';
import Layout from './layout/Layout';

const Home = lazy(() => import('./features/home/pages/home'));
const Users = lazy(() => import('./features/users/pages/Users'));
const UserRole = lazy(() => import('./features/users/pages/UserRole'));
const UserPermissions = lazy(() => import('./features/users/pages/UserPermissions'));
const UserSessions = lazy(() => import('./features/users/pages/UserSessions'));
const ViewName = lazy(() => import('./features/users/pages/ViewName'));
const ViewPermission = lazy(() => import('./features/users/pages/ViewPermission'));
const ViewPermissionRole = lazy(() => import('./features/users/pages/ViewPermissionRole'));


// Training
const Assessments = lazy(() => import('./features/training/pages/Assessments'));
const AssessmentSubmission = lazy(() => import('./features/training/pages/AssessmentSubmission'));
const BatchTrainer = lazy(() => import('./features/training/pages/BatchTrainer'));
const Courses = lazy(() => import('./features/training/pages/Courses'));
const Education = lazy(() => import('./features/training/pages/Education'));
const EnrollmentCategory = lazy(() => import('./features/training/pages/EnrollmentCategory'));
const StudentEnrollments = lazy(() => import('./features/training/pages/StudentEnrollments'));
const Batches = lazy(() => import('./features/training/pages/Batches'));



// Placement
const Placement = lazy(() => import('./features/placement/pages/Placement'));
const InterviewAssistance = lazy(() => import('./features/placement/pages/InterviewAssistance'));
const JobPostings = lazy(() => import('./features/placement/pages/JobPostings'));
const Companies = lazy(() => import('./features/placement/pages/Companies'));





// Fees
const StudentFees = lazy(() => import('./features/fees/pages/StudentFees'));
const PaymentTransactions = lazy(() => import('./features/fees/pages/PaymentTransactions'));
const PaymentCategory = lazy(() => import('./features/fees/pages/PaymentCategory'));




// Schedule
const Schedule = lazy(() => import('./features/schedule/pages/Schedule'));
const Attendance = lazy(() => import('./features/schedule/pages/Attendance'));
const Notifications = lazy(() => import('./features/schedule/pages/Notifications'));

const Reports = lazy(() => import('./features/reports/pages/Reports'));
const Login = lazy(() => import('./features/auth/pages/Login'));

export default function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        
        <Route path="/dashboard" element={<Layout />}>
          <Route index element={<Home />} />

          {/* Users */}
          <Route path="users" element={<Users />} />
          <Route path="user_role" element={<UserRole />} />
          <Route path="user_permissions" element={<UserPermissions />} />
          <Route path="user_sessions" element={<UserSessions />} />
          <Route path="view_name" element={<ViewName />} />
          <Route path="view_permission" element={<ViewPermission />} />
          <Route path="view_permission_role" element={<ViewPermissionRole />} />

          {/* Training */}
          <Route path="assessments" element={<Assessments />} />
          <Route path="assessment_submission" element={<AssessmentSubmission />} />
          <Route path="batch_trainer" element={<BatchTrainer />} />
          <Route path="courses" element={<Courses />} />
          <Route path="education" element={<Education />} />
          <Route path="enrollment_category" element={<EnrollmentCategory />} />
          <Route path="student_enrollments" element={<StudentEnrollments />} />
          <Route path="batches" element={<Batches />} />

          {/* placement */}
          <Route path="placements" element={<Placement />} />
          <Route path="interview_assistance" element={<InterviewAssistance />} />
          <Route path="job_postings" element={<JobPostings />} />
          <Route path="companies" element={<Companies />} />

          {/* fees */}
          <Route path="payment_transactions" element={<PaymentTransactions />} />
          <Route path="student_fees" element={<StudentFees />} />
          <Route path="payment_category" element={<PaymentCategory />} />

          {/* Schedule */}
          <Route path="schedule" element={<Schedule />} />
          <Route path="attendance" element={<Attendance />} />
          <Route path="notifications" element={<Notifications />} />

          <Route path="reports" element={<Reports />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}





