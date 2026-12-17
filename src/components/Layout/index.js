import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Sidebar from '../Sidebar';
import './index.scss';

const titles = {
    '/': 'Daniel Fang',
    '/about': 'About | Daniel Fang',
    '/projects': 'Projects | Daniel Fang',
    '/contact': 'Contact | Daniel Fang',
};

const Layout = () => {
    const location = useLocation();

    useEffect(() => {
        document.title = titles[location.pathname] || 'Page not found | Daniel Fang';
    }, [location.pathname]);

    return (
        <div className='App'>
            <Sidebar />
            <div className='page'>
                <Outlet />
            </div>
        </div>
    );
};

export default Layout;
