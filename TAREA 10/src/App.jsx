import { Routes, Route, Link, Navigate } from "react-router";
import { useAuth } from "./AuthContext.jsx";
import { Home, Login, UsersList, UserDetail, Settings } from "./pages.jsx";

function Protected({ children }) {
  const { isLoggedIn } = useAuth();
  if (!isLoggedIn) return <Navigate to="/login" replace />;
  return children;
}

export default function App() {
  const { isLoggedIn, signOut } = useAuth();
  return (
    <>
      <nav className="main-nav">
        <Link to="/">Home</Link>
        <Link to="/users">Users</Link>
        <Link to="/settings">Settings</Link>
        {isLoggedIn ? (
          <button onClick={signOut}>Salir</button>
        ) : (
          <Link to="/login">Entrar</Link>
        )}
      </nav>
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/users" element={<UsersList />} />
          <Route
            path="/users/:id"
            element={
              <Protected>
                <UserDetail />
              </Protected>
            }
          />
          <Route
            path="/settings"
            element={
              <Protected>
                <Settings />
              </Protected>
            }
          />
        </Routes>
      </main>
    </>
  );
}