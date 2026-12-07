import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import { useEffect, useRef, useState } from "react";
import logo from "../assets/logo2-1.png";
import logoText from "../assets/logo3.png";
import { useAuth } from "../context/AuthContext";

const NAV_LINKS = [
	{ label: "Portfolio", to: "/portfolio" },
	{ label: "Guide", to: "/my-smart-translator/guide" },
	{ label: "Support", to: "/board" },
	{ label: "Privacy Policy", to: "/privacy/my-smart-translator" },
];

const MOBILE_LINKS = [
	{ label: "Home", to: "/" },
	{ label: "Team", href: "/#team" },
	{ label: "Portfolio", to: "/portfolio" },
	{ label: "Guide", to: "/my-smart-translator/guide" },
	{ label: "Support", to: "/board" },
	{ label: "Privacy Policy", to: "/privacy/my-smart-translator" },
	{ label: "Terms", to: "/terms" },
];

export default function Header() {
	const location = useLocation();
	const navigate = useNavigate();
	const { user, logout } = useAuth();
	const [dropdownOpen, setDropdownOpen] = useState(false);
	const [mobileOpen, setMobileOpen] = useState(false);
	const dropdownRef = useRef(null);

	useEffect(() => {
		function handleClick(e) {
			if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
				setDropdownOpen(false);
			}
		}
		document.addEventListener("mousedown", handleClick);
		return () => document.removeEventListener("mousedown", handleClick);
	}, []);

	useEffect(() => {
		setMobileOpen(false);
	}, [location.pathname]);

	async function handleLogout() {
		await logout();
		setDropdownOpen(false);
		setMobileOpen(false);
	}

	function handleAvatarClick() {
		if (user) {
			setDropdownOpen(v => !v);
		} else {
			navigate("/login");
		}
	}

	const initials = user?.email?.[0]?.toUpperCase() ?? "";

	return (
		<header className="bg-[#0A0A0A]/80 backdrop-blur-xl sticky top-0 z-50 border-b border-white/10 shadow-[0_0_20px_rgba(255,92,0,0.1)]">
			<div className="flex items-center justify-between px-2 sm:px-8 py-4 w-full max-w-7xl mx-auto">
				{/* Logo */}
				<div className="flex items-center sm:gap-4 pl-2 sm:pl-0">
					<Link to="/">
						<img src={logo} alt="Floating Monk" className="h-10 w-auto" />
					</Link>
					<img src={logoText} alt="Floating Monk" className="h-10 w-auto" />
				</div>

				{/* Desktop nav */}
				<nav className="hidden md:flex items-center gap-8">
					<a href="/#team" className="font-medium font-space-grotesk uppercase tracking-widest text-gray-400 hover:text-[#FF5C00] transition-all duration-200">
						Team
					</a>

					{NAV_LINKS.map(({ label, to }) => (
						<NavLink
							key={label}
							to={to}
							className={({ isActive }) =>
								`font-medium font-space-grotesk uppercase tracking-widest hover:text-[#FF5C00] transition-all active:scale-95 duration-200 ${
									isActive ? "text-[#FF5C00] font-bold border-b-2 border-[#FF5C00] pb-1" : "text-gray-400"
								}`
							}
						>
							{label}
						</NavLink>
					))}

					{/* Avatar — opens dropdown when logged in, navigates to /login when not */}
					<div className="relative" ref={dropdownRef}>
						<button
							onClick={handleAvatarClick}
							className={`w-9 h-9 rounded-full flex items-center justify-center border transition-all ${
								user
									? "bg-[#FF5C00]/20 border-[#FF5C00]/60 text-[#FF5C00] font-bold font-space-grotesk text-sm"
									: "bg-white/5 border-white/20 text-gray-400 hover:border-[#FF5C00]/60 hover:text-[#FF5C00]"
							}`}
							aria-label="Account"
						>
							{user ? initials : <span className="material-symbols-outlined text-[18px]">person</span>}
						</button>

						{dropdownOpen && user && (
							<div className="absolute right-0 top-12 w-64 bg-[#131313] border border-white/10 rounded-xl shadow-2xl overflow-hidden">
								<div className="p-5">
									<p className="font-space-grotesk text-[10px] uppercase tracking-widest text-gray-500 mb-1">Signed in as</p>
									<p className="font-inter text-white text-sm truncate mb-5">{user.email}</p>
									<button
										onClick={() => {
											setDropdownOpen(false);
											navigate("/dashboard");
										}}
										className="w-full mb-2 py-2 border border-white/10 rounded-lg font-space-grotesk text-xs uppercase tracking-widest text-gray-300 hover:border-[#FF5C00]/40 hover:text-[#FF5C00] transition-colors bg-white/5"
									>
										Dashboard
									</button>
									<button
										onClick={handleLogout}
										className="w-full py-2 border border-white/10 rounded-lg font-space-grotesk text-xs uppercase tracking-widest text-gray-400 hover:border-[#FF5C00]/40 hover:text-[#FF5C00] transition-colors"
									>
										Sign Out
									</button>
								</div>
							</div>
						)}
					</div>
				</nav>

				{/* Mobile hamburger */}
				<button
					type="button"
					onClick={() => setMobileOpen(v => !v)}
					className="md:hidden text-[#FF5C00]"
					aria-label="Toggle navigation menu"
					aria-expanded={mobileOpen}
				>
					<span className="material-symbols-outlined">menu</span>
				</button>
			</div>

			{/* Mobile menu */}
			{mobileOpen && (
				<>
					<div className="md:hidden fixed inset-0 z-40 bg-black/60" onClick={() => setMobileOpen(false)} aria-hidden="true" />
					<div className="md:hidden fixed right-4 top-20 z-50 w-[min(90vw,320px)] rounded-2xl border border-white/10 bg-[#121212] shadow-2xl overflow-hidden">
						<nav className="p-3">
							{MOBILE_LINKS.map(item =>
								item.href ? (
									<a
										key={item.label}
										href={item.href}
										className="block px-3 py-2 rounded-lg text-gray-300 font-space-grotesk text-xs uppercase tracking-widest hover:bg-white/5 hover:text-[#FF5C00] transition-colors"
									>
										{item.label}
									</a>
								) : (
									<NavLink
										key={item.label}
										to={item.to}
										className={({ isActive }) =>
											`block px-3 py-2 rounded-lg font-space-grotesk text-xs uppercase tracking-widest transition-colors ${
												isActive ? "text-[#FF5C00] bg-[#FF5C00]/10" : "text-gray-300 hover:bg-white/5 hover:text-[#FF5C00]"
											}`
										}
									>
										{item.label}
									</NavLink>
								),
							)}
						</nav>
						<div className="border-t border-white/10 p-3">
							{user ? (
								<div className="space-y-3">
									<p className="text-xs font-inter text-gray-500 truncate px-1">{user.email}</p>
									<button
										type="button"
										onClick={() => {
											setMobileOpen(false);
											navigate("/dashboard");
										}}
										className="w-full py-2 border border-white/10 rounded-lg font-space-grotesk text-xs uppercase tracking-widest text-gray-300 hover:border-[#FF5C00]/40 hover:text-[#FF5C00] transition-colors bg-white/5"
									>
										Dashboard
									</button>
									<button
										type="button"
										onClick={handleLogout}
										className="w-full py-2 border border-white/10 rounded-lg font-space-grotesk text-xs uppercase tracking-widest text-gray-300 hover:border-[#FF5C00]/40 hover:text-[#FF5C00] transition-colors"
									>
										Sign Out
									</button>
								</div>
							) : (
								<Link
									to="/login"
									className="block w-full text-center py-2 bg-[#FF5C00] text-white font-space-grotesk text-xs uppercase tracking-widest font-bold rounded-lg hover:bg-[#FF5C00]/90 transition-colors"
								>
									Sign In / Sign Up
								</Link>
							)}
						</div>
					</div>
				</>
			)}
		</header>
	);
}
