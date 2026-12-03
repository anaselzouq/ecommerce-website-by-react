import React, { useContext } from "react";
import toast from "react-hot-toast";
import {
	FaCartArrowDown,
	FaCheck,
	FaRegHeart,
	FaRegStar,
	FaShare,
	FaStar,
	FaStarHalfAlt,
	FaHeart,
} from "react-icons/fa";
import { Link } from "react-router-dom";
import { SwiperSlide } from "swiper/react";
import { CartContext } from "../context/CartContext";
import { Navigation, Autoplay } from "swiper/modules";
import "./slideproduct.css";
import "swiper/css";
import "swiper/css/navigation";

function Stars({ rating = 0 }) {
	const full = Math.floor(rating);
	const half = rating - full >= 0.5;
	return (
		<div className="stars">
			{Array.from({ length: 5 }).map((_, i) => {
				if (i < full) return <FaStar key={i} />;
				if (i === full && half) return <FaStarHalfAlt key={i} />;
				return <FaRegStar key={i} />;
			})}
		</div>
	);
}

function product({ pro }) {
	const { cartItem, addToCart, notify, favorites, addToFavorites, notifyFav } =
		useContext(CartContext);

	function isInCart(pro) {
		return cartItem.some((i) => i.id === pro.id);
	}

	function isInFavorites(pro) {
		return favorites.some((i) => i.id === pro.id);
	}

	const IfIsInCartNotify = () =>
		toast("The product is already in the cart!", {
			style: { zIndex: 1000 },
			duration: 3000,
		});

	const IfIsInFavNotify = () =>
		toast("The product is already in the favorites!", {
			style: { zIndex: 1000 },
			duration: 3000
		});
	return (
		<div className={`product ${isInCart(pro) ? "in-cart" : ""}`}>
			<Link to={`/products/${pro.id}`}>
				<span className="span-in-cart">
					<FaCheck /> in Cart
				</span>
				<div className="img-product">
					<img
						src={pro.thumbnail}
						alt={pro.title}
						loading="lazy"
						width="160"
						height="160"
					/>
				</div>
				<p className="name-product">{pro.title}</p>
				<Stars rating={pro.rating} />
				<p className="price">
					<span>${Number.parseInt(pro.price)}</span>
				</p>
			</Link>
			<div className="icons">
				<span
					className="cartIcon"
					onClick={() => {
						isInCart(pro) ? "" : addToCart(pro);
						isInCart(pro) ? IfIsInCartNotify() : notify(pro);
					}}>
					<FaCartArrowDown />
				</span>
				<span
					onClick={() => {
						isInFavorites(pro) ? "" : addToFavorites(pro);
						isInFavorites(pro) ? IfIsInFavNotify() : notifyFav(pro);
					}}>
					{isInFavorites(pro) ? <FaHeart /> : <FaRegHeart />}
				</span>
				<span>
					<FaShare />
				</span>
			</div>
		</div>
	);
}

export default product;
