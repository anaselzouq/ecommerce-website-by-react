import React from "react";
import "./slideproduct.css";
function SkeletonProduct({i}) {
	return (
			<div key={i} className="product skeleton-card">
				<div className="img-product">
					<div className="skeleton-box img-box" />
				</div>
				<div className="skeleton-box line name-line" />
				<div className="skeleton-box line stars-line" />
				<div className="skeleton-box line price-line" />
			</div>
	);
}

export default SkeletonProduct;
