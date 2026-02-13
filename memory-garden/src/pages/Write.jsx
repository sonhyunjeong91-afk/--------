import React, { useState, useContext, useEffect } from 'react';
import { useFirestore } from '../hooks/useFirestore';
import { useStorage } from '../hooks/useStorage';
import { AuthContext } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import QuestionCard from '../components/QuestionCard';
import SafeButton from '../components/SafeButton';
import { QUESTIONS } from '../constants/questions';

function Write() {
    const [title, setTitle] = useState('');
    const [content, setContent] = useState('');
    const [file, setFile] = useState(null);
    const [filePreview, setFilePreview] = useState(null);
    const [currentQuestion, setCurrentQuestion] = useState('');

    const { addDocument, isPending: isFirestorePending } = useFirestore('memories');
    const { uploadFile, isPending: isStoragePending } = useStorage();
    const { user } = useContext(AuthContext);
    const navigate = useNavigate();

    const isPending = isFirestorePending || isStoragePending;

    // Initialize random question
    useEffect(() => {
        shuffleQuestion();
    }, []);

    const shuffleQuestion = () => {
        const randomIndex = Math.floor(Math.random() * QUESTIONS.length);
        setCurrentQuestion(QUESTIONS[randomIndex]);
    };

    // Cleanup preview URL on unmount
    useEffect(() => {
        return () => {
            if (filePreview) URL.revokeObjectURL(filePreview);
        };
    }, [filePreview]);

    const handleFileChange = (e) => {
        const selected = e.target.files[0];
        if (selected) {
            setFile(selected);
            setFilePreview(URL.createObjectURL(selected));
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!user) {
            alert("로그인이 필요합니다.");
            navigate('/login');
            return;
        }

        if (title.trim() === '' || content.trim() === '') {
            alert("제목과 내용을 모두 입력해주세요.");
            return;
        }

        let imageUrl = '';

        // Upload image if selected
        if (file) {
            try {
                imageUrl = await uploadFile(file);
            } catch (err) {
                alert("사진 업로드 중 문제가 발생했습니다.");
                return;
            }
        }

        const success = await addDocument({
            uid: user.uid,
            author: user.displayName,
            title,
            content,
            imageUrl,
            // Date string for display, Timestamp is added in hook for sorting
            date: new Date().toLocaleDateString()
        });

        if (success) {
            alert("성공적으로 간직되었습니다!");
            navigate('/gallery');
        }
    };

    return (
        <div className="max-w-3xl mx-auto space-y-8">
            <div className="relative">
                <QuestionCard
                    question={currentQuestion}
                    subText="이 질문에 대해 어떻게 생각하시나요?"
                />
                <button
                    onClick={shuffleQuestion}
                    className="absolute top-4 right-4 bg-gray-100 p-2 rounded-full text-gray-500 hover:bg-gray-200 transition-colors"
                    title="다른 질문 보기"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0l3.181 3.183a8.25 8.25 0 0013.803-3.7M4.031 9.865a8.25 8.25 0 0113.803-3.7l3.181 3.182m0-4.991v4.99" />
                    </svg>
                </button>
            </div>

            <form onSubmit={handleSubmit} className="bg-white shadow-soft rounded-3xl p-8 md:p-12 border border-stone-100">

                {/* Title Input */}
                <div className="mb-10">
                    <label className="block text-senior-green text-2xl font-bold mb-4" htmlFor="title">
                        이야기 제목
                    </label>
                    <input
                        className="w-full bg-senior-bg border-b-2 border-senior-green/30 focus:border-senior-green outline-none py-4 px-2 text-2xl transition-colors rounded-t-lg"
                        id="title"
                        type="text"
                        placeholder="제목을 입력해주세요"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                    />
                </div>

                {/* Content Input */}
                <div className="mb-10">
                    <label className="block text-senior-green text-2xl font-bold mb-4" htmlFor="content">
                        이야기 내용
                    </label>
                    <textarea
                        className="w-full bg-senior-bg border-2 border-transparent focus:border-senior-green/30 outline-none p-6 text-xl leading-relaxed rounded-2xl h-80 resize-none transition-all placeholder:text-gray-400"
                        id="content"
                        placeholder="이곳을 눌러 이야기를 들려주세요..."
                        value={content}
                        onChange={(e) => setContent(e.target.value)}
                    ></textarea>
                </div>

                {/* Image Input */}
                <div className="mb-12">
                    <label className="block text-senior-green text-2xl font-bold mb-4" htmlFor="file">
                        추억 사진 (선택)
                    </label>

                    <div className="space-y-4">
                        <input
                            type="file"
                            id="file"
                            accept="image/*"
                            onChange={handleFileChange}
                            className="block w-full text-lg text-gray-500
                        file:mr-4 file:py-4 file:px-8
                        file:rounded-full file:border-0
                        file:text-lg file:font-semibold
                        file:bg-senior-orange/10 file:text-senior-orange
                        hover:file:bg-senior-orange/20
                        cursor-pointer
                    "
                        />

                        {filePreview && (
                            <div className="relative w-full aspect-video rounded-3xl overflow-hidden border-2 border-gray-200 shadow-md bg-gray-50">
                                <img
                                    src={filePreview}
                                    alt="Preview"
                                    className="w-full h-full object-contain"
                                />
                                <button
                                    type="button"
                                    onClick={() => {
                                        setFile(null);
                                        setFilePreview(null);
                                        document.getElementById('file').value = '';
                                    }}
                                    className="absolute top-4 right-4 bg-white/80 p-2 rounded-full text-gray-600 hover:bg-white transition-colors"
                                >
                                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-6 h-6">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                                    </svg>
                                </button>
                            </div>
                        )}
                    </div>
                </div>

                {/* Loading Message or Actions */}
                {isPending ? (
                    <div className="text-center py-10 bg-senior-bg/50 rounded-2xl animate-pulse">
                        <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-senior-green mx-auto mb-6"></div>
                        <h3 className="text-3xl font-bold text-senior-green mb-2">
                            선생님, 소중한 기억을<br />간직하고 있어요...
                        </h3>
                        <p className="text-gray-500 text-lg">잠시만 기다려주세요.</p>
                    </div>
                ) : (
                    <div className="flex flex-col md:flex-row gap-4 justify-end">
                        <SafeButton
                            variant="neutral"
                            type="button"
                            onClick={() => navigate(-1)}
                        >
                            취소하기
                        </SafeButton>
                        <SafeButton
                            variant="primary"
                            type="submit"
                        >
                            저장하기
                        </SafeButton>
                    </div>
                )}

            </form>
        </div>
    );
}

export default Write;
