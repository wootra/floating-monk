import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import { supabase } from "../lib/supabaseClient";
import { AlertModal } from "../components/AlertModal";
import Seo from "../components/Seo";

export default function Dashboard() {
	const { user } = useAuth();
	const [subscriptions, setSubscriptions] = useState([]);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState(null);
	const [cancelingId, setCancelingId] = useState(null);
	const [alertConfig, setAlertConfig] = useState({ isOpen: false, title: "", message: "", variant: "info" });

	useEffect(() => {
		async function fetchSubscriptions() {
			try {
				const {
					data: { session },
				} = await supabase.auth.getSession();
				if (!session) return;

				const res = await fetch(`${import.meta.env.VITE_SUPABASE_URL}/functions/v1/get-subscriptions`, {
					headers: {
						Authorization: `Bearer ${session.access_token}`,
					},
				});

				if (!res.ok) {
					throw new Error("Failed to fetch subscriptions");
				}

				const data = await res.json();
				setSubscriptions(data.subscriptions || []);
			} catch (err) {
				console.error("Error fetching subscriptions:", err);
				setError(err.message);
			} finally {
				setLoading(false);
			}
		}

		if (user) {
			fetchSubscriptions();
		}
	}, [user]);

	const CANCEL_REASONS = ["Too expensive", "Missing features", "Bugs or technical issues", "Switching to another product", "No longer need it", "Other"];

	const [cancelModal, setCancelModal] = useState({ isOpen: false, productId: null, subscriptionId: null });
	const [cancelReason, setCancelReason] = useState("");
	const [otherReason, setOtherReason] = useState("");

	function openCancelModal(productId, subscriptionId) {
		setCancelModal({ isOpen: true, productId, subscriptionId });
		setCancelReason("");
		setOtherReason("");
	}

	function closeCancelModal() {
		setCancelModal({ isOpen: false, productId: null, subscriptionId: null });
	}

	async function processCancel() {
		const { productId, subscriptionId } = cancelModal;
		if (!productId || !subscriptionId) return;

		setCancelingId(subscriptionId);
		closeCancelModal();

		try {
			const {
				data: { session },
			} = await supabase.auth.getSession();
			if (!session) return;

			const res = await fetch(`${import.meta.env.VITE_SUPABASE_URL}/functions/v1/cancel-subscription`, {
				method: "POST",
				headers: {
					Authorization: `Bearer ${session.access_token}`,
					"Content-Type": "application/json",
				},
				body: JSON.stringify({
					product_id: productId,
					subscription_id: subscriptionId,
					reason: cancelReason,
					other_reason: cancelReason === "Other" ? otherReason : "",
				}),
			});

			if (!res.ok) {
				throw new Error("Failed to cancel subscription");
			}

			// Update the local state
			setSubscriptions(prev => prev.map(sub => (sub.provider_subscription_id === subscriptionId ? { ...sub, status: "canceled" } : sub)));
			setAlertConfig({
				isOpen: true,
				title: "Success",
				message: "Subscription successfully set to cancel at the end of the billing period.",
				variant: "info",
			});
		} catch (err) {
			console.error("Error canceling subscription:", err);
			setAlertConfig({
				isOpen: true,
				title: "Error",
				message: "Failed to cancel subscription. Please try again.",
				variant: "error",
			});
		} finally {
			setCancelingId(null);
		}
	}

	return (
		<>
			<Seo title="Dashboard | Floating Monk" description="Manage your active subscriptions and billing status for Floating Monk products." path="/dashboard" />
			<div className="min-h-[80vh] flex flex-col items-center py-12 px-4">
				<div className="w-full max-w-4xl">
					<h1 className="text-3xl sm:text-4xl font-space-grotesk font-bold text-white mb-8">Dashboard</h1>

					<div className="bg-[#131313] border border-white/10 rounded-2xl p-6 shadow-xl">
						<h2 className="text-xl font-space-grotesk font-bold text-[#FF5C00] mb-6 border-b border-white/10 pb-4">Subscriptions</h2>

						{loading ? (
							<div className="flex justify-center py-12">
								<div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-[#FF5C00]"></div>
							</div>
						) : error ? (
							<div className="bg-red-500/10 border border-red-500/20 rounded-lg p-4 mb-4">
								<p className="text-red-400 font-inter text-sm">{error}</p>
							</div>
						) : subscriptions.length === 0 ? (
							<div className="text-center py-12">
								<p className="text-gray-400 font-inter">You don't have any active subscriptions yet.</p>
							</div>
						) : (
							<div className="space-y-8">
								{Object.entries(
									subscriptions.reduce((acc, sub) => {
										const productName = sub.products?.product_name || "Unknown Product";
										if (!acc[productName]) acc[productName] = [];
										acc[productName].push(sub);
										return acc;
									}, {}),
								).map(([productName, productSubs]) => (
									<div key={productName} className="space-y-4">
										<h3 className="text-white font-bold text-lg border-b border-white/5 pb-2">{productName}</h3>
										{productSubs.map(sub => (
											<div
												key={sub.id}
												className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-5 bg-white/5 rounded-xl border border-white/5 gap-6 hover:bg-white/10 transition-colors"
											>
												<div className="flex-1 w-full">
													<div className="grid grid-cols-2 sm:grid-cols-3 gap-y-4 gap-x-2 text-sm text-gray-400 font-inter">
														<div>
															<span className="block text-[10px] uppercase tracking-widest text-gray-500 mb-1">Plan Status</span>
															<span
																className={`capitalize font-medium ${sub.status === "active" || sub.status === "trialing" ? "text-green-400" : sub.status === "canceled" ? "text-yellow-500" : "text-gray-300"}`}
															>
																{sub.status}
															</span>
														</div>
														<div>
															<span className="block text-[10px] uppercase tracking-widest text-gray-500 mb-1">Purchase Type</span>
															<span className="capitalize text-gray-300">{sub.provider}</span>
														</div>
														<div>
															<span className="block text-[10px] uppercase tracking-widest text-gray-500 mb-1">
																{sub.status === "canceled" ? "Ends At" : "Renew / End Date"}
															</span>
															<span className="text-gray-300">
																{sub.trial_ends_at
																	? new Date(sub.trial_ends_at).toLocaleDateString(undefined, {
																			year: "numeric",
																			month: "short",
																			day: "numeric",
																		})
																	: "N/A"}
															</span>
														</div>
													</div>
												</div>

												<div className="w-full sm:w-auto flex justify-end">
													{sub.status !== "canceled" && (
														<button
															onClick={() => openCancelModal(sub.product_id, sub.provider_subscription_id)}
															disabled={cancelingId === sub.provider_subscription_id}
															className="w-full sm:w-auto px-6 py-2 border border-red-500/30 text-red-400 rounded-lg text-xs font-space-grotesk uppercase tracking-widest hover:bg-red-500/10 hover:border-red-500/60 transition-all disabled:opacity-50 disabled:cursor-not-allowed whitespace-nowrap"
														>
															{cancelingId === sub.provider_subscription_id ? "Canceling..." : "Cancel"}
														</button>
													)}
												</div>
											</div>
										))}
									</div>
								))}
							</div>
						)}
					</div>
				</div>

				{/* Cancel Modal */}
				{cancelModal.isOpen && (
					<div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
						<div className="bg-[#1a1a1a] border border-white/10 rounded-2xl p-6 w-full max-w-md shadow-2xl">
							<h3 className="text-xl font-space-grotesk font-bold text-white mb-2">Cancel Subscription</h3>
							<p className="text-gray-400 font-inter text-sm mb-6">We're sorry to see you go. Please let us know why you're canceling.</p>

							<div className="space-y-3 mb-6">
								{CANCEL_REASONS.map(reason => (
									<label key={reason} className="flex items-center gap-3 cursor-pointer group">
										<div className="relative flex items-center justify-center w-5 h-5">
											<input
												type="radio"
												name="cancelReason"
												value={reason}
												checked={cancelReason === reason}
												onChange={e => setCancelReason(e.target.value)}
												className="appearance-none w-5 h-5 border border-white/20 rounded-full checked:border-[#FF5C00] transition-colors peer cursor-pointer"
											/>
											<div className="absolute w-2.5 h-2.5 bg-[#FF5C00] rounded-full opacity-0 peer-checked:opacity-100 transition-opacity pointer-events-none"></div>
										</div>
										<span className="text-gray-300 font-inter text-sm group-hover:text-white transition-colors">{reason}</span>
									</label>
								))}
							</div>

							{cancelReason === "Other" && (
								<div className="mb-6">
									<textarea
										value={otherReason}
										onChange={e => setOtherReason(e.target.value)}
										placeholder="Please share more details..."
										className="w-full bg-white/5 border border-white/10 rounded-lg p-3 text-sm text-white font-inter placeholder-gray-500 focus:outline-none focus:border-[#FF5C00]/50 transition-colors resize-none h-24"
									></textarea>
								</div>
							)}

							<div className="flex flex-col-reverse sm:flex-row gap-3 justify-end mt-8">
								<button
									onClick={closeCancelModal}
									className="px-5 py-2 rounded-lg text-sm font-space-grotesk tracking-widest uppercase text-gray-400 hover:text-white hover:bg-white/5 transition-colors"
								>
									Keep Subscription
								</button>
								<button
									onClick={processCancel}
									disabled={!cancelReason || (cancelReason === "Other" && !otherReason.trim())}
									className="px-5 py-2 rounded-lg text-sm font-space-grotesk tracking-widest uppercase bg-red-500/10 text-red-400 border border-red-500/30 hover:bg-red-500/20 hover:border-red-500/50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
								>
									Confirm Cancel
								</button>
							</div>
						</div>
					</div>
				)}

				<AlertModal
					isOpen={alertConfig.isOpen}
					title={alertConfig.title}
					message={alertConfig.message}
					variant={alertConfig.variant}
					onClose={() => setAlertConfig({ ...alertConfig, isOpen: false })}
				/>
			</div>
		</>
	);
}
