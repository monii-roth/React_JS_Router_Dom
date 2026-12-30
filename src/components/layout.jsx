import { Outlet } from 'react-router-dom'
import Navbar from './navbar.jsx'
import Footer from './footer.jsx'

function Layout() {
    return (
        <div className='d-flex flex-column min-vh-100'>
            <Navbar />
            <main className='container py-5'>
                <Outlet />
            </main>
            <Footer />
        </div>
    )
}

export default Layout