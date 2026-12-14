import { lazy } from 'react'
import { Route, Routes } from 'react-router-dom'
import AppLayout from '../components/layout/AppLayout'
import WorkspaceLayout from '../components/layout/WorkspaceLayout'
import ProtectedRoute from './ProtectedRoute'
import AdminRoute from './AdminRoute'
import HomePage from '../pages/HomePage'
import NotFoundPage from '../pages/NotFoundPage'

// Les autres pages sont chargées à la demande pour alléger le premier affichage.
const LoginPage = lazy(() => import('../pages/LoginPage'))
const RegisterPage = lazy(() => import('../pages/RegisterPage'))
const EventsPage = lazy(() => import('../pages/EventsPage'))
const EventDetailsPage = lazy(() => import('../pages/EventDetailsPage'))
const EventCreatePage = lazy(() => import('../pages/EventCreatePage'))
const EventEditPage = lazy(() => import('../pages/EventEditPage'))
const SkillsPage = lazy(() => import('../pages/SkillsPage'))
const ContactsPage = lazy(() => import('../pages/ContactsPage'))
const MemberPage = lazy(() => import('../pages/MemberPage'))
const ContactPage = lazy(() => import('../pages/ContactPage'))
const DashboardPage = lazy(() => import('../pages/DashboardPage'))
const ProfilePage = lazy(() => import('../pages/ProfilePage'))
const MessagesPage = lazy(() => import('../pages/MessagesPage'))
const MySkillsPage = lazy(() => import('../pages/MySkillsPage'))
const PremiumPage = lazy(() => import('../pages/PremiumPage'))
const AdminPage = lazy(() => import('../pages/AdminPage'))

export default function Router() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        {/* Pages publiques */}
        <Route index element={<HomePage />} />
        <Route path="login" element={<LoginPage />} />
        <Route path="register" element={<RegisterPage />} />
        <Route path="events" element={<EventsPage />} />
        <Route path="events/:id" element={<EventDetailsPage />} />
        <Route path="skills" element={<SkillsPage />} />
        <Route path="contacts" element={<ContactsPage />} />
        <Route path="members/:id" element={<MemberPage />} />
        <Route path="contact" element={<ContactPage />} />

        {/* Espace connecté, avec la barre latérale */}
        <Route element={<ProtectedRoute />}>
          <Route element={<WorkspaceLayout />}>
            <Route path="dashboard" element={<DashboardPage />} />
            <Route path="profile" element={<ProfilePage />} />
            <Route path="messages" element={<MessagesPage />} />
            <Route path="my-skills" element={<MySkillsPage />} />
            <Route path="premium" element={<PremiumPage />} />
            <Route path="events/create" element={<EventCreatePage />} />
            <Route path="events/:id/edit" element={<EventEditPage />} />

            <Route element={<AdminRoute />}>
              <Route path="admin" element={<AdminPage />} />
            </Route>
          </Route>
        </Route>

        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  )
}
