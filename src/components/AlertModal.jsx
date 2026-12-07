import { useEffect, useRef } from "react";
import { X, Info } from "lucide-react";

export function AlertModal({ isOpen, onClose = () => {}, title, message, buttonText = "OK", variant = "info" }) {
	const popoverRef = useRef(null);

	const handleDismiss = () => {
		const popover = popoverRef.current;
		if (popover?.matches(":popover-open")) {
			try {
				popover.hidePopover();
			} catch (e) {
				// Ignore hide errors and still notify parent.
			}
		}
		onClose();
	};

	useEffect(() => {
		const popover = popoverRef.current;
		if (!popover) return;

		if (isOpen) {
			try {
				popover.showPopover();
			} catch (e) {
				console.warn("Popover error:", e);
			}
		} else {
			try {
				popover.hidePopover();
			} catch (e) {
				// Ignore errors if already hidden
			}
		}
	}, [isOpen]);

	// Keep parent state in sync when popover is closed by browser/light-dismiss.
	useEffect(() => {
		const popover = popoverRef.current;
		if (!popover) return;

		const handleToggle = event => {
			if (event.newState === "closed" && isOpen) {
				onClose();
			}
		};

		popover.addEventListener("beforetoggle", handleToggle);
		return () => popover.removeEventListener("beforetoggle", handleToggle);
	}, [isOpen, onClose]);

	// Fallback close support for Escape.
	useEffect(() => {
		const onKeyDown = event => {
			if (event.key === "Escape") {
				handleDismiss();
			}
		};

		if (isOpen) {
			window.addEventListener("keydown", onKeyDown);
		}
		return () => window.removeEventListener("keydown", onKeyDown);
	}, [isOpen]);

	const buttonClasses = {
		error: "bg-red-500 hover:bg-red-600 text-white shadow-red-500/20",
		warning: "bg-amber-500 hover:bg-amber-600 text-white shadow-amber-500/20",
		info: "bg-[#FF5C00] hover:bg-[#FF7A33] text-white shadow-[#FF5C00]/20",
	};

	const iconClasses = {
		error: "text-red-400 bg-red-400/10",
		warning: "text-amber-400 bg-amber-400/10",
		info: "text-[#FF5C00] bg-[#FF5C00]/10",
	};

	if (!isOpen) return null;

	return (
		<div
			ref={popoverRef}
			popover="manual"
			className="fixed inset-0 m-auto flex items-center justify-center p-4 bg-transparent border-none backdrop:bg-black/60 backdrop:backdrop-blur-sm overflow-visible"
			style={{ width: "100vw", height: "100vh", maxWidth: "none", maxHeight: "none" }}
			onClick={handleDismiss}
		>
			<div
				className="relative w-full max-w-sm bg-[#1a1a1a] border border-white/10 rounded-2xl p-6 shadow-2xl animate-in zoom-in-95 duration-200"
				onClick={event => event.stopPropagation()}
			>
				<div className="flex items-start gap-4 mb-6">
					<div className={`shrink-0 w-12 h-12 rounded-xl flex items-center justify-center ${iconClasses[variant]}`}>
						<Info size={24} />
					</div>
					<div className="flex-1">
						<h3 className="text-lg font-space-grotesk font-bold text-white mb-1">{title}</h3>
						<p className="text-sm text-gray-400 font-inter">{message}</p>
					</div>
					<button onClick={handleDismiss} className="text-gray-500 hover:text-white transition-colors">
						<X size={20} />
					</button>
				</div>

				<button
					onClick={handleDismiss}
					className={`w-full px-4 py-3 rounded-xl font-space-grotesk font-bold uppercase tracking-widest transition-all text-sm shadow-lg ${buttonClasses[variant]}`}
				>
					{buttonText}
				</button>
			</div>
		</div>
	);
}
