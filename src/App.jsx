import BtmHeader from "./components/header/BtmHeader";
import TopHeader from "./components/header/TopHeader";
import ProductsDetails from "./pages/Product Details/ProductsDetails";
import { Route, Routes } from "react-router-dom";
import Home from "./pages/Home/Home";
import "./index.css";
import Cart from "./pages/Cart/Cart";
import { Toaster } from "react-hot-toast";
import { AnimatePresence } from "framer-motion";
import CategoryPage from "./pages/categoryPage/CategoryPage";
import SearchResult from "./pages/SearchResult";
import Favorite from "./pages/Favorite/Favorite";

function App() {
	return (
		<>
			<header className={"header"}>
				<TopHeader />
				<BtmHeader />
			</header>
			<Toaster />
			<AnimatePresence mode="wait">
				<Routes>
					<Route path="/" element={<Home />} />
					<Route path="/cart" element={<Cart />} />
					<Route path="/favorites" element={<Favorite />} />
					<Route path={"/search"} element={<SearchResult />} />
					<Route path={"/products/:id"} element={<ProductsDetails />} />
					<Route path={"/category/:category"} element={<CategoryPage />} />
				</Routes>
			</AnimatePresence>
		</>
	);
}

export default App;
