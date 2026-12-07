import { Link } from "react-router-dom";
import Seo from "../components/Seo";

const DATA_COLLECTION = [
	{
		title: "Account information",
		body: "If you create an account or sign in, we collect your email address and related authentication data from Supabase Auth. We use this to identify your account, provide access to subscribed features, and manage sign-in and account recovery.",
	},
	{
		title: "Subscription and billing information",
		body: "When you purchase or manage a subscription, we receive subscription metadata such as plan status, subscription identifiers, and billing status. Payment card details are processed by Stripe and are not stored on our servers.",
	},
	{
		title: "Extension settings and local data",
		body: "For My Smart Translator, the extension may store settings locally in your browser, such as selected source and target languages, model choices, API key status, UI preferences, and related configuration needed for the extension to work.",
	},
	{
		title: "Translation input and context data",
		body: "When you use translation features, the extension may process the text you select, visible page text, page context, and your chosen translation settings. If you use a local Ollama model, the data stays on your device. If you use a cloud provider, the translation request is sent to the provider you selected to generate a result.",
	},
	{
		title: "Support communications",
		body: "If you contact us for help, we may collect the information you choose to send in your message so we can respond and troubleshoot your request.",
	},
	{
		title: "Sponsored placement engagement events",
		body: "For free-tier users, we may show clearly labeled sponsor or partnership cards in the dashboard. We collect engagement events such as impressions, clicks, dismissals, and sponsorship inquiry actions, along with technical metadata (for example tab context, timestamp, and an anonymous device identifier) to measure campaign performance and prevent abuse.",
	},
];

const DATA_USAGE = [
	"Provide translation and related product functionality.",
	"Authenticate users and manage subscriptions.",
	"Process payments and billing records.",
	"Store user preferences and extension settings.",
	"Generate translations using the model you selected.",
	"Measure sponsor placement performance (impressions, clicks, and inquiry activity).",
	"Respond to support requests and security issues.",
	"Improve reliability and fix bugs.",
];

const DATA_SHARING = [
	{
		title: "Supabase",
		body: "We use Supabase for authentication, profile data, and subscription-related backend functions. Account and subscription metadata may be processed through Supabase to operate the service.",
	},
	{
		title: "Stripe",
		body: "We use Stripe to process payments and subscription billing. Stripe may receive billing and transaction details required to complete a purchase or manage a subscription.",
	},
	{
		title: "AI model providers selected by you",
		body: "If you choose a cloud model, the text and context required to produce a translation are sent directly to the provider you selected. Supported cloud providers are OpenAI, Anthropic, Google Gemini, OpenRouter, Moonshot AI, DeepSeek, and Z.ai. If you choose a local Ollama model, translation is performed locally on your device and is not sent to our servers.",
	},
	{
		title: "Sponsor inquiry email processing",
		body: "When a sponsorship inquiry is triggered from the extension, we may process and route that inquiry to admin@floating-monk.org through our backend email workflow. If automated delivery is unavailable, your email client may open using a mailto link.",
	},
	{
		title: "Legal and security disclosures",
		body: "We may disclose information if required by law, to enforce our terms, or to protect our users, systems, or rights.",
	},
];

const STORAGE = [
	"Browser storage: The extension may store settings and locally saved keys or preferences in your browser so the product can function.",
	"Supabase: Account, profile, and subscription-related records may be retained while your account is active or as needed for operations and legal compliance.",
	"Stripe: Billing records are retained according to Stripe and applicable legal requirements.",
	"Cloud AI providers: If you send text to a third-party model provider, any retention of that data is governed by the provider you selected.",
];

const RIGHTS = [
	"Access the personal information we hold about you.",
	"Request correction or deletion of your information.",
	"Request a copy of your account or subscription data where applicable.",
	"Withdraw consent or stop using the extension and website at any time.",
	"Contact us if you believe your data has been handled incorrectly.",
];

