import "./slideproduct.css";
import SkeletonProduct from "./SkeletonProduct";

function SectionSkeleton({ title }) {
	return (
		<div className="slide-products">
			<div className="container">
				<div className="content">
					<h2 className="title">{title}</h2>
					<p>Add bestselling products to weekly line up</p>
				</div>
				<div className="skeleton-row">
					{Array.from({ length: 5 }).map((_, i) => (
						<SkeletonProduct i={i}/>
					))}
				</div>
			</div>
		</div>
	);
}

export default SectionSkeleton;
