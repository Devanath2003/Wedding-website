import React, { useState, useEffect } from 'react';
import { Heart, Sparkles } from 'lucide-react';

interface PreloaderProps {
    onEnter: () => void;
}

const Preloader: React.FC<PreloaderProps> = ({ onEnter }) => {
    const [loading, setLoading] = useState(true);
    const [showButton, setShowButton] = useState(false);
    const [progress, setProgress] = useState(0);

    useEffect(() => {
        // Simulate loading progress
        const interval = setInterval(() => {
            setProgress(prev => {
                if (prev >= 100) {
                    clearInterval(interval);
                    setTimeout(() => {
                        setLoading(false);
                        setTimeout(() => setShowButton(true), 500);
                    }, 500);
                    return 100;
                }
                return prev + Math.random() * 10;
            });
        }, 200);

        return () => clearInterval(interval);
    }, []);

    return (
        <div className="fixed inset-0 bg-black z-[9999] flex flex-col items-center justify-center text-white overflow-hidden">
            {/* Background Effects */}
            <div className="absolute inset-0 opacity-20">
                <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-pink-600 rounded-full blur-[100px] animate-pulse"></div>
                <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-purple-600 rounded-full blur-[100px] animate-pulse" style={{ animationDelay: '1s' }}></div>
            </div>

            <div className="relative z-10 flex flex-col items-center">
                {loading ? (
                    <div className="flex flex-col items-center gap-8">
                        <div className="relative">
                            <Heart className="w-16 h-16 text-pink-500 animate-pulse" fill="currentColor" />
                            <div className="absolute inset-0 animate-ping opacity-50">
                                <Heart className="w-16 h-16 text-pink-500" fill="currentColor" />
                            </div>
                        </div>

                        <div className="flex flex-col items-center gap-2">
                            <div className="text-2xl font-light tracking-[0.2em] animate-pulse">
                                LOADING MEMORIES
                            </div>
                            <div className="w-48 h-1 bg-white/10 rounded-full overflow-hidden">
                                <div
                                    className="h-full bg-gradient-to-r from-pink-500 to-purple-500 transition-all duration-300 ease-out"
                                    style={{ width: `${progress}%` }}
                                />
                            </div>
                            <div className="text-xs font-mono opacity-50 mt-1">
                                {Math.round(progress)}%
                            </div>
                        </div>
                    </div>
                ) : (
                    <div className={`flex flex-col items-center gap-8 transition-all duration-1000 ${showButton ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
                        <div className="text-4xl font-light tracking-[0.3em] text-center">
                            <div>ADARSH</div>
                            <div className="text-sm my-2 opacity-50">×</div>
                            <div>DEVIKA</div>
                        </div>

                        <button
                            onClick={onEnter}
                            className="group relative px-8 py-3 bg-transparent overflow-hidden rounded-full transition-all duration-300 hover:scale-105"
                        >
                            <div className="absolute inset-0 border border-white/30 rounded-full group-hover:border-white/60 transition-colors"></div>
                            <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                            <div className="relative flex items-center gap-3">
                                <span className="text-lg font-light tracking-widest">ENTER</span>
                                <Sparkles className="w-4 h-4 animate-pulse" />
                            </div>
                        </button>

                        <div className="text-xs font-mono opacity-30 mt-4">
                            EXPERIENCE THE JOURNEY
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Preloader;
