import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import {
  BrowserRouter,
  createBrowserRouter,
  Route,
  RouterProvider,
  Routes,
} from "react-router";
import HomePage from "./pages/HomePage";
import AboutPage from "./pages/AboutPage";
import ContactPage from "./pages/ContactPage";
import App from "./App";
import ProfilePage from "./pages/ProfilePage";
import PostPage from "./pages/PostPage";
import ProductDisplay from "./pages/ProductDisplay";
import CartProvider, { CartContext } from "./context/cartContext";
import CartPage from "./pages/CartPage";
import AuthProvider from "./context/AuthContext";
import { Provider } from "react-redux";
import store from "./store.js";

// types of routing
// 1. Data mode type roting - Latest
// 2. Declarative routing -Old

// Data mode type roting
// const router = createBrowserRouter([
//   {
//     path: "/",
//     Component: App,
//     children: [
//       {
//         path: "",
//         Component: HomePage,
//       },
//       {
//         path: "about",
//         Component: AboutPage,
//       },
//       {
//         path: "contact",
//         Component: ContactPage,
//       },
//       {
//         path: "profile/",
//         Component: ProfilePage,
//       },
//       {
//         path: "profile/:id",
//         Component: ProfilePage,
//       },
//     ],
//   },
// ]);

createRoot(document.getElementById("root")).render(
  // <StrictMode>
  //   {/* <App /> */}
  // </StrictMode>,

  // Data mode type routing
  // <RouterProvider router={router} />,

  // <AuthProvider>
  //   <CartProvider>

  <Provider store={store}>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<App />}>
          <Route path="" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/profile" element={<ProfilePage />} />
          <Route path="/profile/:id" element={<ProfilePage />} />
          <Route path="/posts" element={<PostPage />} />
          <Route path="/product" element={<ProductDisplay />} />
          <Route path="/cart" element={<CartPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  </Provider>,
  //   </CartProvider>
  // </AuthProvider>,
);