export default function PrivacyMySmartTranslator() {
	return (
		<>
			<Seo
				title="Privacy Policy | My Smart Translator"
				description="Read how My Smart Translator collects, uses, and protects account, translation, and subscription data."
				path="/privacy/my-smart-translator"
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
					<div className="flex items-center gap-4 mb-4">
						<span className="material-symbols-outlined text-4xl text-primary">translate</span>
						<span className="px-3 py-1 bg-surface-variant text-primary text-[10px] uppercase font-bold tracking-widest rounded font-space-grotesk">
							Browser Extension
						</span>
					</div>
					<h1 className="text-headline-lg font-space-grotesk text-on-surface mb-2">Privacy Policy for My Smart Translator</h1>
					<p className="text-on-surface-variant font-inter">Effective Date: November 2026 · Version 1.3</p>
					<div className="h-1 w-24 bg-primary-container mt-6" />
				</div>

				<div className="space-y-10 font-inter text-on-surface-variant">
					<section className="glass-card rounded-xl p-8">
						<h2 className="font-space-grotesk text-on-surface text-xl font-semibold mb-4">Scope</h2>
						<p className="text-body-md leading-relaxed">
							This Privacy Policy explains how Floating Monk collects, uses, stores, and shares information for My Smart Translator, including the browser
							extension and related support pages. We collect only the information necessary to operate the product, manage subscriptions, and provide the
							translation experience you choose.
						</p>
					</section>

					<section className="glass-card rounded-xl p-8">
						<h2 className="font-space-grotesk text-on-surface text-xl font-semibold mb-4">Information We Collect</h2>
						<div className="space-y-5">
							{DATA_COLLECTION.map(item => (
								<div key={item.title} className="space-y-2">
									<h3 className="font-space-grotesk text-on-surface text-base font-semibold">{item.title}</h3>
									<p className="text-body-md leading-relaxed">{item.body}</p>
								</div>
							))}
						</div>
					</section>

					<section className="glass-card rounded-xl p-8">
						<h2 className="font-space-grotesk text-on-surface text-xl font-semibold mb-4">How We Use Information</h2>
						<ul className="space-y-3 text-body-md">
							{DATA_USAGE.map(item => (
								<li key={item} className="flex gap-3">
									<span className="material-symbols-outlined text-primary mt-0.5 shrink-0">check_circle</span>
									<span>{item}</span>
								</li>
							))}
						</ul>
					</section>

					<section className="glass-card rounded-xl p-8">
						<h2 className="font-space-grotesk text-on-surface text-xl font-semibold mb-4">Disclosure of Information</h2>
						<div className="space-y-5">
							{DATA_SHARING.map(item => (
								<div key={item.title} className="space-y-2">
									<h3 className="font-space-grotesk text-on-surface text-base font-semibold">{item.title}</h3>
									<p className="text-body-md leading-relaxed">{item.body}</p>
								</div>
							))}
						</div>
						<p className="text-body-md leading-relaxed mt-6">
							We do not sell your personal information. Sponsored placements shown in the extension are first-party placements managed by Floating Monk, and
							performance tracking is limited to operational and campaign measurement purposes.
						</p>
					</section>

					<section className="glass-card rounded-xl p-8">
						<h2 className="font-space-grotesk text-on-surface text-xl font-semibold mb-4">Where Information Is Stored</h2>
						<ul className="space-y-3 text-body-md">
							{STORAGE.map(item => (
								<li key={item} className="flex gap-3">
									<span className="material-symbols-outlined text-primary mt-0.5 shrink-0">database</span>
									<span>{item}</span>
								</li>
							))}
						</ul>
						<p className="text-body-md leading-relaxed mt-6">
							If you use a local Ollama model, the translation content stays on your device. If you use a cloud model, the selected text and context are sent to
							the provider you selected to generate the translation.
						</p>
					</section>

					<section className="glass-card rounded-xl p-8">
						<h2 className="font-space-grotesk text-on-surface text-xl font-semibold mb-4">Retention and Deletion</h2>
						<p className="text-body-md leading-relaxed mb-4">
							We retain information only for as long as necessary to provide the service, maintain your subscription, comply with legal obligations, resolve
							disputes, or enforce our agreements.
						</p>
						<ul className="space-y-3 text-body-md">
							<li className="flex gap-3">
								<span className="material-symbols-outlined text-primary mt-0.5 shrink-0">delete</span>
								<span>You can request deletion of your account data by contacting us.</span>
							</li>
							<li className="flex gap-3">
								<span className="material-symbols-outlined text-primary mt-0.5 shrink-0">delete</span>
								<span>Local extension settings remain on your browser until you clear them or uninstall the extension.</span>
							</li>
						</ul>
					</section>

					<section className="glass-card rounded-xl p-8">
						<h2 className="font-space-grotesk text-on-surface text-xl font-semibold mb-4">Security</h2>
						<p className="text-body-md leading-relaxed">
							We use reasonable technical and organizational safeguards to protect information. This includes browser-side storage for local preferences,
							authenticated access for account data, and provider controls required to process subscription or translation requests. No method of transmission
							or storage is completely secure, and we cannot guarantee absolute security.
						</p>
					</section>

					<section className="glass-card rounded-xl p-8">
						<h2 className="font-space-grotesk text-on-surface text-xl font-semibold mb-4">Your Rights and Choices</h2>
						<ul className="space-y-3 text-body-md">
							{RIGHTS.map(item => (
								<li key={item} className="flex gap-3">
									<span className="material-symbols-outlined text-primary mt-0.5 shrink-0">verified_user</span>
									<span>{item}</span>
								</li>
							))}
						</ul>
					</section>

					<section className="glass-card rounded-xl p-8">
						<h2 className="font-space-grotesk text-on-surface text-xl font-semibold mb-4">Children's Privacy</h2>
						<p className="text-body-md leading-relaxed">
							My Smart Translator is not directed to children under 13, and we do not knowingly collect personal information from children under 13. If you
							believe a child has provided us with personal data, please contact us so we can delete it.
						</p>
					</section>

					<section className="glass-card rounded-xl p-8">
						<h2 className="font-space-grotesk text-on-surface text-xl font-semibold mb-4">International Transfers</h2>
						<p className="text-body-md leading-relaxed">
							Some of the service providers we use, such as Supabase, Stripe, or a cloud AI provider you choose, may process data in countries other than your
							own. By using the service, you understand that your information may be transferred to and processed in those locations.
						</p>
					</section>

					<section className="glass-card rounded-xl p-8">
						<h2 className="font-space-grotesk text-on-surface text-xl font-semibold mb-4">Changes to This Policy</h2>
						<p className="text-body-md leading-relaxed">
							We may update this Privacy Policy from time to time. When we do, we will update the version and last-modified date on this page and, when
							appropriate, notify users through the product or email.
						</p>
					</section>

					<section className="glass-card rounded-xl p-8">
						<h2 className="font-space-grotesk text-on-surface text-xl font-semibold mb-4">Contact</h2>
						<p className="text-body-md leading-relaxed">
							For privacy-related questions or deletion requests, contact us at{" "}
							<a href="mailto:admin@floating-monk.org" className="text-primary hover:underline">
								admin@floating-monk.org
							</a>
							. We aim to respond within 48 hours.
						</p>
					</section>

					<p className="text-xs text-on-surface-variant/50 font-space-grotesk uppercase tracking-widest text-center pt-4">
						Last updated: November 2026 · Version 1.3
					</p>
				</div>
			</main>
		</>
	);
}
