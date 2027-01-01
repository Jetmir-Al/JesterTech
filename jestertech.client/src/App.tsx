import './App.css';
import NavBar from './components/layout/NavBar';
import Footer from './components/layout/Footer';
import { BrowserRouter as Router, Route, Routes } from 'react-router';
import { NavbarUtilsProvider } from './context/NavbarUtilsProvider';
import { useToggleAlertHook } from './hooks/useToggle/useToggleAlert';
import { lazy } from 'react';
import AlertBox from './components/ui/AlertBox';
import ProtectedRoutes from './routes/ProtectedRoutes';
import ScrollToTop from './routes/ScrollToTop';

const Home = lazy(() => import('./module/dashboard/pages/Home'));
const Products = lazy(() => import('./module/product/pages/Products'));
const NotFound = lazy(() => import('./module/static/pages/NotFound'));
const Cart = lazy(() => import('./module/static/pages/Cart'));
const ProductDetails = lazy(() => import('./module/product/pages/ProductDetails'));
const Profile = lazy(() => import('./module/auth/pages/Profile'));
const Compare = lazy(() => import('./module/product/pages/Compare'));
const Dashboard = lazy(() => import('./module/admin/pages/Dashboard'));
const About = lazy(() => import('./module/static/pages/About'));
const Categories = lazy(() => import('./module/static/pages/Categories'));
const Contact = lazy(() => import('./module/static/pages/Contact'));
const FAQ = lazy(() => import('./module/static/pages/FAQ'));
const Returns = lazy(() => import('./module/static/pages/Returns'));
const Terms = lazy(() => import('./module/static/pages/Terms'));


function App() {
    const { showAlert, message, type } = useToggleAlertHook();
    return (
        <Router>
            <ScrollToTop />
            {
                showAlert &&
                <AlertBox
                    key={message}
                    message={message}
                    type={type}
                />
            }
            <NavbarUtilsProvider>
                <NavBar />
            </NavbarUtilsProvider>
            <Routes>
                <Route path="*" element={<NotFound />} />
                <Route path="/" element={<Home />} />
                <Route path="/products" element={<Products />} />
                <Route path="/products/:id" element={<ProductDetails />} />
                <Route path="/cart" element={<Cart />} />
                <Route path="/compare" element={<Compare />} />
                <Route path="/categories" element={<Categories />} />
                <Route path="/about" element={<About />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="/terms" element={<Terms />} />
                <Route path="/faq" element={<FAQ />} />
                <Route path="/returns" element={<Returns />} />
                <Route element={<ProtectedRoutes />}>
                    <Route path="/profile" element={<Profile />} />
                </Route>
                <Route element={<ProtectedRoutes allowedRoles="Admin" />}>
                    <Route path="/dashboard" element={<Dashboard />} />
                </Route>

            </Routes>
            <Footer />
        </Router>
    );
}

export default App;