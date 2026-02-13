import React, { useContext } from 'react';
import { useFirestore } from '../hooks/useFirestore';
import { AuthContext } from '../context/AuthContext';
import { Link, useNavigate } from 'react-router-dom';
import QuestionCard from '../components/QuestionCard';
import SafeButton from '../components/SafeButton';

function Gallery() {
    const { documents: memories, isPending, error } = useFirestore('memories');
    const { user } = useContext(AuthContext);
    const navigate = useNavigate();

    return (
        <div className="space-y-10">
            <QuestionCard
                question="추억 정원"
                subText="심어두신 소중한 기억들이 자라고 있습니다."
            />

            <div className="flex justify-end">
                <SafeButton
                    variant='primary'
                    onClick={() => navigate('/write')}
                >
                    새 추억 심기
                </SafeButton>
            </div>

            {error && <p className="text-red-500 text-center text-xl">{error}</p>}

            {isPending && <p className="text-center text-gray-500 text-2xl py-20">추억을 불러오는 중입니다...</p>}

            {memories && memories.length === 0 && !isPending && (
                <div className="text-center py-20 bg-white rounded-3xl shadow-soft">
                    <p className="text-2xl text-gray-500 mb-6">아직 심어진 추억이 없습니다.</p>
                    <SafeButton variant='secondary' onClick={() => navigate('/write')}>
                        첫 번째 추억 기록하러 가기
                    </SafeButton>
                </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {memories && memories.map((memory) => (
                    <div key={memory.id} className="bg-white rounded-3xl shadow-soft hover:shadow-button transition-all duration-300 border-2 border-stone-100 overflow-hidden group flex flex-col">

                        {/* Image Section - Show only if imageUrl exists */}
                        {memory.imageUrl && (
                            <div className="w-full h-64 overflow-hidden bg-gray-100">
                                <img
                                    src={memory.imageUrl}
                                    alt={memory.title}
                                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                                />
                            </div>
                        )}

                        <div className="p-8 flex-1 flex flex-col">
                            <div className="flex justify-between items-start mb-6">
                                <span className="bg-senior-bg text-senior-green font-bold px-4 py-2 rounded-xl text-lg">
                                    {memory.date}
                                </span>
                                {user && user.uid === memory.uid && (
                                    <span className="text-sm bg-blue-50 text-blue-600 px-3 py-1 rounded-full font-bold">내 추억</span>
                                )}
                            </div>

                            <h3 className="text-3xl font-bold mb-4 text-senior-text leading-tight group-hover:text-senior-green transition-colors">
                                {memory.title}
                            </h3>

                            <div className="w-full h-px bg-gray-100 my-4"></div>

                            <p className="text-gray-600 text-xl leading-loose line-clamp-5 whitespace-pre-line mb-6 flex-1">
                                {memory.content}
                            </p>

                            <div className="text-right text-base text-gray-400 font-medium">
                                지은이: {memory.author}
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default Gallery;
