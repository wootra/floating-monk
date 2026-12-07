import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { supabase } from "../lib/supabaseClient";
import { useAuth } from "../context/AuthContext";
import Seo from "../components/Seo";

export default function PostDetail() {
	const { id } = useParams();
	const { user, isAdmin } = useAuth();

	const [post, setPost] = useState(null);
	const [replies, setReplies] = useState([]);
	const [adminIds, setAdminIds] = useState(new Set());
	const [subscribedAuthors, setSubscribedAuthors] = useState(new Set());
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState("");

	const [replyBody, setReplyBody] = useState("");
	const [replyLoading, setReplyLoading] = useState(false);
	const [replyError, setReplyError] = useState("");

	useEffect(() => {
		let cancelled = false;
		async function fetchData() {
			setLoading(true);
			setError("");

			const [{ data: postData, error: postErr }, { data: repliesData, error: repliesErr }, { data: admins }] = await Promise.all([
				supabase.from("posts").select("*").eq("id", id).single(),
				supabase.from("replies").select("*").eq("post_id", id).order("created_at", { ascending: true }),
				supabase.from("profiles").select("id").eq("is_admin", true),
			]);

			if (!cancelled) {
				if (postErr || repliesErr) {
					setError((postErr ?? repliesErr).message);
				} else {
					setPost(postData);
					setReplies(repliesData ?? []);
					setAdminIds(new Set((admins ?? []).map(a => a.id)));

					// Fetch subscribed status for the post author and all reply authors
					const allAuthorIds = [postData?.author_id, ...(repliesData ?? []).map(r => r.author_id)].filter(Boolean);

					const uniqueAuthorIds = [...new Set(allAuthorIds)];
					if (uniqueAuthorIds.length > 0) {
						const { data: subData } = await supabase.rpc("get_subscribed_users", { user_ids: uniqueAuthorIds });
						if (subData) {
							setSubscribedAuthors(new Set(subData.map(s => s.user_id)));
						}
					}
				}
				setLoading(false);
			}
		}
		fetchData();
		return () => {
			cancelled = true;
		};
	}, [id]);

	async function handleReply(e) {
		e.preventDefault();
		setReplyError("");
		setReplyLoading(true);
		try {
			const { data: userRow } = await supabase.from("users").select("nickname").eq("id", user.id).single();
			const authorName = userRow?.nickname || user.email;
			const { data, error } = await supabase
				.from("replies")
				.insert({
					post_id: Number(id),
					author_id: user.id,
					author_name: authorName,
					body: replyBody.trim(),
				})
				.select()
				.single();
			if (error) throw error;
			setReplies(prev => [...prev, data]);
			setReplyBody("");
		} catch (err) {
			setReplyError(err.message ?? "Failed to post reply.");
		} finally {
			setReplyLoading(false);
		}
	}

	function formatDate(iso) {
		return new Date(iso).toLocaleDateString("en-US", {
			year: "numeric",
			month: "short",
			day: "numeric",
		});
	}

	const seoTitle = post?.title ? `${post.title} | Floating Monk Bulletin Board` : "Post Detail | Floating Monk Bulletin Board";
	const seoDescription = post?.body ? post.body.slice(0, 160) : "Read community questions and answers on the Floating Monk bulletin board.";

	return (
		<>
			<Seo title={seoTitle} description={seoDescription} path={`/board/${id}`} />
			<main className="max-w-3xl mx-auto px-6 py-20">
				<Link
					to="/board"
					className="flex items-center gap-1 text-on-surface-variant hover:text-primary font-space-grotesk text-label-sm uppercase tracking-widest transition-colors mb-10"
				>
					<span className="material-symbols-outlined text-sm">arrow_back</span>
					Back to Board
				</Link>

				{loading ? (
					<div className="space-y-4 animate-pulse">
						<div className="h-8 bg-white/10 rounded w-3/4" />
						<div className="h-4 bg-white/5 rounded w-1/3" />
						<div className="h-32 bg-white/5 rounded mt-8" />
					</div>
				) : error ? (
					<div className="px-4 py-3 bg-red-900/30 border border-red-500/30 rounded-lg text-red-400 font-inter text-sm">{error}</div>
				) : post ? (
					<>
						{/* Post */}
						<article className="glass-card rounded-2xl p-8 mb-10">
							<h2 className="font-space-grotesk text-headline-md text-on-surface mb-6">{post.title}</h2>
							<p className="font-inter text-on-surface-variant leading-relaxed mb-8 whitespace-pre-wrap">{post.body}</p>
							<div className="flex items-center gap-4 text-on-surface-variant font-inter text-xs uppercase tracking-widest border-t border-white/5 pt-5">
								<span className="flex items-center gap-1">
									<span className="material-symbols-outlined text-sm">person</span>
									{post.author_name}
									{subscribedAuthors.has(post.author_id) && (
										<span className="ml-1 px-1.5 py-0.5 bg-primary/20 text-primary border border-primary/30 rounded text-[10px] font-bold tracking-widest">
											SUBSCRIBED
										</span>
									)}
								</span>
								<span className="flex items-center gap-1">
									<span className="material-symbols-outlined text-sm">calendar_today</span>
									{formatDate(post.created_at)}
								</span>
							</div>
						</article>

						{/* Replies */}
						<section>
							<h3 className="font-space-grotesk text-label-sm uppercase tracking-[0.4em] text-primary mb-6">
								{replies.length === 0 ? "No replies yet" : `${replies.length} ${replies.length === 1 ? "Reply" : "Replies"}`}
							</h3>

							{replies.length > 0 && (
								<div className="space-y-4 mb-10">
									{replies.map(reply => (
										<div key={reply.id} className="flex gap-4 glass-card rounded-xl p-6 border-l-2 border-primary/40">
											<div className="w-8 h-8 rounded-full bg-primary/20 border border-primary/40 flex items-center justify-center shrink-0 mt-0.5">
												<span className="font-space-grotesk text-primary text-xs font-bold">{reply.author_name[0]?.toUpperCase()}</span>
											</div>
											<div className="flex-1 min-w-0">
												<div className="flex items-center gap-3 mb-2">
													{adminIds.has(reply.author_id) && <span className="font-space-grotesk text-xs uppercase tracking-widest text-primary">Admin</span>}
													<span className="text-on-surface-variant font-inter text-xs flex items-center gap-2">
														<span>{reply.author_name}</span>
														{subscribedAuthors.has(reply.author_id) && (
															<span className="px-1.5 py-0.5 bg-primary/20 text-primary border border-primary/30 rounded text-[10px] font-bold tracking-widest">
																SUBSCRIBED
															</span>
														)}
														<span>· {formatDate(reply.created_at)}</span>
													</span>
												</div>
												<p className="font-inter text-on-surface text-sm leading-relaxed whitespace-pre-wrap">{reply.body}</p>
											</div>
										</div>
									))}
								</div>
							)}

							{/* Admin reply form */}
							{isAdmin && (
								<form onSubmit={handleReply} className="glass-card rounded-xl p-6 space-y-4">
									<p className="font-space-grotesk text-label-sm uppercase tracking-widest text-on-surface-variant">Post a Reply</p>
									{replyError && <p className="text-red-400 font-inter text-xs">{replyError}</p>}
									<textarea
										required
										rows={4}
										value={replyBody}
										onChange={e => setReplyBody(e.target.value)}
										placeholder="Write your reply…"
										className="w-full bg-surface-container-low border border-white/10 rounded-lg px-4 py-3 font-inter text-on-surface text-sm placeholder-on-surface-variant/40 focus:outline-none focus:border-primary/60 transition-colors resize-y"
									/>
									<div className="flex justify-end">
										<button
											type="submit"
											disabled={replyLoading}
											className="px-6 py-2 bg-primary-container text-on-primary-container font-space-grotesk text-xs uppercase tracking-widest font-bold rounded-lg monk-glow transition-all active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
										>
											{replyLoading ? "Posting…" : "Post Reply"}
										</button>
									</div>
								</form>
							)}
						</section>
					</>
				) : null}
			</main>
		</>
	);
}
