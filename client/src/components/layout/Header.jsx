import { Home, LogIn, LogOut, MessageCircle, ShoppingCart, UserPlus } from "lucide-react";
import logoUrl from "../../assets/logo.jpeg";
import { go } from "../../lib/router.js";

function NavPill({ route, target, children }) {
  return <button className={`nav-pill ${route === target ? "active" : ""}`} onClick={() => go(target)}>{children}</button>;
}

export default function Header({ user, route, logout, cartCount }) {
  return (
    <header className="site-header">
      <nav className="nav">
        <button className="brand nav-link-button" onClick={() => go("store")}>
          <span className="brand-mark"><img src={logoUrl} alt="" /></span>
          <span>Ishwarpur</span>
        </button>
        <div className="nav-actions">
          <NavPill route={route} target="store"><Home size={16} /> Store</NavPill>
          {user && <NavPill route={route} target="orders">Orders</NavPill>}
          {user && <NavPill route={route} target="chats"><MessageCircle size={16} /> Chats</NavPill>}
          {user?.role === "admin" && <NavPill route={route} target="admin">Admin</NavPill>}
          <button className={`cart-chip ${route === "cart" ? "active" : ""}`} type="button" onClick={() => go("cart")}><ShoppingCart size={16} /><span>{cartCount}</span></button>
          {user ? (
            <button className="primary-btn compact" onClick={logout}><LogOut size={17} /> Logout</button>
          ) : (
            <>
              <NavPill route={route} target="login"><LogIn size={16} /> Login</NavPill>
              <NavPill route={route} target="signup"><UserPlus size={16} /> Sign up</NavPill>
            </>
          )}
        </div>
      </nav>
    </header>
  );
}
