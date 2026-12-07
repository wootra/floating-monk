import { Link } from "react-router-dom";
import Seo from "../components/Seo";

const CONTACT_EMAIL = "admin@floating-monk.org";

export default function Advertise() {
	const mailtoHref = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent("[My Smart Translator] Advertising Inquiry")}`;

	return (
		<>
			<Seo
				title="Advertise | My Smart Translator"
				description="Advertise with My Smart Translator through sponsor placements and partnership campaigns."
				path="/advertise"
			/>
			<main className="max-w-4xl mx-auto px-8 py-[80px]">
				<div className="mb-12">
					<Link
						to="/"
						className="inline-flex items-center gap-2 text-primary font-space-grotesk text-label-sm uppercase tracking-widest mb-8 hover:opacity-80 transition-opacity"
					>
						<span className="material-symbols-outlined text-sm">arrow_back</span>
						Back to Home
					</Link>
					<h1 className="text-headline-lg font-space-grotesk text-on-surface mb-2">Advertise with My Smart Translator</h1>
					<p className="text-on-surface-variant font-inter">Sponsor placements and affiliate partnerships for translation-focused users.</p>
					<div className="h-1 w-24 bg-primary-container mt-6" />
				</div>

				<div className="space-y-8 font-inter text-on-surface-variant">
					<section className="glass-card rounded-xl p-8">
						<h2 className="font-space-grotesk text-on-surface text-xl font-semibold mb-4">Why Advertise Here</h2>
						<ul className="space-y-3 text-body-md">
							<li className="flex gap-3">
								<span className="material-symbols-outlined text-primary mt-0.5 shrink-0">check_circle</span>
								<span>Audience actively translating multilingual content during daily workflows.</span>
							</li>
							<li className="flex gap-3">
								<span className="material-symbols-outlined text-primary mt-0.5 shrink-0">check_circle</span>
								<span>Native dashboard placement with clear sponsor labeling.</span>
							</li>
							<li className="flex gap-3">
								<span className="material-symbols-outlined text-primary mt-0.5 shrink-0">check_circle</span>
								<span>Performance metrics available: impressions, clicks, and inquiry events.</span>
							</li>
						</ul>
					</section>

					<section className="glass-card rounded-xl p-8">
						<h2 className="font-space-grotesk text-on-surface text-xl font-semibold mb-4">Placement Types</h2>
						<div className="space-y-4 text-body-md">
							<p>1. Sponsored slot in the extension dashboard</p>
							<p>2. Affiliate placement with performance reporting</p>
							<p>3. Product-led campaign bundles (dashboard + website mentions)</p>
						</div>
					</section>

					<section className="glass-card rounded-xl p-8">
						<h2 className="font-space-grotesk text-on-surface text-xl font-semibold mb-4">Contact</h2>
						<p className="text-body-md leading-relaxed mb-5">
							Send your campaign details (product, target users, budget range, and launch date) and we will reply with available plans.
						</p>
						<a
							href={mailtoHref}
							className="inline-flex items-center gap-2 rounded-lg border border-primary/40 bg-primary/10 px-4 py-2 text-primary font-space-grotesk text-sm uppercase tracking-wide hover:bg-primary/20 transition-colors"
						>
							<span className="material-symbols-outlined text-base">mail</span>
							{CONTACT_EMAIL}
						</a>
					</section>
				</div>
			</main>
		</>
	);
}
