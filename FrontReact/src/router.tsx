import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { lazy } from 'react';
import Layout from './layout/Layout';

const Home = lazy(() => import('./features/home/pages/home'));
const Students = lazy(() => import('./features/students/pages/Students'));
const Training = lazy(() => import('./features/training/pages/Training'));
const Placement = lazy(() => import('./features/placement/pages/Placement'));
const Fees = lazy(() => import('./features/fees/pages/Fees'));
const Schedule = lazy(() => import('./features/schedule/pages/Schedule'));
const Reports = lazy(() => import('./features/reports/pages/Reports'));
const Login = lazy(() => import('./features/auth/pages/Login'));

export default function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        
        <Route path="/dashboard" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="students" element={<Students />} />
          <Route path="training" element={<Training />} />
          <Route path="placement" element={<Placement />} />
          <Route path="fees" element={<Fees />} />
          <Route path="schedule" element={<Schedule />} />
          <Route path="reports" element={<Reports />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
