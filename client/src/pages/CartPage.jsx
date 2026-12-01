import CartPanel from "../components/cart/CartPanel.jsx";

export default function CartPage(props) {
  return (
    <section className="content-section cart-page">
      <CartPanel {...props} />
    </section>
  );
}
