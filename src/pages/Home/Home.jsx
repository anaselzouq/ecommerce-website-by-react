import "./home.css";
import { useQueries } from "@tanstack/react-query";
import HeroSlider from "../../components/HeroSlider";
import SlideProduct from "../../components/slideProducts/SlideProduct";
import SectionSkeleton from "../../components/slideProducts/SectionSkeleton";
import PageTransition from "../../components/PageTransition";

const categories = ["smartphones", "mobile-accessories", "laptops", "mens-watches", "sports-accessories", "tablets"];

const fetchCategory = async (cat) => {
	const res = await fetch(`https://dummyjson.com/products/category/${cat}`);
	if (!res.ok) throw new Error(`Failed to load ${cat}`);
	const json = await res.json();
	return json.products;
};

function Home() {
	const results = useQueries({
		queries: categories.map((cat) => ({
			queryKey: ["products", cat],
			queryFn: () => fetchCategory(cat),
			staleTime: 1000 * 60 * 5,
		})),
	});

	return (
		<PageTransition>
			<div>
				<HeroSlider />

				{categories.map((cat, i) => {
					const { data, isLoading, isError, refetch } = results[i];
					const title = cat.replaceAll("-", " ");

					if (isLoading) return <SectionSkeleton key={cat} title={title} />;

					if (isError)
						return (
							<div key={cat} className="slide-products container section-error">
								<p>حصل خطأ في تحميل {title}</p>
								<button onClick={() => refetch()}>حاول تاني</button>
							</div>
						);

					return <SlideProduct key={cat} data={data} category={title} />;
				})}
			</div>
		</PageTransition>
	);
}

export default Home;
