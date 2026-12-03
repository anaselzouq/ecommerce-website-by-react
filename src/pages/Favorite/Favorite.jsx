import React, { useContext, useEffect, useState } from "react";
import { CartContext } from "../../components/context/CartContext";
import Product from "../../components/slideProducts/Product";
import SkeletonProduct from "../../components/slideProducts/SkeletonProduct";
import PageTransition from "../../components/PageTransition";
import "./favorite.css";

function Favorite() {
	const { favorites } = useContext(CartContext);
	let [isLoading, setIsLoading] = useState(true);

	useEffect(() => {
		if (favorites !== []) {
			setIsLoading(false);
		}
	}, []);
	return (
		<PageTransition>
			<div className="favorites-page">
				<div className="container">
					<div className="content">
						<h2 className="title">Favorite Page</h2>
						<p>Add bestselling products to weekly line up</p>
					</div>
					<div className="products">
						{isLoading
							? Array.from({ length: 5 }).map((_, i) => (
									<SkeletonProduct i={i} />
								))
							: favorites.map((pro, i) => {
									return <Product pro={pro} />;
								})}
					</div>
				</div>
			</div>
		</PageTransition>
	);
}

export default Favorite;
