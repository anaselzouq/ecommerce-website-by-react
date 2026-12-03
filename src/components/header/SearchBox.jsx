import React, { useEffect, useState } from "react";
import { FaSearch } from "react-icons/fa";
import { Link, useNavigate } from "react-router-dom";
import Product from "../slideProducts/Product";
import "./header.css"

function SearchBox() {
	const navigate = useNavigate();
	const [URLSearch, setURLSearch] = useState("");
	const [suggestion, setSuggestion] = useState([]);

	const handleSubmit = (e) => {
		e.preventDefault();
		if (URLSearch.trim()) {
			navigate(`/search?query=${encodeURIComponent(URLSearch.trim())}`);
		} 
		setURLSearch("");
		setSuggestion([]);
	};

	useEffect(() => {
		const fetchSuggestion = async () => {
			if (!URLSearch.trim()) {
				setSuggestion([]);
				return;
			}
			try {
				const res = await fetch(`https://dummyjson.com/products/search?q=${URLSearch}`);
				const data = await res.json();
				setSuggestion(data.products.slice(0, 5) || []);
			} catch (error) {
				console.log("Search Error :", error);
				setSuggestion([]);
			}
		};

		let debonuce = setTimeout(() => {
			fetchSuggestion();
		}, 300);
		return () => clearTimeout(debonuce);
	}, [URLSearch]);


	return (
		<div className="SearchBox">
			<form onSubmit={handleSubmit} className="search_box">
				<input
					type="text"
					name="search"
					id="search"
					placeholder="Search For Products"
					onChange={(e) => {
						setURLSearch(e.target.value);
					}}
					value={URLSearch}
					autoComplete="off"
				/>
				<button type="submit">
					<FaSearch />
				</button>
			</form>
			{suggestion.length > 0 && (
				<ul className="suggestion">
					{suggestion.map((pro) => {
						return (
							<Link
								onClick={() => {
									setURLSearch("");
									setSuggestion([]);
								}}
								key={pro.id}
								to={`/products/${pro.id}`}>
								<li>
									<img src={pro.images[0]} alt="" />
									<span>{pro.title}</span>
								</li>
							</Link>
						);
					})}
				</ul>
			)}
		</div>
	);
}

export default SearchBox;
