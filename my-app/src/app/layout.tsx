import { Outlet } from "react-router";
import { Footer } from "../components/layout/footer/footer";
import { Header } from "../components/layout/header/header";

export default function Layout() {
  return (
    <div>
      <Header />

      <Outlet />

      <Footer />
    </div>
  );
}
