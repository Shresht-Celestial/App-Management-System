import { Link, Outlet } from 'react-router-dom'

function DashboardLayout() {
  return (
    <div>
        <aside>
            <h2>Flowboard</h2>

            <nav>
                <Link to="/dashboard">Dashboard</Link>
                <br />
                <Link to="/projects">Projects</Link>
                <br />
                <Link to="/tasks">Tasks</Link>
                <br />
                <Link to="/kanban">Kanban</Link>
                <br />
                <Link to="/users">Users</Link>
            </nav>
        </aside>
        <main>
            <Outlet />
        </main>
    </div>
  )
}

export default DashboardLayout