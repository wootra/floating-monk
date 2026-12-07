import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const SITE_URL = "https://floating-monk.org";
const DEFAULT_OG_IMAGE = `${SITE_URL}/logo-on-navy.png`;

function upsertMeta(selector, attributes, content) {
	let meta = document.querySelector(selector);
	if (!meta) {
		meta = document.createElement("meta");
		Object.entries(attributes).forEach(([key, value]) => meta.setAttribute(key, value));
		document.head.appendChild(meta);
	}
	meta.setAttribute("content", content);
}

export default function Seo({ title, description, path, image = DEFAULT_OG_IMAGE }) {
	const location = useLocation();

	useEffect(() => {
		const resolvedPath = path ?? location.pathname;
		const canonicalUrl = new URL(resolvedPath, SITE_URL).toString();

		document.title = title;

		upsertMeta('meta[name="description"]', { name: "description" }, description);
		upsertMeta('meta[name="robots"]', { name: "robots" }, "index, follow");

		upsertMeta('meta[property="og:type"]', { property: "og:type" }, "website");
		upsertMeta('meta[property="og:title"]', { property: "og:title" }, title);
		upsertMeta('meta[property="og:description"]', { property: "og:description" }, description);
		upsertMeta('meta[property="og:url"]', { property: "og:url" }, canonicalUrl);
		upsertMeta('meta[property="og:image"]', { property: "og:image" }, image);

		upsertMeta('meta[name="twitter:card"]', { name: "twitter:card" }, "summary_large_image");
		upsertMeta('meta[name="twitter:title"]', { name: "twitter:title" }, title);
		upsertMeta('meta[name="twitter:description"]', { name: "twitter:description" }, description);
		upsertMeta('meta[name="twitter:image"]', { name: "twitter:image" }, image);

		let canonical = document.querySelector('link[rel="canonical"]');
		if (!canonical) {
			canonical = document.createElement("link");
			canonical.setAttribute("rel", "canonical");
			document.head.appendChild(canonical);
		}
		canonical.setAttribute("href", canonicalUrl);
	}, [title, description, image, path, location.pathname]);

	return null;
}
