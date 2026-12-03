import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import Product from "../../components/slideProducts/Product";
import PageTransition from "../../components/PageTransition";
import SkeletonProduct from "../../components/slideProducts/SkeletonProduct";
import "./categroy.css";

function CategoryPage() {
	let { category } = useParams();
	let [categoryProducts, setCategoryProducts] = useState([]);
	let [isLoading, setIsLoading] = useState(true);
	const title = category.replaceAll("-", " ");

	useEffect(() => {
		fetch(`https://dummyjson.com/products/category/${category}`)
			.then((res) => res.json())
			.then((data) => {
				setCategoryProducts(data.products);
			})
			.catch((error) => console.log(error))
			.finally(() => setIsLoading(false));
	}, [category]);

	return (
		<PageTransition>
			<div className="category-products">
				<div className="container">
					<div className="content">
						<h2 className="title">{title}</h2>
						<p>Add bestselling products to weekly line up</p>
					</div>
					<div className="products">
						{isLoading
							? Array.from({ length: 5 }).map((_, i) => <SkeletonProduct i={i} />)
							: categoryProducts.map((pro, i) => {
									return <Product pro={pro} />;
								})}
					</div>
				</div>
			</div>
		</PageTransition>
	);
}

export default CategoryPage;
