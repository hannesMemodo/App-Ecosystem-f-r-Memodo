import { createBrowserRouter } from "react-router";
import Layout from "./components/Layout";
import Login from "./pages/Login";
import Shop from "./pages/Shop";
import ProductDetail from "./pages/ProductDetail";
import Cart from "./pages/Cart";
import Orders from "./pages/Orders";
import InstallerRequests from "./pages/InstallerRequests";
import Support from "./pages/Support";
import MemodoWrapped from "./pages/MemodoWrapped";
import Wishlist from "./pages/Wishlist";
import Profile from "./pages/Profile";
import NotFound from "./pages/NotFound";

export const router = createBrowserRouter([
  {
    path: "/login",
    Component: Login,
  },
  {
    path: "/",
    Component: Layout,
    children: [
      { index: true, Component: Shop },
      { path: "shop", Component: Shop },
      { path: "product/:id", Component: ProductDetail },
      { path: "cart", Component: Cart },
      { path: "orders", Component: Orders },
      { path: "installer-requests", Component: InstallerRequests },
      { path: "support", Component: Support },
      { path: "wrapped", Component: MemodoWrapped },
      { path: "wishlist", Component: Wishlist },
      { path: "profile", Component: Profile },
      { path: "*", Component: NotFound },
    ],
  },
]);