import { Route, Routes } from 'react-router-dom'

import LoginPage from '../modules/auth/LoginPage'

import DashboardLayout from '../layouts/DashboardLayout'
import DashboardPage from '../modules/dashboard/DashboardPage'
import ProjectsPage from '../modules/projects/ProjectsPage'
import ProjectDetailsPage from '../modules/projects/ProjectDetailsPage'
import TasksPage from '../modules/tasks/TasksPage'
import KanbanPage from '../modules/kanban/KanbanPage'
import UsersPage from '../modules/users/UsersPage'
import PageNotFound from '../pages/PageNotFound'

function AppRouts() {
  return (
    <Routes>
        <Route path='/login' element={<LoginPage />}/>

        <Route element={<DashboardLayout/>}>
            <Route path='/dashboard' element={<DashboardPage />}></Route>   
            <Route path='/projects' element={<ProjectsPage />}></Route>   
            <Route path='/projects/:projectId' element={<ProjectDetailsPage />}></Route>
            <Route path='tasks' element={<TasksPage />}></Route>
            <Route path='Kanban' element={<KanbanPage />}/>
            <Route path='users' element={<UsersPage />}></Route>
        </Route>

        <Route path='*' element={<PageNotFound />}></Route>

    </Routes>
  )
}

export default AppRouts