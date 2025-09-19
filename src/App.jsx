import React, { useState, useEffect } from "react";
import {
	Heart,
	Calendar,
	MapPin,
	Clock,
	Lock,
	Eye,
	EyeOff,
} from "lucide-react";

export default function WeddingInvitation() {
	const [isVisible, setIsVisible] = useState(false);
	const [showDetails, setShowDetails] = useState(false);
	const [isAuthenticated, setIsAuthenticated] = useState(false);
	const [password, setPassword] = useState("");
	const [showPassword, setShowPassword] = useState(false);
	const [error, setError] = useState("");
	const [timeLeft, setTimeLeft] = useState({});

	const correctPassword = "Afsha2025";
	const weddingDate = new Date("2025-11-12T18:00:00");

	// Countdown Timer
	useEffect(() => {
		const timer = setInterval(() => {
			const now = new Date().getTime();
			const distance = weddingDate.getTime() - now;

			if (distance > 0) {
				setTimeLeft({
					days: Math.floor(distance / (1000 * 60 * 60 * 24)),
					hours: Math.floor(
						(distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)
					),
					minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
					seconds: Math.floor((distance % (1000 * 60)) / 1000),
				});
			} else {
				setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
			}
		}, 1000);

		return () => clearInterval(timer);
	}, [weddingDate]);

	useEffect(() => {
		if (isAuthenticated) {
			setIsVisible(true);
			const timer = setTimeout(() => setShowDetails(true), 1500);
			return () => clearTimeout(timer);
		}
	}, [isAuthenticated]);

	const handlePasswordSubmit = () => {
		if (password.trim() === correctPassword) {
			setIsAuthenticated(true);
			setError("");
		} else {
			setError("Incorrect password. Please try again.");
			setPassword("");
		}
	};

	const handleKeyPress = (e) => {
		if (e.key === "Enter") {
			handlePasswordSubmit();
		}
	};

	// Password Protection - Simplified Envelope Style
	if (!isAuthenticated) {
		return (
			<div className="min-h-screen bg-gradient-to-br from-rose-100 via-pink-50 to-purple-100 flex items-center justify-center p-4 relative overflow-hidden">
				{/* Animated Background Elements */}
				<div className="absolute inset-0 overflow-hidden">
					{[...Array(15)].map((_, i) => (
						<div
							key={i}
							className="absolute animate-pulse"
							style={{
								left: `${Math.random() * 100}%`,
								top: `${Math.random() * 100}%`,
								animationDelay: `${Math.random() * 3}s`,
								animationDuration: `${3 + Math.random() * 2}s`,
							}}
						>
							<Heart
								className="text-pink-200 opacity-20"
								size={Math.random() * 15 + 8}
							/>
						</div>
					))}
				</div>

				{/* Envelope Design */}
				<div className="relative">
					{/* Ornamental Border for Envelope */}
					<div className="w-96 h-64 bg-gradient-to-br from-gold-200 via-yellow-100 to-amber-200 rounded-3xl shadow-2xl relative transform rotate-1 animate-pulse">
						<div className="absolute inset-1 bg-gradient-to-br from-white to-rose-50 rounded-3xl shadow-inner"></div>

						{/* Inner Envelope Content */}
						<div className="absolute inset-2 bg-gradient-to-br from-white via-rose-50 to-pink-50 rounded-3xl border border-rose-200 relative">
							{/* Decorative Hearts Border */}
							<div className="absolute top-6 left-1/2 transform -translate-x-1/2">
								<div className="flex items-center space-x-2">
									<Heart className="text-rose-400 animate-pulse" size={16} />
									<div className="w-8 h-px bg-gradient-to-r from-transparent via-rose-300 to-transparent"></div>
									<Heart className="text-rose-400 animate-pulse" size={16} />
								</div>
							</div>

							{/* Wedding Invitation Title */}
							<div className="absolute inset-0 flex flex-col items-center justify-center">
								<div className="text-center space-y-4">
									{/* Title */}
									<h2 className="text-2xl font-bold bg-gradient-to-r from-rose-600 via-pink-600 to-purple-600 bg-clip-text text-transparent">
										Wedding Invitation
									</h2>

									{/* Couple Names */}
									<div className="space-y-3">
										<p className="text-lg font-serif text-gray-700 animate-pulse">
											Afsha & Shoaib
										</p>
										<div className="flex justify-center items-center space-x-2">
											<div className="w-8 h-px bg-rose-300"></div>
											<Heart
												className="text-rose-500 animate-bounce"
												size={14}
												fill="currentColor"
											/>
											<div className="w-8 h-px bg-rose-300"></div>
										</div>
									</div>

									{/* Decorative hearts */}
									<div className="flex justify-center space-x-3 mt-4">
										<Heart
											className="text-pink-400 animate-pulse"
											size={12}
											fill="currentColor"
										/>
										<span className="text-red-500 animate-bounce">💕</span>
										<Heart
											className="text-rose-400 animate-pulse"
											size={12}
											fill="currentColor"
											style={{ animationDelay: "0.5s" }}
										/>
										<span
											className="text-pink-500 animate-bounce"
											style={{ animationDelay: "0.3s" }}
										>
											💖
										</span>
										<Heart
											className="text-purple-400 animate-pulse"
											size={12}
											fill="currentColor"
											style={{ animationDelay: "1s" }}
										/>
									</div>
								</div>
							</div>

							{/* Decorative Elements */}
							<div className="absolute top-3 left-3 text-yellow-500 text-sm animate-pulse">
								🌹
							</div>
							<div
								className="absolute top-3 right-3 text-yellow-500 text-sm animate-pulse"
								style={{ animationDelay: "0.5s" }}
							>
								🌹
							</div>
							<div className="absolute bottom-32 left-3 text-red-500 text-sm animate-pulse">
								🏮
							</div>
							<div
								className="absolute bottom-32 right-3 text-red-500 text-sm animate-pulse"
								style={{ animationDelay: "1s" }}
							>
								🏮
							</div>

							{/* Bottom decorative line */}
							<div className="absolute bottom-28 left-1/2 transform -translate-x-1/2">
								<div className="flex items-center space-x-2">
									<Heart className="text-rose-400 animate-pulse" size={12} />
									<div className="w-16 h-px bg-gradient-to-r from-transparent via-rose-300 to-transparent"></div>
									<Heart className="text-rose-400 animate-pulse" size={12} />
								</div>
							</div>
						</div>

						{/* Password Input */}
						<div className="absolute bottom-4 left-4 right-4">
							<div className="bg-gradient-to-r from-rose-100 to-pink-100 rounded-2xl p-4 backdrop-blur-sm shadow-lg border border-rose-200">
								<p className="text-sm text-gray-700 text-center mb-3 font-serif">
									Enter password to unlock invitation
								</p>
								<div className="relative">
									<input
										type={showPassword ? "text" : "password"}
										value={password}
										onChange={(e) => setPassword(e.target.value)}
										onKeyPress={handleKeyPress}
										placeholder="Password"
										className="w-full px-4 py-2 border border-rose-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-rose-400 focus:border-transparent bg-white/80 backdrop-blur-sm text-sm"
									/>
									<button
										type="button"
										onClick={() => setShowPassword(!showPassword)}
										className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
									>
										{showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
									</button>
								</div>

								{error && (
									<p className="text-red-500 text-xs text-center mt-2 animate-pulse">
										{error}
									</p>
								)}

								<button
									onClick={handlePasswordSubmit}
									className="w-full mt-3 bg-gradient-to-r from-rose-500 to-pink-500 hover:from-rose-600 hover:to-pink-600 text-white py-2 rounded-xl text-sm font-semibold shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300"
								>
									Open Invitation 💕
								</button>

								<div className="text-center mt-3">
									<p className="text-xs text-gray-600">
										Hint: Bride's first name + Year
									</p>
									<div className="flex justify-center mt-1 space-x-1">
										<Heart
											className="text-rose-300 animate-pulse"
											size={8}
											fill="currentColor"
										/>
										<Heart
											className="text-pink-300 animate-pulse"
											size={8}
											fill="currentColor"
											style={{ animationDelay: "0.5s" }}
										/>
										<Heart
											className="text-rose-300 animate-pulse"
											size={8}
											fill="currentColor"
											style={{ animationDelay: "1s" }}
										/>
									</div>
								</div>
							</div>
						</div>
					</div>
				</div>
			</div>
		);
	}

	return (
		<div className="min-h-screen bg-gradient-to-br from-rose-100 via-pink-50 to-purple-100 flex items-center justify-center p-4 relative overflow-hidden">
			{/* Animated Background Elements */}
			<div className="absolute inset-0 overflow-hidden">
				{[...Array(25)].map((_, i) => (
					<div
						key={i}
						className="absolute animate-pulse"
						style={{
							left: `${Math.random() * 100}%`,
							top: `${Math.random() * 100}%`,
							animationDelay: `${Math.random() * 3}s`,
							animationDuration: `${3 + Math.random() * 2}s`,
						}}
					>
						{Math.random() > 0.7 ? (
							<span className="text-red-200 opacity-40 text-xl">💕</span>
						) : Math.random() > 0.5 ? (
							<span className="text-pink-200 opacity-40 text-lg">💖</span>
						) : (
							<Heart
								className="text-pink-200 opacity-30"
								size={Math.random() * 20 + 10}
							/>
						)}
					</div>
				))}
			</div>

			{/* Floating Petals with Love Theme */}
			<div className="absolute inset-0 pointer-events-none">
				{[...Array(20)].map((_, i) => (
					<div
						key={`petal-${i}`}
						className={`absolute animate-bounce opacity-60`}
						style={{
							left: `${Math.random() * 100}%`,
							top: `${Math.random() * 100}%`,
							animationDelay: `${Math.random() * 4}s`,
							animationDuration: `${4 + Math.random() * 3}s`,
						}}
					>
						{Math.random() > 0.6 ? (
							<div className="w-3 h-3 bg-gradient-to-br from-rose-300 to-pink-400 rounded-full"></div>
						) : Math.random() > 0.3 ? (
							<span className="text-pink-300 text-sm">✨</span>
						) : (
							<span className="text-rose-300 text-xs">💫</span>
						)}
					</div>
				))}
			</div>

			{/* Love-themed Sparkle Effect */}
			<div className="absolute inset-0 pointer-events-none">
				{[...Array(15)].map((_, i) => (
					<div
						key={`sparkle-${i}`}
						className="absolute animate-ping"
						style={{
							left: `${Math.random() * 100}%`,
							top: `${Math.random() * 100}%`,
							animationDelay: `${Math.random() * 3}s`,
							fontSize: `${Math.random() * 8 + 8}px`,
						}}
					>
						{Math.random() > 0.5 ? (
							<span className="text-yellow-300">✨</span>
						) : (
							<span className="text-pink-300">💫</span>
						)}
					</div>
				))}
			</div>

			{/* Main Invitation Card */}
			<div
				className={`relative max-w-lg w-full transform transition-all duration-2000 ${
					isVisible
						? "scale-100 opacity-100 rotate-0"
						: "scale-75 opacity-0 rotate-12"
				}`}
			>
				{/* Ornamental Border */}
				<div className="absolute inset-0 bg-gradient-to-br from-gold-200 via-yellow-100 to-amber-200 rounded-3xl transform rotate-1 animate-pulse"></div>
				<div className="absolute inset-1 bg-gradient-to-br from-white to-rose-50 rounded-3xl shadow-2xl"></div>

				{/* Card Content */}
				<div className="relative bg-gradient-to-br from-white via-rose-50 to-pink-50 rounded-3xl p-8 shadow-2xl border border-rose-200">
					{/* Bismillah in Urdu */}
					<div
						className={`text-center mb-6 transform transition-all duration-1000 delay-300 ${
							showDetails
								? "translate-y-0 opacity-100"
								: "translate-y-4 opacity-0"
						}`}
					>
						<div
							className="text-2xl font-bold text-gray-700 mb-3"
							style={{ fontFamily: "serif" }}
						>
							بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيم
						</div>
						<p className="text-xs text-gray-600 italic">
							"In the name of Allah, the Most Gracious, the Most Merciful"
						</p>
					</div>

					{/* Header with Animated Hearts */}
					<div className="text-center mb-8 relative">
						<div className="flex justify-center items-center mb-4">
							<Heart className="text-rose-400 animate-pulse mr-2" size={24} />
							<div className="h-px bg-gradient-to-r from-transparent via-rose-300 to-transparent flex-1 mx-4"></div>
							<Heart className="text-rose-400 animate-pulse ml-2" size={24} />
						</div>

						{/* Invitation Header */}
						<div
							className={`transform transition-all duration-1000 delay-500 ${
								showDetails
									? "translate-y-0 opacity-100"
									: "translate-y-4 opacity-0"
							}`}
						>
							<p className="text-rose-600 font-serif text-sm mb-2 tracking-widest">
								YOU ARE CORDIALLY INVITED TO
							</p>
							<h1 className="text-3xl font-bold bg-gradient-to-r from-rose-600 via-pink-600 to-purple-600 bg-clip-text text-transparent mb-2">
								The Wedding Celebration
							</h1>
							<div className="w-20 h-1 bg-gradient-to-r from-rose-400 to-pink-400 mx-auto rounded-full"></div>
						</div>
					</div>

					{/* Couple Names with Parents */}
					<div
						className={`text-center mb-8 transform transition-all duration-1000 delay-1000 ${
							showDetails
								? "translate-y-0 opacity-100"
								: "translate-y-6 opacity-0"
						}`}
					>
						<div className="relative space-y-6">
							{/* Bride's Details */}
							<div className="bg-gradient-to-r from-rose-50 to-pink-50 rounded-2xl p-4 border border-rose-100">
								<h2 className="text-2xl font-serif text-gray-800 mb-2">
									<span className="inline-block animate-pulse">
										Afsha Naaz Ansari
									</span>
								</h2>
								<div className="text-sm text-gray-600 space-y-1">
									<p>Daughter of</p>
									<p className="font-semibold text-gray-700">
										Mr. Abid Shakeel & Mrs. Tahira Parveen
									</p>
								</div>
							</div>

							{/* Heart Divider */}
							<div className="flex justify-center items-center my-4">
								<div className="w-16 h-px bg-rose-300"></div>
								<Heart
									className="mx-4 text-rose-500 animate-bounce"
									size={20}
									fill="currentColor"
								/>
								<div className="w-16 h-px bg-rose-300"></div>
							</div>

							{/* Groom's Details */}
							<div className="bg-gradient-to-r from-purple-50 to-indigo-50 rounded-2xl p-4 border border-purple-100">
								<h2 className="text-2xl font-serif text-gray-800 mb-2">
									<span
										className="inline-block animate-pulse"
										style={{ animationDelay: "0.5s" }}
									>
										Shoaib Akhtar Ansari
									</span>
								</h2>
								<div className="text-sm text-gray-600 space-y-1">
									<p>Son of</p>
									<p className="font-semibold text-gray-700">
										Mr. Mohammad Salim Ansari & Mrs. Nasreen Ansari
									</p>
								</div>
							</div>
						</div>
					</div>

					{/* Countdown Timer */}
					<div
						className={`mb-6 transform transition-all duration-1000 delay-1200 ${
							showDetails
								? "translate-y-0 opacity-100"
								: "translate-y-6 opacity-0"
						}`}
					>
						<div className="bg-gradient-to-r from-purple-100 via-pink-100 to-rose-100 rounded-2xl p-4 border border-pink-200">
							<h3 className="text-center text-sm font-semibold text-gray-700 mb-3">
								Countdown to Our Special Day
							</h3>
							<div className="grid grid-cols-4 gap-2 text-center">
								<div className="bg-white/80 rounded-lg p-2 shadow-sm">
									<div className="text-lg font-bold text-rose-600 animate-pulse">
										{timeLeft.days || 0}
									</div>
									<div className="text-xs text-gray-600 uppercase tracking-wide">
										Days
									</div>
								</div>
								<div className="bg-white/80 rounded-lg p-2 shadow-sm">
									<div
										className="text-lg font-bold text-pink-600 animate-pulse"
										style={{ animationDelay: "0.5s" }}
									>
										{timeLeft.hours || 0}
									</div>
									<div className="text-xs text-gray-600 uppercase tracking-wide">
										Hours
									</div>
								</div>
								<div className="bg-white/80 rounded-lg p-2 shadow-sm">
									<div
										className="text-lg font-bold text-purple-600 animate-pulse"
										style={{ animationDelay: "1s" }}
									>
										{timeLeft.minutes || 0}
									</div>
									<div className="text-xs text-gray-600 uppercase tracking-wide">
										Min
									</div>
								</div>
								<div className="bg-white/80 rounded-lg p-2 shadow-sm">
									<div
										className="text-lg font-bold text-rose-500 animate-pulse"
										style={{ animationDelay: "1.5s" }}
									>
										{timeLeft.seconds || 0}
									</div>
									<div className="text-xs text-gray-600 uppercase tracking-wide">
										Sec
									</div>
								</div>
							</div>
						</div>
					</div>

					{/* Wedding Details */}
					<div
						className={`space-y-4 transform transition-all duration-1000 delay-1500 ${
							showDetails
								? "translate-y-0 opacity-100"
								: "translate-y-8 opacity-0"
						}`}
					>
						{/* Date */}
						<div className="flex items-center justify-center bg-gradient-to-r from-rose-50 to-pink-50 rounded-xl p-4 border border-rose-100">
							<Calendar
								className="text-rose-500 mr-3 animate-pulse"
								size={20}
							/>
							<div className="text-center">
								<p className="text-gray-600 text-sm">Date</p>
								<p className="font-semibold text-gray-800">
									November 12th, 2025
								</p>
							</div>
						</div>

						{/* Time */}
						<div className="flex items-center justify-center bg-gradient-to-r from-pink-50 to-purple-50 rounded-xl p-4 border border-pink-100">
							<Clock className="text-pink-500 mr-3 animate-pulse" size={20} />
							<div className="text-center">
								<p className="text-gray-600 text-sm">Time</p>
								<p className="font-semibold text-gray-800">6:00 PM Onwards</p>
							</div>
						</div>

						{/* Venue */}
						<div className="flex items-center justify-center bg-gradient-to-r from-purple-50 to-rose-50 rounded-xl p-4 border border-purple-100">
							<MapPin
								className="text-purple-500 mr-3 animate-pulse"
								size={20}
							/>
							<div className="text-center">
								<p className="text-gray-600 text-sm">Venue</p>
								<p className="font-semibold text-gray-800">PAS Garden</p>
								<p className="text-sm text-gray-600">Vallabh Nagar, Kota</p>
							</div>
						</div>
					</div>

					{/* Sweet Request from Izyan and Aliyan */}
					<div
						className={`text-center mt-6 transform transition-all duration-1000 delay-1800 ${
							showDetails
								? "translate-y-0 opacity-100"
								: "translate-y-4 opacity-0"
						}`}
					>
						<div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-2xl p-4 border border-blue-200">
							<h3 className="text-sm font-semibold text-blue-600 mb-2">
								A Sweet Request
							</h3>
							<p className="text-gray-700 font-serif text-sm leading-relaxed mb-2">
								"Please join us for our special celebration and make our day
								even more memorable with your blessings."
							</p>
							<div className="flex justify-center items-center space-x-3 mt-3">
								<div className="text-center">
									<p className="text-xs font-semibold text-blue-600">
										With Love,
									</p>
									<p className="text-sm font-bold text-purple-600">
										Izyan & Aliyan
									</p>
								</div>
								<div className="flex space-x-1">
									<Heart
										className="text-blue-400 animate-pulse"
										size={12}
										fill="currentColor"
									/>
									<Heart
										className="text-purple-400 animate-pulse"
										size={12}
										fill="currentColor"
										style={{ animationDelay: "0.5s" }}
									/>
								</div>
							</div>
						</div>
					</div>

					{/* Footer Message */}
					<div
						className={`text-center mt-6 transform transition-all duration-1000 delay-2000 ${
							showDetails
								? "translate-y-0 opacity-100"
								: "translate-y-10 opacity-0"
						}`}
					>
						<div className="bg-gradient-to-r from-rose-100 to-pink-100 rounded-2xl p-4 border border-rose-200">
							<p className="text-gray-700 font-serif italic text-sm leading-relaxed">
								"Two hearts, one soul, joining together to start their beautiful
								journey. Your presence would make our special day even more
								memorable and blessed."
							</p>
							<div className="flex justify-center mt-3 space-x-2">
								<Heart
									className="text-rose-400 animate-pulse"
									size={14}
									fill="currentColor"
								/>
								<span className="text-pink-500 animate-bounce text-sm">💕</span>
								<Heart
									className="text-pink-400 animate-pulse"
									size={14}
									fill="currentColor"
									style={{ animationDelay: "0.5s" }}
								/>
								<span
									className="text-rose-500 animate-bounce text-sm"
									style={{ animationDelay: "0.3s" }}
								>
									💖
								</span>
								<Heart
									className="text-rose-400 animate-pulse"
									size={14}
									fill="currentColor"
									style={{ animationDelay: "1s" }}
								/>
							</div>
						</div>
					</div>
				</div>
			</div>

			{/* Sparkle Effect */}
			<div className="absolute inset-0 pointer-events-none">
				{[...Array(10)].map((_, i) => (
					<div
						key={`sparkle-${i}`}
						className="absolute text-yellow-300 animate-ping"
						style={{
							left: `${Math.random() * 100}%`,
							top: `${Math.random() * 100}%`,
							animationDelay: `${Math.random() * 3}s`,
							fontSize: `${Math.random() * 8 + 8}px`,
						}}
					>
						✨
					</div>
				))}
			</div>
		</div>
	);
}
