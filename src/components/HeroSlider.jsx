import React, { useRef, useState } from "react";

// import required modules
import { Pagination, Autoplay } from "swiper/modules";
// Import Swiper React components
import { Swiper, SwiperSlide } from "swiper/react";

// Import Swiper styles
import "swiper/css";
import "swiper/css/pagination";

// Link component for btn and change pages
import { Link } from "react-router-dom";

function HeroSlider() {
	return (
		<div className="hero">
			<div className="container">
				<Swiper
					loop={true}
					autoplay={{ delay: 2500, disableOnInteraction: false }}
					pagination={true}
					modules={[Autoplay, Pagination]}
					className="mySwiper">
					<SwiperSlide>
						<div className="content">
							<h4>Introducting the new</h4>
							<h3>
								Microsoft Xbox <br /> 360 Controller
							</h3>
							<p>Windows Xp/10/7/8 Ps3, Tv Box</p>
							<Link to={"/"} className="btn">
								Shop Now
							</Link>
						</div>
						<img src="../src/img/banner_Hero1.jpg" alt="slider Hero 1" />
					</SwiperSlide>
					<SwiperSlide>
						<div className="content">
							<h4>Introducting the new</h4>
							<h3>
								Microsoft Xbox <br /> 360 Controller
							</h3>
							<p>Windows Xp/10/7/8 Ps3, Tv Box</p>
							<Link to={"/"} className="btn">
								Shop Now
							</Link>
						</div>
						<img src="../src/img/banner_Hero2.jpg" alt="slider Hero 1" />
					</SwiperSlide>
					<SwiperSlide>
						<div className="content">
							<h4>Introducting the new</h4>
							<h3>
								Microsoft Xbox <br /> 360 Controller
							</h3>
							<p>Windows Xp/10/7/8 Ps3, Tv Box</p>
							<Link to={"/"} className="btn">
								Shop Now
							</Link>
						</div>
						<img src="../src/img/banner_Hero3.jpg" alt="slider Hero 1" />
					</SwiperSlide>
				</Swiper>
			</div>
		</div>
	);
}

export default HeroSlider;
