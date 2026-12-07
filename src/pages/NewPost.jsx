import { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import { supabase } from "../lib/supabaseClient";
import { useAuth } from "../context/AuthContext";
import Seo from "../components/Seo";

export default function NewPost() {
	const { user } = useAuth();
	const navigate = useNavigate();

	const [title, setTitle] = useState("");
	const [body, setBody] = useState("");
	const [error, setError] = useState("");
	const [loading, setLoading] = useState(false);

	const [categories, setCategories] = useState([]);
	const [subcategories, setSubcategories] = useState([]);
	const [subscribedProductIds, setSubscribedProductIds] = useState([]);

	const [selectedCategory, setSelectedCategory] = useState("");
	const [selectedSubcategory, setSelectedSubcategory] = useState("");

	useEffect(() => {
		async function fetchData() {
			try {
				const [catsRes, subcatsRes, subsRes] = await Promise.all([
					supabase.from("categories").select("*").order("name"),
					supabase.from("subcategories").select("*").order("name"),
					supabase.from("subscriptions").select("product_id, products(id)"),
				]);

				if (catsRes.error) throw catsRes.error;
				if (subcatsRes.error) throw subcatsRes.error;
				if (subsRes.error) throw subsRes.error;

				setCategories(catsRes.data || []);
				setSubcategories(subcatsRes.data || []);

				const prodIds = subsRes.data?.map(s => s.products?.id).filter(Boolean) || [];
				setSubscribedProductIds(prodIds);
			} catch (err) {
				console.error("Failed to fetch categories:", err);
			}
		}
		if (user) {
			fetchData();
		}
	}, [user]);

	// Filter subcategories based on selected category and subscription rules
	const availableSubcategories = subcategories.filter(sc => {
		if (sc.category_id !== selectedCategory) return false;

		const cat = categories.find(c => c.id === selectedCategory);
		if (cat?.name === "Product Support") {
			return subscribedProductIds.includes(sc.reference_id);
		}
		return true;
	});

	// Auto-select first available subcategory or clear if none
	useEffect(() => {
		if (availableSubcategories.length > 0) {
			if (!availableSubcategories.find(sc => sc.id === selectedSubcategory)) {
				setSelectedSubcategory(availableSubcategories[0].id);
			}
		} else {
			setSelectedSubcategory("");
		}
	}, [selectedCategory, availableSubcategories, selectedSubcategory]);

	async function handleSubmit(e) {
		e.preventDefault();
		setError("");

		if (!selectedCategory || !selectedSubcategory) {
			setError("Please select a category and subcategory.");
			return;
		}

		setLoading(true);
		try {
			const { data: userRow } = await supabase.from("users").select("nickname").eq("id", user.id).single();
			const authorName = userRow?.nickname || user.email;

			const { error } = await supabase.from("posts").insert({
				author_id: user.id,
				author_name: authorName,
				title: title.trim(),
				body: body.trim(),
				category_id: selectedCategory,
				subcategory_id: selectedSubcategory,
			});
			if (error) throw error;
			navigate("/board");
		} catch (err) {
			setError(err.message ?? "Failed to post.");
		} finally {
			setLoading(false);
		}
	}

	return (
		<>
			<Seo title="New Post | Floating Monk Bulletin Board" description="Create a new community post on the Floating Monk bulletin board." path="/board/new" />
			<main className="max-w-2xl mx-auto px-6 py-20">
				<div className="mb-10">
					<Link
						to="/board"
						className="flex items-center gap-1 text-on-surface-variant hover:text-primary font-space-grotesk text-label-sm uppercase tracking-widest transition-colors mb-6"
					>
						<span className="material-symbols-outlined text-sm">arrow_back</span>
						Back to Board
					</Link>
					<span className="text-primary font-space-grotesk text-label-sm uppercase tracking-[0.4em] mb-3 block">New Post</span>
					<h2 className="text-headline-lg font-space-grotesk text-on-surface">Write a Post</h2>
				</div>

				{error && <div className="mb-6 px-4 py-3 bg-red-900/30 border border-red-500/30 rounded-lg text-red-400 font-inter text-sm">{error}</div>}

				<form onSubmit={handleSubmit} className="glass-card rounded-2xl p-8 space-y-6">
					<div className="grid grid-cols-1 md:grid-cols-2 gap-6">
						<div>
							<label className="block font-space-grotesk text-label-sm uppercase tracking-widest text-on-surface-variant mb-2">Category</label>
							<select
								required
								value={selectedCategory}
								onChange={e => setSelectedCategory(e.target.value)}
								className="w-full bg-surface-container-low border border-white/10 rounded-lg px-4 py-3 font-inter text-on-surface focus:outline-none focus:border-primary/60 transition-colors appearance-none"
							>
								<option value="" disabled>
									Select a category...
								</option>
								{categories.map(c => (
									<option key={c.id} value={c.id}>
										{c.name}
									</option>
								))}
							</select>
						</div>
						<div>
							<label className="block font-space-grotesk text-label-sm uppercase tracking-widest text-on-surface-variant mb-2">Subcategory</label>
							<select
								required
								disabled={!selectedCategory || availableSubcategories.length === 0}
								value={selectedSubcategory}
								onChange={e => setSelectedSubcategory(e.target.value)}
								className="w-full bg-surface-container-low border border-white/10 rounded-lg px-4 py-3 font-inter text-on-surface focus:outline-none focus:border-primary/60 transition-colors appearance-none disabled:opacity-50 disabled:cursor-not-allowed"
							>
								<option value="" disabled>
									Select a subcategory...
								</option>
								{availableSubcategories.map(sc => (
									<option key={sc.id} value={sc.id}>
										{sc.name}
									</option>
								))}
							</select>
						</div>
					</div>

					<div>
						<label className="block font-space-grotesk text-label-sm uppercase tracking-widest text-on-surface-variant mb-2">Title</label>
						<input
							type="text"
							required
							maxLength={200}
							value={title}
							onChange={e => setTitle(e.target.value)}
							className="w-full bg-surface-container-low border border-white/10 rounded-lg px-4 py-3 font-inter text-on-surface placeholder-on-surface-variant/40 focus:outline-none focus:border-primary/60 transition-colors"
							placeholder="Your question or topic…"
						/>
					</div>
					<div>
						<label className="block font-space-grotesk text-label-sm uppercase tracking-widest text-on-surface-variant mb-2">Body</label>
						<textarea
							required
							rows={8}
							value={body}
							onChange={e => setBody(e.target.value)}
							className="w-full bg-surface-container-low border border-white/10 rounded-lg px-4 py-3 font-inter text-on-surface placeholder-on-surface-variant/40 focus:outline-none focus:border-primary/60 transition-colors resize-y"
							placeholder="Describe your question or share your thoughts…"
						/>
					</div>
					<div className="flex gap-4 justify-end">
						<Link
							to="/board"
							className="px-6 py-3 font-space-grotesk text-label-sm uppercase tracking-widest border border-white/10 rounded-lg hover:border-white/30 transition-colors"
						>
							Cancel
						</Link>
						<button
							type="submit"
							disabled={loading || !selectedCategory || !selectedSubcategory}
							className="px-8 py-3 bg-primary-container text-on-primary-container font-space-grotesk text-label-sm uppercase tracking-widest font-bold rounded-lg monk-glow transition-all active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
						>
							{loading ? "Posting…" : "Post"}
						</button>
					</div>
				</form>
			</main>
		</>
	);
}
