import React from 'react';
import SafeButton from './SafeButton';

function InstallGuide({ onClose }) {
    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in" onClick={onClose}>
            <div
                className="bg-white rounded-3xl w-full max-w-lg p-8 shadow-2xl overflow-y-auto max-h-[90vh]"
                onClick={(e) => e.stopPropagation()}
            >
                <div className="text-center mb-8">
                    <h2 className="text-3xl font-bold text-senior-green mb-4">
                        앱처럼 편하게 사용하세요
                    </h2>
                    <p className="text-gray-600 text-xl leading-relaxed">
                        매번 주소를 입력하지 않고,<br />
                        홈 화면에 <strong>기억 정원</strong>을 심어보세요.
                    </p>
                </div>

                <div className="space-y-8 mb-8">
                    {/* Android Guide */}
                    <div className="bg-gray-50 p-6 rounded-2xl border border-gray-100">
                        <h3 className="text-xl font-bold text-senior-text mb-3 flex items-center gap-2">
                            <span className="text-senior-orange">📱</span> 삼성 갤럭시 (안드로이드)
                        </h3>
                        <ol className="text-gray-600 space-y-2 text-lg list-decimal list-inside pl-2">
                            <li>화면 오른쪽 상단의 <strong>점 3개(⋮)</strong>를 누르세요.</li>
                            <li>메뉴에서 <strong>'앱 설치'</strong> 또는 <strong>'홈 화면에 추가'</strong>를 선택하세요.</li>
                            <li><strong>'추가'</strong> 버튼을 누르면 완성입니다!</li>
                        </ol>
                    </div>

                    {/* iOS Guide */}
                    <div className="bg-gray-50 p-6 rounded-2xl border border-gray-100">
                        <h3 className="text-xl font-bold text-senior-text mb-3 flex items-center gap-2">
                            <span className="text-senior-orange">🍎</span> 아이폰 (Safari)
                        </h3>
                        <ol className="text-gray-600 space-y-2 text-lg list-decimal list-inside pl-2">
                            <li>화면 하단의 <strong>공유 버튼</strong>(네모 위 화살표)을 누르세요.</li>
                            <li>메뉴를 위로 올려 <strong>'홈 화면에 추가'</strong>를 찾으세요.</li>
                            <li>오른쪽 상단의 <strong>'추가'</strong>를 누르면 완성입니다!</li>
                        </ol>
                    </div>
                </div>

                <div className="text-center">
                    <SafeButton variant="primary" onClick={onClose} className="w-full">
                        닫기
                    </SafeButton>
                </div>
            </div>
        </div>
    );
}

export default InstallGuide;
