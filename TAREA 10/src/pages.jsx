/*
  Starter file for Session 39 Lab — Part 1 (Guided Routing + State)
  Web Application Programming (G247) · CUNEF Escuela Politécnica Superior

  Week 12 · Session 39 · Practice (AF2) · Individual or pair work

  Do NOT rename the page components — starter_App.jsx imports them by
  name. In a real project each would live in its own file under
  src/pages/; they are bundled here so the scaffold stays readable.
*/

import { useState, useEffect } from "react";
import { Link, useParams, useNavigate } from "react-router";
import { useAuth } from "./AuthContext.jsx";
import { getUser } from "./api.js";

// ---------------------------------------------------------------------
// Home
// ---------------------------------------------------------------------
export function Home() {
  return (
    <section>
      <h1>Home</h1>
      <p>Click the nav links above to explore the app.</p>
    </section>
  );
}

// ---------------------------------------------------------------------
// Login — simulated sign-in with email and password.
// ---------------------------------------------------------------------
export function Login() {
  const { signIn } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  async function onSubmit(e) {
    e.preventDefault();
    setError("");
    try {
      await signIn(email, password);
      navigate("/settings");
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <form className="login-form" onSubmit={onSubmit}>
      <h1>Login</h1>
      <label>
        Email
        <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
      </label>
      <label>
        Password
        <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
      </label>
      <button type="submit">Entrar</button>
      {error && <p className="error" role="alert">{error}</p>}
    </form>
  );
}

// ---------------------------------------------------------------------
// UsersList — lifted filter state, filtered <ul>.
// ---------------------------------------------------------------------
const USERS = [
  { id: 1, name: "Ada Lovelace" },
  { id: 2, name: "Alan Turing" },
  { id: 3, name: "Grace Hopper" },
  { id: 4, name: "Edsger Dijkstra" },
  { id: 5, name: "Barbara Liskov" },
];

export function UsersList() {
  const [q, setQ] = useState("");
  const filtered = USERS.filter((u) =>
    u.name.toLowerCase().includes(q.toLowerCase())
  );

  return (
    <section>
      <h1>Users</h1>
      <input
        value={q}
        onChange={(e) => setQ(e.target.value)}
        placeholder="Filter…"
      />
      <ul className="user-list">
        {filtered.map((u) => (
          <li key={u.id}>
            <Link to={`/users/${u.id}`}>{u.name}</Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

// ---------------------------------------------------------------------
// UserDetail — three-state pattern, deps = [id].
// ---------------------------------------------------------------------
export function UserDetail() {
  const { id } = useParams();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError(null);

    getUser(id)
      .then((data) => {
        if (!cancelled) setUser(data);
      })
      .catch((err) => {
        if (!cancelled) setError(err.message);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [id]);

  if (loading) return <p>Cargando usuario {id}…</p>;
  if (error) return <p className="error" role="alert">Error: {error}</p>;

  return (
    <section>
      <h2>User {id}</h2>
      <h1>{user.name}</h1>
      <p>Email: {user.email}</p>
      <p>Teléfono: {user.phone}</p>
      <p>Web: {user.website}</p>
      <Link to="/users">← Volver</Link>
    </section>
  );
}

// ---------------------------------------------------------------------
// Settings — shows who's logged in and offers a Logout.
// ---------------------------------------------------------------------
export function Settings() {
  const { isLoggedIn, signOut } = useAuth();
  const navigate = useNavigate();

  function onLogout() {
    signOut();
    navigate("/login");
  }

  return (
    <section>
      <h1>Settings</h1>
      <p>{isLoggedIn ? "Session active" : "No session"}</p>
      <button onClick={onLogout}>Salir</button>
    </section>
  );
}