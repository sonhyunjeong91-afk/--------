import React, { useContext, useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import QuestionCard from '../components/QuestionCard';
import InstallGuide from '../components/InstallGuide';

function Home() {
    const navigate = useNavigate();
    const { user } = useContext(AuthContext);
    const [showInstallGuide, setShowInstallGuide] = useState(false);
    const [showWelcome, setShowWelcome] = useState(false);

    useEffect(() => {
        // Check if it's the first visit for the welcome message
        const hasVisited = localStorage.getItem('hasVisitedMemoryGarden');
        if (!hasVisited) {
            setShowWelcome(true);
            localStorage.setItem('hasVisitedMemoryGarden', 'true');

            // Hide welcome message after a few seconds
            setTimeout(() => {
                setShowWelcome(false);
            }, 5000);
        }
    }, []);

    const HomeButton = ({ title, subTitle, colorClass, onClick, icon }) => (
        <button
            onClick={onClick}
            className={`group w-full p-8 rounded-3xl text-left transition-all duration-300 transform hover:scale-[1.02] shadow-button border-2 border-transparent ${colorClass}`}
        >
            <div className="flex flex-col md:flex-row items-center md:items-start justify-between gap-6">
                <div className="flex-1">
                    <p className="text-xl md:text-2xl opacity-90 mb-2 font-medium">{subTitle}</p>
                    <h3 className="text-4xl md:text-5xl font-bold leading-tight break-keep">{title}</h3>
                </div>
                <div className="bg-white/20 p-6 rounded-2xl md:self-center">
                    {icon}
                </div>
            </div>
        </button>
    );

    return (
        <div className="space-y-10 relative">

            {/* Welcome Confetti / Message Overflow */}
            {showWelcome && (
                <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black/70 animate-fade-in text-white p-4 text-center pointer-events-none">
                    <h1 className="text-5xl md:text-6xl font-bold mb-6 animate-bounce text-senior-orange">
                        축하합니다! 🎉
                    </h1>
                    <p className="text-2xl md:text-3xl font-medium leading-relaxed">
                        선생님의 기억 정원이<br />활짝 문을 열었습니다.
                    </p>
                </div>
            )}

            {/* Install Guide Modal */}
            {showInstallGuide && <InstallGuide onClose={() => setShowInstallGuide(false)} />}

            {/* Welcome Message */}
            <QuestionCard
                question={user ? `${user.displayName} 선생님, 오늘 하루는 어떠셨나요?` : "선생님, 환영합니다. 소중한 기억을 심어주세요."}
                subText="아래 버튼을 눌러서 원하시는 활동을 선택해주세요."
                className="mb-8"
            />

            {/* App Install Button (Subtle) */}
            <div className="flex justify-end px-2">
                <button
                    onClick={() => setShowInstallGuide(true)}
                    className="flex items-center gap-2 text-senior-gray hover:text-senior-green transition-colors text-lg font-medium bg-white px-4 py-2 rounded-full shadow-sm border border-gray-200"
                >
                    <span className="text-xl">📲</span> 앱처럼 설치해서 쓰기
                </button>
            </div>

            <div className="grid grid-cols-1 gap-6 md:gap-8 max-w-3xl mx-auto">
                <HomeButton
                    title="오늘의 추억 기록하기"
                    subTitle="잊고 싶지 않은 순간"
                    colorClass="bg-senior-green text-white hover:bg-[#3D5535]"
                    onClick={() => navigate('/write')}
                    icon={(
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-12 h-12">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L10.582 16.07a4.5 4.5 0 01-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 011.13-1.897l8.932-8.931zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0115.75 21H5.25A2.25 2.25 0 013 18.75V8.25A2.25 2.25 0 015.25 6H10" />
                        </svg>
                    )}
                />

                <HomeButton
                    title="내가 남긴 이야기 보기"
                    subTitle="차곡차곡 쌓인 추억"
                    colorClass="bg-[#D9A364] text-white hover:bg-[#C28C50]"
                    onClick={() => navigate('/gallery')}
                    icon={(
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-12 h-12">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.409a2.25 2.25 0 013.182 0l2.909 2.909m-18 3.75h16.5a1.5 1.5 0 001.5-1.5V6a1.5 1.5 0 00-1.5-1.5H3.75A1.5 1.5 0 002.25 6v12a1.5 1.5 0 001.5 1.5zm10.5-11.25h.008v.008h-.008V8.25zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z" />
                        </svg>
                    )}
                />

                <HomeButton
                    title="나의 엔딩 노트"
                    subTitle="마지막으로 전하고 싶은 말"
                    colorClass="bg-senior-orange text-white hover:bg-[#D47A4D]"
                    onClick={() => alert("준비 중인 기능입니다.")}
                    icon={(
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-12 h-12">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25" />
                        </svg>
                    )}
                />
            </div>
        </div>
    );
}

export default Home;
