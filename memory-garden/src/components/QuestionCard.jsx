import React from 'react';

function QuestionCard({ question, subText, className = '' }) {
    return (
        <div className={`bg-white rounded-3xl p-8 md:p-12 shadow-soft border border-stone-100 text-center ${className}`}>
            <h2 className="text-3xl md:text-4xl font-bold text-[#4A6741] mb-4 leading-normal break-keep">
                {question}
            </h2>
            {subText && (
                <p className="text-xl text-gray-500 font-medium">
                    {subText}
                </p>
            )}
        </div>
    );
}

export default QuestionCard;
