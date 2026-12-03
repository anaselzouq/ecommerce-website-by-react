import React, { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import PageTransition from "../components/PageTransition";
import SkeletonProduct from "../components/slideProducts/SkeletonProduct";
import Product from "../components/slideProducts/Product";
import "./search.css";

function SearchResult() {
	let query = new URLSearchParams(useLocation().search).get("query");
	const [results, setResults] = useState([]);
	const [loading, setLoading] = useState(true);

	useEffect(() => {
		const fetchResults = async () => {
			try {
				const res = await fetch(`https://dummyjson.com/products/search?q=${query}`);
				const data = await res.json();
				setResults(data.products || []);
			} catch (error) {
				console.log("Search Error :", error);
			} finally {
				setLoading(false);
			}
		};
		if (query) fetchResults();
	}, [query]);

   

	return (
		<PageTransition>
			<div className="category-products">
				<div className="container">
					<div className="content">
						<h2 className="title">Results For : {query}</h2>
					</div>
					<div className="products">
						{loading
							? Array.from({ length: 15 }).map((_, i) => <SkeletonProduct i={i} />)
							: results.length > 0 ? results.map((pro, i) => {
									return <Product pro={pro} />;
								}): <div className="container not-found"><p>No Resluts Found.</p></div>}
					</div>
				</div>
			</div>
		</PageTransition>
	);
}

export default SearchResult;
