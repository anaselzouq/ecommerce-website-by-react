import React, { useContext } from "react";
import { Link } from "react-router-dom";
import Logo from "../../img/logo.png";
import { FaSearch } from "react-icons/fa";
import { FaRegHeart } from "react-icons/fa";
import { TiShoppingCart } from "react-icons/ti";
import { CartContext } from "../context/CartContext";
import SearchBox from "./SearchBox";
import "./header.css";

function TopHeader() {
	const { cartItem, addToCart, favorites, addToFavorites } =
		useContext(CartContext);

	return (
		<div className="top_header">
			<div className="container">
				<Link className="logo" to={"/"}>
					<img src={Logo} alt="Logo" />
				</Link>
				<SearchBox />
				<div className="header_icons">
					<div className="icon">
						<Link to={"favorites"}>
							<FaRegHeart />
							<span className="count">{favorites.length}</span>
						</Link>
					</div>
					<div className="icon">
						<Link to={"cart"}>
							<TiShoppingCart />
							<span className="count">{cartItem.length}</span>
						</Link>
					</div>
				</div>
			</div>
		</div>
	);
}

export default TopHeader;
