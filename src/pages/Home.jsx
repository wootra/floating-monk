import HeroSection from "../components/home/HeroSection";
import TeamSection from "../components/home/TeamSection";
import PortfolioSection from "../components/home/PortfolioSection";
import SupportSection from "../components/home/SupportSection";
import Seo from "../components/Seo";

export default function Home() {
	return (
		<>
			<Seo
				title="Floating Monk | AI Products and Engineering Portfolio"
				description="Floating Monk builds practical AI products including My Smart Translator, Plumber-search, and Dream Reader."
				path="/"
			/>
			<main className="relative">
				<HeroSection />
				<TeamSection />
				<PortfolioSection />
				<SupportSection />
			</main>
		</>
	);
}
