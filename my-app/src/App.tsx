import { Route, Routes } from "react-router";
import Layout from "./app/layout";
import { Home } from "./pages/Home";
import { Cart } from "./pages/Cart";
import { Profile } from "./pages/Profile";

function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="cart" element={<Cart />} />
          <Route path="Profile" element={<Profile />}/>
        </Route>
      </Routes>
    </>
  );
}

export default App;
