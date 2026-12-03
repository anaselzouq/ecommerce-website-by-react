import React, { use } from "react";
import { Link, useParams } from "react-router-dom";
import { useState, useEffect, useContext } from "react";
import { CartContext } from "../../components/context/CartContext";
import { ThreeDot } from "react-loading-indicators";
import { FaRegHeart, FaStar, FaStarHalfAlt } from "react-icons/fa";
import { TiShoppingCart } from "react-icons/ti";
import SlideProduct from "../../components/slideProducts/SlideProduct";
import SectionSkeleton from "../../components/slideProducts/SectionSkeleton";
import ProductsSkeleton from "./ProductsSkeleton";
import toast, { Toaster } from "react-hot-toast";
import PageTransition from "../../components/PageTransition";
import "./productDetails.css";

function ProductsDetails() {
	const { id } = useParams();
	const [product, setProduct] = useState(null);
	const [catProduct, setCatProducts] = useState([]);
	const [changeImg, setChangeImg] = useState("");
	const [catLoading, setCatLoading] = useState(true);

	const { cartItem, addToCart, notify } = useContext(CartContext);

	function isInCart() {
		return cartItem.some((i) => i.id === product.id);
	}

	useEffect(() => {
		window.scrollTo(0, 0);
		setProduct(null);
		setChangeImg("");
		const fetchProduct = async () => {
			try {
				const res = await fetch(`https://dummyjson.com/products/${id}`);
				const data = await res.json();
				setProduct(data);
			} catch (error) {
				console.log(error);
			}
		};
		fetchProduct();
	}, [id]);

	useEffect(() => {
		if (!product) return;
		const fetchCatProducts = async () => {
			setCatLoading(true);
			try {
				const res = await fetch(`https://dummyjson.com/products/category/${product.category}`);
				const data = await res.json();
				setCatProducts(data.products);
			} catch (error) {
				console.log(error);
			} finally {
				setCatLoading(false);
			}
		};
		fetchCatProducts();
	}, [product]);

	if (!product) {
		return <ProductsSkeleton />;
	}

	const IfIsInCartNotify = () =>
		toast("The product is already in the cart!", { style: { zIndex: 1000 }, duration: 3000 });

	return (
		<PageTransition>
			<div className="item_details">
				<div className="container details-container">
					<div className="imgs-item">
						<div className="bg-img">
							<img src={changeImg == "" ? product.images[0] : changeImg} alt={product.title} />
						</div>
						<div className="sm-img">
							{product.images.map((img, i) => {
								return (
									<img
										onClick={() => {
											setChangeImg(img);
										}}
										key={i}
										src={img}
										alt={product.title}
									/>
								);
							})}
						</div>
					</div>
					<div className="details-item">
						<h1 className="name">{product.title}</h1>
						<div className="stars">
							<FaStar />
							<FaStar />
							<FaStar />
							<FaStar />
							<FaStarHalfAlt />
						</div>
						<p className="price">$ {product.price}</p>
						<h5>
							Availability: <span>{product.availabilityStatus}</span>
						</h5>
						<h5>
							Brand: <span>{product.brand}</span>
						</h5>
						<p className="desc">{product.description}</p>
						<h5 className="stock">
							<span>Hurry Up! Only {product.stock} products left in stock.</span>
						</h5>
						<div className="btn-and-icon">
							<div
								className={`btn ${isInCart() ? "in-cart" : ""}`}
								onClick={() => {
									if (isInCart()) {
										IfIsInCartNotify();
									} else {
										addToCart(product);
										notify(product);
									}
								}}>
								{isInCart() ? "Item in cart" : "Add to cart"} <TiShoppingCart />
							</div>
							<div className="icons">
								<span>
									<FaRegHeart className="icon" />
								</span>
							</div>
						</div>
					</div>
				</div>
				<div style={{ marginTop: "5rem" }}>
					{catLoading ? (
						<SectionSkeleton title={product.category.replace("-", " ")} />
					) : (
						<SlideProduct data={catProduct} category={product.category.replace("-", " ")} />
					)}
				</div>
			</div>
		</PageTransition>
	);
}

export default ProductsDetails;
