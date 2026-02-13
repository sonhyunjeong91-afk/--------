import React, { useState } from 'react';
import { GoogleAuthProvider, signInWithPopup } from 'firebase/auth';
import { auth } from '../firebase/config';
import { useNavigate } from 'react-router-dom';

function Login() {
    const [error, setError] = useState(null);
    const navigate = useNavigate();

    const handleGoogleLogin = async () => {
        setError(null);
        try {
            const provider = new GoogleAuthProvider();
            await signInWithPopup(auth, provider);
            navigate('/'); // Go back to home after login
        } catch (err) {
            console.error(err);
            setError("로그인 도중 문제가 생겼습니다. 다시 시도해 주세요.");
        }
    };

    return (
        <div className="container mx-auto px-4 py-8 flex flex-col items-center min-h-[50vh] justify-center">
            <h2 className="text-3xl font-bold mb-8 text-[#2D3748]">로그인</h2>

            <p className="text-xl mb-8 text-center leading-relaxed">
                추억을 기록하기 위해<br />
                로그인이 필요합니다.
            </p>

            {error && (
                <div className="bg-red-100 border border-red-400 text-red-700 px-6 py-4 rounded relative mb-6" role="alert">
                    <span className="block sm:inline">{error}</span>
                </div>
            )}

            <button
                onClick={handleGoogleLogin}
                className="bg-white border text-[#333333] hover:bg-gray-50 font-bold py-4 px-8 rounded-full shadow-md transition-all duration-200 flex items-center gap-3 text-lg"
            >
                <img src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg" alt="Google Logo" className="w-8 h-8" />
                구글 계정으로 시작하기
            </button>
        </div>
    );
}

export default Login;
