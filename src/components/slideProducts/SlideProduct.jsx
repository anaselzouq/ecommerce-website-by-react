import { FaStar, FaStarHalfAlt, FaRegStar, FaCartArrowDown, FaRegHeart, FaShare, FaCheck } from "react-icons/fa";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";
import { Link } from "react-router-dom";
import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import Product from "./Product";
import "./slideproduct.css";
import "swiper/css";
import "swiper/css/navigation";

function SlideProduct({ data, category }) {
	return (
		<div className="slide-products">
			<div className="container">
				<div className="content">
					<h2 className="title">{category}</h2>
					<p>Add bestselling products to weekly line up</p>
				</div>
				<Swiper
					slidesPerView={5}
					spaceBetween={20}
					loop={data.length > 5}
					autoplay={{ delay: 2500, disableOnInteraction: false }}
					navigation={true}
					modules={[Autoplay, Navigation]}
					className="productSwiper">
					{data.map((pro) => (
						<SwiperSlide key={pro.id}>
							<Product pro={pro} />
						</SwiperSlide>
					))}
				</Swiper>
			</div>
		</div>
	);
}

export default SlideProduct;
