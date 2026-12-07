import { useState } from "react";
import { useNavigate, useLocation, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import logo from "../assets/logo2-1.png";
import logoText from "../assets/logo3.png";
import Seo from "../components/Seo";

const MODES = ["sign-in", "sign-up", "magic-link"];

const TAB_LABEL = {
	"sign-in": "Sign In",
	"sign-up": "Sign Up",
	"magic-link": "Magic Link",
};

export default function Login() {
	const { login, signUp, sendMagicLink } = useAuth();
	const navigate = useNavigate();
	const location = useLocation();
	const from = location.state?.from?.pathname ?? "/";

	const [mode, setMode] = useState("sign-in");
	const [email, setEmail] = useState("");
	const [password, setPassword] = useState("");
	const [confirm, setConfirm] = useState("");
	const [error, setError] = useState("");
	const [loading, setLoading] = useState(false);
	const [done, setDone] = useState(""); // success message

	const [showPassword, setShowPassword] = useState(false);

	function switchMode(next) {
		setMode(next);
		setError("");
		setDone("");
		setPassword("");
		setConfirm("");
		setShowPassword(false);
	}

	async function handleSubmit(e) {
		e.preventDefault();
		setError("");
		setDone("");

		if (mode === "sign-up" && password !== confirm) {
			setError("Passwords do not match.");
			return;
		}

		setLoading(true);
		try {
			if (mode === "sign-in") {
				await login(email, password);
				navigate(from, { replace: true });
			} else if (mode === "sign-up") {
				await signUp(email, password);
				setDone("Account created! Check your email to confirm your address before signing in.");
			} else {
				await sendMagicLink(email);
				setDone("Magic link sent! Check your inbox and click the link to sign in.");
			}
		} catch (err) {
			setError(err.message ?? "Something went wrong.");
		} finally {
			setLoading(false);
		}
	}

	return (
		<>
			<Seo title="Login | Floating Monk" description="Sign in to Floating Monk to access your dashboard, subscriptions, and community tools." path="/login" />
			<main className="min-h-screen flex items-center justify-center px-6 py-12 bg-slate-950 relative overflow-hidden">
				{/* Global background effects */}
				<div className="absolute top-0 left-0 w-full h-full pointer-events-none">
					<div className="absolute top-[-10%] right-[-10%] w-[40%] h-[40%] bg-indigo-500/10 blur-[120px] rounded-full" />
					<div className="absolute bottom-[-10%] left-[-10%] w-[40%] h-[40%] bg-purple-500/10 blur-[120px] rounded-full" />
				</div>

				<div className="w-full max-w-[420px] relative z-10">
					<div className="glass-card rounded-[3rem] p-10 pt-16 relative overflow-hidden border border-white/5 shadow-2xl bg-white/[0.02] backdrop-blur-3xl">
						{/* Decorative glow */}
						<div className="absolute -top-24 -right-24 w-48 h-48 bg-[#FF5C00]/5 blur-[80px] rounded-full pointer-events-none" />

						<div className="mb-6 text-center absolute top-6 left-8">
							<Link
								to="/"
								className="inline-flex items-center gap-2 text-[#FF5C00] font-space-grotesk text-[10px] uppercase tracking-[0.2em] font-black hover:opacity-80 transition-opacity"
							>
								<span className="material-symbols-outlined text-sm">arrow_back</span>
								Home
							</Link>
						</div>

						{/* Logo */}
						<div className="flex flex-col items-center gap-3 mb-10">
							<img src={logoText} alt="Floating Monk" className="h-7 w-auto" />
							<div className="h-px w-8 bg-[#FF5C00]/30 mt-2" />
						</div>

						<p className="font-inter text-slate-500 text-[13px] mb-10 text-center font-medium leading-relaxed px-2">
							Access your premium translation features and sync your settings with our advanced AI ecosystem.
						</p>

						{/* Mode tabs */}
						<div className="flex gap-1 p-1 bg-white/5 rounded-[1.25rem] mb-8 border border-white/[0.03]">
							{MODES.map(m => (
								<button
									key={m}
									type="button"
									onClick={() => switchMode(m)}
									className={`flex-1 py-2.5 rounded-xl font-space-grotesk text-[10px] uppercase tracking-[0.15em] font-black transition-all ${
										mode === m ? "bg-[#FF5C00] text-white shadow-lg shadow-[#FF5C00]/20" : "text-gray-500 hover:text-gray-300"
									}`}
								>
									{TAB_LABEL[m]}
								</button>
							))}
						</div>

						{/* Success state */}
						{done ? (
							<div className="flex flex-col items-center gap-4 py-8 text-center animate-in fade-in zoom-in-95 duration-300">
								<div className="w-16 h-16 rounded-3xl bg-[#FF5C00]/10 flex items-center justify-center mb-2">
									<span className="material-symbols-outlined text-3xl text-[#FF5C00]">mark_email_read</span>
								</div>
								<p className="font-inter text-gray-300 text-sm leading-relaxed px-4">{done}</p>
								<button
									type="button"
									onClick={() => {
										setDone("");
										setEmail("");
									}}
									className="mt-4 text-[#FF5C00] font-space-grotesk text-xs uppercase tracking-widest font-black hover:opacity-80 transition-opacity flex items-center gap-2"
								>
									<span className="material-symbols-outlined text-sm">restart_alt</span>
									Start over
								</button>
							</div>
						) : (
							<form onSubmit={handleSubmit} className="space-y-5">
								{error && (
									<div className="px-4 py-3 bg-red-500/10 border border-red-500/20 rounded-xl text-red-400 font-inter text-xs font-bold animate-in slide-in-from-top-1 duration-200">
										{error}
									</div>
								)}

								<div className="space-y-2">
									<label className="block font-space-grotesk text-[10px] uppercase tracking-[0.2em] text-gray-500 font-black ml-1">Email Address</label>
									<div className="relative">
										<span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-gray-600 text-lg">mail</span>
										<input
											type="email"
											required
											autoComplete="email"
											value={email}
											onChange={e => setEmail(e.target.value)}
											className="w-full bg-white/5 border border-white/10 rounded-2xl pl-12 pr-4 py-3.5 font-inter text-white text-sm placeholder-gray-700 focus:outline-none focus:border-[#FF5C00]/50 focus:bg-white/[0.08] transition-all"
											placeholder="you@example.com"
										/>
									</div>
								</div>

								{(mode === "sign-in" || mode === "sign-up") && (
									<div className="space-y-2">
										<label className="block font-space-grotesk text-[10px] uppercase tracking-[0.2em] text-gray-500 font-black ml-1">Password</label>
										<div className="relative">
											<span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-gray-600 text-lg">lock</span>
											<input
												type={showPassword ? "text" : "password"}
												required
												autoComplete={mode === "sign-up" ? "new-password" : "current-password"}
												value={password}
												onChange={e => setPassword(e.target.value)}
												className="w-full bg-white/5 border border-white/10 rounded-2xl pl-12 pr-12 py-3.5 font-inter text-white text-sm placeholder-gray-700 focus:outline-none focus:border-[#FF5C00]/50 focus:bg-white/[0.08] transition-all"
												placeholder="••••••••"
											/>
											<button
												type="button"
												onClick={() => setShowPassword(!showPassword)}
												className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-600 hover:text-white transition-colors p-1"
											>
												<span className="material-symbols-outlined text-xl">{showPassword ? "visibility_off" : "visibility"}</span>
											</button>
										</div>
									</div>
								)}

								{mode === "sign-up" && (
									<div className="space-y-2">
										<label className="block font-space-grotesk text-[10px] uppercase tracking-[0.2em] text-slate-500 font-black ml-1">Confirm Password</label>
										<div className="relative">
											<span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-slate-600 text-lg">shield</span>
											<input
												type={showPassword ? "text" : "password"}
												required
												autoComplete="new-password"
												value={confirm}
												onChange={e => setConfirm(e.target.value)}
												className="w-full bg-white/5 border border-white/10 rounded-2xl pl-12 pr-12 py-4 font-inter text-white text-sm placeholder-slate-700 focus:outline-none focus:border-indigo-500/50 focus:bg-white/[0.08] transition-all"
												placeholder="••••••••"
											/>
											<button
												type="button"
												onClick={() => setShowPassword(!showPassword)}
												className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-600 hover:text-white transition-colors p-1"
											>
												<span className="material-symbols-outlined text-xl">{showPassword ? "visibility_off" : "visibility"}</span>
											</button>
										</div>
									</div>
								)}

								{mode === "magic-link" && (
									<div className="px-4 py-4 bg-[#FF5C00]/5 border border-[#FF5C00]/10 rounded-2xl">
										<p className="font-inter text-gray-500 text-[11px] leading-relaxed font-medium">
											We'll send a secure one-click link to your inbox. No password required for this session.
										</p>
									</div>
								)}

								<button
									type="submit"
									disabled={loading}
									className="w-full mt-4 py-4 bg-[#FF5C00] text-white font-space-grotesk text-xs uppercase tracking-[0.2em] font-black rounded-2xl hover:bg-[#FF5C00]/90 shadow-xl shadow-[#FF5C00]/10 transition-all active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed"
								>
									{loading ? "Please wait…" : mode === "sign-in" ? "Sign In" : mode === "sign-up" ? "Create Account" : "Send Magic Link"}
								</button>

								<div className="pt-4 text-center">
									{mode === "sign-in" ? (
										<p className="font-inter text-gray-600 text-[11px] font-bold">
											No account?{" "}
											<button type="button" onClick={() => switchMode("sign-up")} className="text-[#FF5C00] hover:underline underline-offset-4 transition-all">
												Create one
											</button>{" "}
											or{" "}
											<button
												type="button"
												onClick={() => switchMode("magic-link")}
												className="text-[#FF5C00] hover:underline underline-offset-4 transition-all"
											>
												use magic link
											</button>
										</p>
									) : (
										<button
											type="button"
											onClick={() => switchMode("sign-in")}
											className="font-inter text-gray-600 text-[11px] font-bold hover:text-gray-400 transition-colors"
										>
											Already have an account? <span className="text-[#FF5C00] ml-1">Sign in instead</span>
										</button>
									)}
								</div>
							</form>
						)}
					</div>
				</div>
			</main>
		</>
	);
}
