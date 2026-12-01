import { LogIn, UserPlus } from "lucide-react";
import { go } from "../lib/router.js";

export default function AuthPage({ mode, auth, setAuth, submitAuth }) {
  const isSignup = mode === "signup";
  const setField = (field) => (event) => setAuth({ ...auth, [field]: event.target.value });

  return (
    <section className="auth-page">
      <form className="panel auth-card-page" onSubmit={(event) => submitAuth(event, isSignup ? "signup" : "login")}>
        <div className="panel-heading">
          <div>
            <p className="eyebrow">{isSignup ? "Customer registration" : "Customer and admin access"}</p>
            <h1>{isSignup ? "Create account" : "Login"}</h1>
          </div>
          {isSignup ? <UserPlus size={26} /> : <LogIn size={26} />}
        </div>
        {isSignup && <label>Full name<input value={auth.name} onChange={setField("name")} required /></label>}
        <label>Email<input type="email" value={auth.email} onChange={setField("email")} required /></label>
        <label>Password<input type="password" value={auth.password} onChange={setField("password")} minLength={6} required /></label>
        <button className="primary-btn full" type="submit">{isSignup ? "Create account" : "Login"}</button>
        <button className="ghost-btn full" type="button" onClick={() => go(isSignup ? "login" : "signup")}>
          {isSignup ? "Already have an account?" : "Need a customer account?"}
        </button>
      </form>
    </section>
  );
}
