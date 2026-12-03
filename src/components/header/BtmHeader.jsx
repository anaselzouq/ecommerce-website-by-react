import React from "react";
import { IoMdMenu } from "react-icons/io";
import { IoMdArrowDropdown } from "react-icons/io";
import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { PiSignInBold } from "react-icons/pi";
import { FaUserPlus } from "react-icons/fa6";

const NavLinks = [
	{ title: "Home", link: "/" },
	{ title: "About", link: "/about" },
	{ title: "Accessories", link: "/accessories" },
	{ title: "Blog", link: "/blog" },
	{ title: "Contact", link: "/contact" },
];

function BtmHeader() {
	const [categories, setCategories] = useState([]);

	const location = useLocation();

	const [isCategoryOpen, setIsCategoryOpen] = useState("");

	useEffect(() => {
		fetch("https://dummyjson.com/products/categories")
			.then((res) => res.json())
			.then((data) => setCategories(data));
	}, []);

	return (
		<div className="btm_header">
			<div className="container">
				<nav className="nav">

					<div className="category_nav">

						<div className="category_btn"
							onClick={() => {
								return isCategoryOpen === ""
									? setIsCategoryOpen("active")
									: setIsCategoryOpen("");
							}}
						>
							<IoMdMenu />
							<p>Browse Category</p>
							<IoMdArrowDropdown />
						</div>

						<div className="category_nav_list">
							<ul className={`category_nav_list_ul ${isCategoryOpen}`}>
								{categories.map((cat, index) => {
									return (
										<li
											key={index}
											onClick={() => {
												setIsCategoryOpen("");
											}}>
											<Link reloadDocument to={`category/${cat.slug}`}>{cat.name}</Link>
										</li>
									);
								})}
							</ul>
						</div>
					</div>

					<div className="nav_links">
						{NavLinks.map((item, i) => {
							return (
								<li key={i} className={location.pathname === item.link ? "active" : ""}>
									<Link to={item.link}>{item.title} </Link>
								</li>
							);
						})}
					</div>
					
				</nav>

				<div className="sign_regs_icons">
					<Link to={"/"}>
						<PiSignInBold />
					</Link>
					<Link to={"/"}>
						<FaUserPlus />
					</Link>
				</div>
			</div>
		</div>
	);
}

export default BtmHeader;
