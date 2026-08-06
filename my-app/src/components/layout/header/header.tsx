import { Menu, ShoppingCart } from "lucide-react";

export const Header = () => {
  return (
    <div className="">
      <header className="flex justify-between ">
        <Menu className=""/>

        <p>سفارش غذا</p>

        <ShoppingCart/>
      </header>
    </div>
  );
};
