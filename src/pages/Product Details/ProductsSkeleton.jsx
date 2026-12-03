import React from "react";
import "./productDetails.css";
import SectionSkeleton from "../../components/slideProducts/SectionSkeleton";

function ProductsSkeleton() {
	return (
		<div className="item_details">
			<div className="container details-container">
				<div className="imgs-item">
					<div className="bg-img">
						<div className="skeleton-box img-box" />
					</div>
					<div className="sm-img">
						<div className="skeleton-box sm-img-box" />
						<div className="skeleton-box sm-img-box" />
						<div className="skeleton-box sm-img-box" />
					</div>
				</div>

				<div className="details-item">
					<div className="skeleton-box sk-name" />
					<div className="skeleton-box sk-stars" />
					<div className="skeleton-box sk-price" />
					<div className="skeleton-box sk-h5" />
					<div className="skeleton-box sk-h5" />
					<div className="skeleton-box sk-desc" />
					<div className="skeleton-box sk-stock" />
					<div className="btn-and-icon">
						<div className="skeleton-box sk-btn" />
						<div className="skeleton-box sk-icon" />
					</div>
				</div>
			</div>

			<div style={{ marginTop: "5rem" }}>
				<SectionSkeleton />
			</div>
		</div>
	);
}

export default ProductsSkeleton;
