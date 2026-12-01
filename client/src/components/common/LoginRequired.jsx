import { go } from "../../lib/router.js";

export default function LoginRequired({ title = "Login required", message }) {
  return (
    <section className="auth-page">
      <div className="panel auth-card-page">
        <h1>{title}</h1>
        <p className="fine-print">{message}</p>
        <button className="primary-btn" onClick={() => go("login")}>Login</button>
      </div>
    </section>
  );
}
