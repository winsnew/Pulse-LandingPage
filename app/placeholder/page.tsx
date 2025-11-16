"use client";
import { useEffect, useState } from "react";

export default function ComingSoon() {
	const [timeLeft, setTimeLeft] = useState({
		days: 7,
		hours: 0,
		minutes: 0,
		seconds: 0,
	});

	useEffect(() => {
		const targetDate = new Date();
		targetDate.setDate(targetDate.getDate() + 7);

		const calculateTimeLeft = () => {
			const now = new Date().getTime();
			const difference = targetDate.getTime() - now;

			if (difference > 0) {
				setTimeLeft({
					days: Math.floor(difference / (1000 * 60 * 60 * 24)),
					hours: Math.floor(
						(difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)
					),
					minutes: Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60)),
					seconds: Math.floor((difference % (1000 * 60)) / 1000),
				});
			}
		};

		calculateTimeLeft();
		const timer = setInterval(calculateTimeLeft, 1000);

		return () => clearInterval(timer);
	}, []);

	return (
		<div className="min-h-screen relative overflow-hidden">
			{/* Content */}
			<div className="relative z-10 min-h-screen flex items-center justify-center px-4">
				<div className="text-center max-w-2xl mx-auto">
					{/* Main heading */}
					<div className="mb-8">
						<h1 className="text-6xl md:text-7xl font-bold text-white mb-6 tracking-tight">
							Coming Soon
						</h1>
						<p className="text-xl text-slate-300 max-w-md mx-auto">
							Something amazing is on the way. Stay tuned for the big reveal!
						</p>
					</div>

					{/* Countdown timer */}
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

					{/* Additional info */}
					<div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-6 max-w-md mx-auto">
						<p className="text-slate-300 text-sm">
							We're working hard to bring you an incredible experience. The wait
							will be worth it!
						</p>
					</div>

					{/* Progress bar */}
					<div className="mt-8 max-w-md mx-auto">
						<div className="w-full bg-white/10 rounded-full h-2">
							<div
								className="bg-gradient-to-r from-purple-500 to-blue-500 h-2 rounded-full transition-all duration-1000 ease-out"
								style={{
									width: `${((7 - timeLeft.days) / 7) * 100}%`,
								}}
							></div>
						</div>
						<p className="text-slate-400 text-xs mt-2">
							{Math.round(((7 - timeLeft.days) / 7) * 100)}% closer to launch
						</p>
					</div>
				</div>
			</div>
		</div>
	);
}
