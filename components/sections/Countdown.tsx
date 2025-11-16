"use client";
import { useEffect, useState } from "react";

export default function ComingSoon() {
    const [timeLeft, setTimeLeft] = useState({
        days: 0,
        hours: 0,
        minutes: 0,
        seconds: 0,
    });
    const [isLoaded, setIsLoaded] = useState(false);

    useEffect(() => {
        const targetDate = new Date('2025-11-05T00:00:00').getTime(); 
        
        const calculateTimeLeft = () => {
            const now = new Date().getTime();
            const difference = targetDate - now;

            if (difference > 0) {
                setTimeLeft({
                    days: Math.floor(difference / (1000 * 60 * 60 * 24)),
                    hours: Math.floor(
                        (difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)
                    ),
                    minutes: Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60)),
                    seconds: Math.floor((difference % (1000 * 60)) / 1000),
                });
            } else {
                setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
            }
            setIsLoaded(true);
        };

        calculateTimeLeft();
        const timer = setInterval(calculateTimeLeft, 1000);

        return () => clearInterval(timer);
    }, []);

const targetDate = new Date('2025-11-05T00:00:00').getTime();
    const today = new Date().getTime();
    const totalDays = Math.ceil((targetDate - today) / (1000 * 60 * 60 * 24));
    const daysPassed = Math.max(0, totalDays - timeLeft.days);
    const progress = totalDays > 0 ? Math.min((daysPassed / totalDays) * 100, 100) : 100;
    const isLaunched = isLoaded && timeLeft.days === 0 && timeLeft.hours === 0 && 
                       timeLeft.minutes === 0 && timeLeft.seconds === 0;

    if (!isLoaded) {
        return (
            <div className="min-h-screen relative overflow-hidden flex items-center justify-center">
                <div className="text-center">
                    <div className="text-white text-xl">Loading...</div>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen relative overflow-hidden">
            {/* Content */}
            <div className="relative z-10 min-h-screen flex items-center justify-center px-4">
                <div className="text-center max-w-2xl mx-auto">
                    {/* Main heading */}
                    <div className="mb-8">
                        <h1 className="text-6xl md:text-7xl font-bold text-white mb-6 tracking-tight">
                            {isLaunched ? "We're Live! 🚀" : "Coming Soon"}
                        </h1>
                        <p className="text-xl text-slate-300 max-w-md mx-auto">
                            {isLaunched 
                                ? "Our project has officially launched! Thank you for your patience." 
                                : "Something amazing is on the way. Stay tuned for the big reveal!"
                            }
                        </p>
                        {/* {!isLaunched && (
                            <p className="text-lg text-purple-400 mt-4 font-semibold">
                                Launching: November 2, 2025
                            </p>
                        )} */}
                    </div>

                    {/* Countdown timer */}
                    {!isLaunched ? (
                        <>
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-2xl mx-auto mb-12">
                                {/* Days */}
                                <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-6">
                                    <div className="text-3xl md:text-4xl font-bold text-white mb-2">
                                        {timeLeft.days.toString().padStart(2, "0")}
                                    </div>
                                    <div className="text-slate-400 text-sm uppercase tracking-wider">
                                        Days
                                    </div>
                                </div>

                                {/* Hours */}
                                <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-6">
                                    <div className="text-3xl md:text-4xl font-bold text-white mb-2">
                                        {timeLeft.hours.toString().padStart(2, "0")}
                                    </div>
                                    <div className="text-slate-400 text-sm uppercase tracking-wider">
                                        Hours
                                    </div>
                                </div>

                                {/* Minutes */}
                                <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-6">
                                    <div className="text-3xl md:text-4xl font-bold text-white mb-2">
                                        {timeLeft.minutes.toString().padStart(2, "0")}
                                    </div>
                                    <div className="text-slate-400 text-sm uppercase tracking-wider">
                                        Minutes
                                    </div>
                                </div>

                                {/* Seconds */}
                                <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-6">
                                    <div className="text-3xl md:text-4xl font-bold text-white mb-2">
                                        {timeLeft.seconds.toString().padStart(2, "0")}
                                    </div>
                                    <div className="text-slate-400 text-sm uppercase tracking-wider">
                                        Seconds
                                    </div>
                                </div>
                            </div>

                            {/* Progress bar */}
                            <div className="mt-8 max-w-md mx-auto">
                                <div className="w-full bg-white/10 rounded-full h-2">
                                    <div
                                        className="bg-gradient-to-r from-purple-500 to-blue-500 h-2 rounded-full transition-all duration-1000 ease-out"
                                        style={{
                                            width: `${progress}%`,
                                        }}
                                    ></div>
                                </div>
                                <p className="text-slate-400 text-xs mt-2">
                                    {Math.round(progress)}% closer to launch
                                </p>
                            </div>
                        </>
                    ) : (
                        <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-8 max-w-md mx-auto mt-8">
                            <div className="text-4xl mb-4">🎉</div>
                            <h3 className="text-2xl font-bold text-white mb-4">Welcome Aboard!</h3>
                            <p className="text-slate-300 text-sm">
                                Our project is now live and ready for you to explore. 
                                Thank you for waiting - we're excited to have you with us!
                            </p>
                            <button className="mt-6 bg-gradient-to-r from-purple-500 to-blue-500 text-white px-6 py-3 rounded-xl font-semibold hover:opacity-90 transition-opacity">
                                Explore Now
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
