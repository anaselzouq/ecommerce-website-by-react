import React, { createContext, useEffect, useState } from "react";
import toast, { Toaster } from "react-hot-toast";
import { Link } from "react-router-dom";

export const CartContext = createContext();

export default function CartProvider({ children }) {
	// Cart
	const [cartItem, SetCartItem] = useState(() => {
		const savedCart = localStorage.getItem("cartitems");
		return savedCart ? JSON.parse(savedCart) : [];
	});

	// Favorites

	const [favorites, SetFavorites] = useState(() => {
		const savedFav = localStorage.getItem("favorites");
		return savedFav ? JSON.parse(savedFav) : [];
	});

	useEffect(() => {
		localStorage.setItem("cartitems", JSON.stringify(cartItem));
	}, [cartItem]);

	const addToCart = (item) => {
		SetCartItem((prevItem) => [...prevItem, { ...item, quantity: 1 }]);
	};

	// increase quantity

	let increaseQuantitiy = (id) => {
		SetCartItem((prevItem) =>
			prevItem.map((i) => {
				return i.id === id ? { ...i, quantity: i.quantity + 1 } : i;
			}),
		);
	};

	// decrease quantity

	let decreaseQuantitiy = (id) => {
		SetCartItem((prevItem) =>
			prevItem.map((i) => {
				return i.id === id && i.quantity > 1
					? { ...i, quantity: i.quantity - 1 }
					: i;
			}),
		);
	};

	// Toast

	const notify = (item) =>
		toast.success(
			<div className="toast-wrapper">
				<img src={item.images[0]} className="toast-img" alt="" />
				<div className="toast-content">
					<strong>{item.title}</strong>
					added to Cart
					<div>
						<Link to={"cart"}>
							<button className="btn">View Cart</button>
						</Link>
					</div>
				</div>
			</div>,
			{ style: { zIndex: 1000 }, duration: 3000, position: "bottom-right" },
		);

	const notifyFav = (item) =>
		toast.success(
			<div className="toast-wrapper">
				<img src={item.images[0]} className="toast-img" alt="" />
				<div className="toast-content">
					<strong>{item.title}</strong>
					added to Favorites
					<div>
						<Link to={"favorites"}>
							<button className="btn">View Favorites</button>
						</Link>
					</div>
				</div>
			</div>,
			{ style: { zIndex: 1000 }, duration: 3000, position: "bottom-right" },
		);

	// Favorites
	const addToFavorites = (item) => {
		SetFavorites((prev) => {
			if (prev.some((i) => i.id === item.id)) return prev;
			return [...prev, item];
		});
	};

	useEffect(() => {
		localStorage.setItem("favorites", JSON.stringify(favorites));
	}, [favorites]);

	return (
		<CartContext.Provider
			value={{
				cartItem,
				SetCartItem,
				addToCart,
				increaseQuantitiy,
				decreaseQuantitiy,
				notify,
				favorites,
				addToFavorites,
				notifyFav,
			}}>
			{children}
		</CartContext.Provider>
	);
}
