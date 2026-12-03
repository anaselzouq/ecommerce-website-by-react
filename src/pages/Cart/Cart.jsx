import React from "react";
import { useContext } from "react";
import { CartContext } from "../../components/context/CartContext";
import { FaTrashAlt } from "react-icons/fa";
import PageTransition from "../../components/PageTransition";
import "./cart.css";

function Cart() {
	const { cartItem, SetCartItem, increaseQuantitiy, decreaseQuantitiy } =
		useContext(CartContext);

	const total = cartItem.reduce(
		(acc, item) => acc + item.price * item.quantity,
		0,
	);

	function dellItem(id) {
		SetCartItem((prevItem) => prevItem.filter((item) => item.id !== id));
	}

	return (
		<PageTransition>
			<div className="checkout">
				<div className="order-summary">
					<h1>Order Summary</h1>
					<div className="items">
						{cartItem.length === 0 ? (
							<p>Your Cart is Empty</p>
						) : (
							cartItem.map((item, i) => (
								<div className="item-cart">
									<div className="info-item">
										<img src={item.images[0]} alt="" />
										<div className="content">
											<h4>{item.title}</h4>
											<p className="price-item">${item.price}</p>
											<div className="quantity-control">
												<button
													onClick={() => {
														decreaseQuantitiy(item.id);
													}}>
													-
												</button>
												<span className="quantity">{item.quantity}</span>
												<button
													onClick={() => {
														increaseQuantitiy(item.id);
													}}>
													+
												</button>
											</div>
										</div>
									</div>
									<button
										className="delete-item"
										onClick={() => {
											dellItem(item.id);
										}}>
										<FaTrashAlt />
									</button>
								</div>
							))
						)}
					</div>
					<div className="bottom-summary">
						<div className="shop-table">
							<p>Total:</p>
							<h3 className="total-checkout">${total.toFixed(1)}</h3>
						</div>
						<div className="botton-div">
							<button type="submit">Place Order</button>
						</div>
					</div>
				</div>
			</div>
		</PageTransition>
	);
}

export default Cart;
