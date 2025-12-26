import { Outlet } from 'react-router-dom';
import { Navbar } from './Navbar';
import { Footer } from './Footer';

export function Layout() {
    return (
        <div style={{
            minHeight: '100vh',
            display: 'flex',
            flexDirection: 'column',
            backgroundColor: 'var(--color-bg-primary)'
        }}>
            <Navbar />
            <main style={{ flex: 1, paddingTop: '4rem' }}>
                <Outlet />
            </main>
            <Footer />
        </div>
    );
}
