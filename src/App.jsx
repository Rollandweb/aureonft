import { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';

import Home from './pages/Home';
import Services from './pages/Services';
import Catalogue from './pages/Catalogue';
import CarDetails from './pages/CarDetails';
import FAQ from './pages/FAQ';
import Contact from './pages/Contact';
import Blog from './pages/Blog';
import Signin from './pages/Signin';
import Signup from './pages/Signup';

import AdminRoute from './AdminRoute';
import AdminLogin from './pages/AdminLogin';
import AdminLayout from './pages/AdminLayout';
import AdminOverview from './pages/AdminOverview';
import AdminCars from './pages/AdminCars';
import AdminRequests from './pages/AdminRequests';

import Header from './Header';
import Footer from './footer';


function AppShell() {

    const { pathname } = useLocation();
    const isAdmin = pathname.startsWith('/admin');

    
    useEffect(() => {
        window.scrollTo(0, 0);
    }, [pathname]);

    useEffect(() => {
        document.body.classList.toggle('admin-route', isAdmin);
        return () => document.body.classList.remove('admin-route');
    }, [isAdmin]);

    return (
        <>
            {!isAdmin && <Header />}

            <Routes>

                {/* Home / About */}
                <Route path="/" element={<Home />} />

                {/* Main navigation */}
                <Route path="/services" element={<Services />} />
                <Route path="/catalogue" element={<Catalogue />} />
                <Route path="/catalogue/:id" element={<CarDetails />} />
                <Route path="/faq" element={<FAQ />} />

                {/* More menu */}
                <Route path="/contact" element={<Contact />} />
                <Route path="/blog" element={<Blog />} />

                {/* Signin */}
                <Route path="/signin" element={<Signin />} />
                {/* Signup */}
                <Route path="/signup" element={<Signup />} />

                {/* Admin */}
                <Route path="/admin/login" element={<AdminLogin />} />

                <Route
                    path="/admin"
                    element={
                        <AdminRoute>
                            <AdminLayout />
                        </AdminRoute>
                    }
                >
                    <Route index element={<AdminOverview />} />
                    <Route path="cars" element={<AdminCars />} />
                    <Route path="requests" element={<AdminRequests />} />
                </Route>

            </Routes>

            {!isAdmin && <Footer />}
        </>
    );
}


function App() {
    return (
        <div className="App">

            <Router>

                <AppShell />

            </Router>

        </div>
    );
}

export default App;
