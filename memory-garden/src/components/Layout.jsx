import React, { useContext } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { auth } from '../firebase/config';
import { signOut } from 'firebase/auth';

function Layout({ children }) {
    const location = useLocation();
    const { user } = useContext(AuthContext);

    const isHome = location.pathname === '/';

    const handleLogout = async () => {
        try {
            if (confirm('정말 로그아웃 하시겠습니까?')) {
                await signOut(auth);
            }
        } catch (err) {
            console.log(err.message);
        }
    };

    return (
        <div className="min-h-screen bg-senior-bg font-sans text-senior-text selection:bg-senior-orange selection:text-white pb-20">
            <header className="bg-white shadow-soft sticky top-0 z-50">
                <div className="container mx-auto px-6 py-5 flex justify-between items-center">

                    {/* Logo / Title Area */}
                    <div className="flex items-center gap-4">
                        {!isHome ? (
                            <Link to="/" className="bg-senior-green/10 p-2 rounded-full hover:bg-senior-green/20 transition-colors" aria-label="첫 화면으로 돌아가기">
                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-8 h-8 text-senior-green">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
                                </svg>
                            </Link>
                        ) : (
                            <span className="w-12 h-12 flex items-center justify-center bg-senior-green rounded-full text-white">
                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-7 h-7">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 12l8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25" />
                                </svg>
                            </span>
                        )}
                        <h1 className="text-3xl font-bold text-senior-green tracking-tight">기억 정원</h1>
                    </div>

                    {/* User Status */}
                    <div className="flex items-center gap-4">
                        {user ? (
                            <div className="flex items-center gap-3">
                                <span className="text-lg text-senior-gray hidden md:inline font-medium">
                                    <span className="text-senior-text font-bold">{user.displayName}</span>님
                                </span>
                                <button
                                    onClick={handleLogout}
                                    className="bg-gray-100 px-5 py-2 rounded-xl text-senior-gray hover:bg-gray-200 transition-colors font-semibold text-lg"
                                >
                                    로그아웃
                                </button>
                            </div>
                        ) : (
                            !location.pathname.includes('login') &&
                            <Link
                                to="/login"
                                className="bg-senior-orange px-6 py-3 rounded-xl text-white font-bold hover:bg-orange-400 transition-colors shadow-button text-lg"
                            >
                                로그인
                            </Link>
                        )}
                    </div>
                </div>
            </header>

            <main className="container mx-auto px-4 md:px-6 py-10 max-w-5xl">
                {children}
            </main>
        </div>
    );
}

export default Layout;
