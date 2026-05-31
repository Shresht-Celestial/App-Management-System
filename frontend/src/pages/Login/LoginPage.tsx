import { useNavigate, Link } from "react-router-dom";

import "./LoginPage.css";
import { useState } from "react";
import { useContext } from "react";
import { AuthContext } from "../../context/AuthContext";

import type { User } from "../../Types";

function LoginPage() {

  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const auth = useContext(AuthContext);

  if (!auth) {
    throw new Error("AuthContext is not available");
  }

  const { setUser } = auth;

  // if(user) {
  //   navigate('/dashboardLayout');
  // }

  

  async function handleSubmit(e: React.SubmitEvent<HTMLFormElement>) {
    e.preventDefault();

    const users: User[] = await fetch("http://localhost:3000/users")
      .then((response) => response.json())
      .then((data) => data);

    const currentUser = users.find((user: User) => {
      return user.email === email;
    });

    if (!currentUser) {
      // alert("User not found, please signup first");
      // navigate("/signup");
      alert("Invalid email or password");
      return;
    }

    if (currentUser.password !== password) {
      alert("Invalid password");
      return;
    }


    // localStorage.setItem("currentUser", JSON.stringify(currentUser));
    setUser(currentUser);
    navigate("/dashboardLayout");
    setEmail("");
    setPassword("");
  }

  return (
    <div className="login-page">
      <div className="login-left">
        <div className="logo-div">
          <h1>FlowBoard</h1>
        </div>

        <div className="login-left-content">
          <h2>
            Organize your projects
            <br />
            and tasks efficiently.
          </h2>
        </div>
      </div>

      <div className="login-right">
        <div className="login-card">
          <div className="login-welcome">
            <h1>Welcome Back!</h1>

            <p>Please login to your account.</p>
          </div>

          <div className="form-data">
            <form onSubmit={(e) => handleSubmit(e)}>
              <label htmlFor="email">Email</label>
              <input
                required
                type="email"
                placeholder="test@gmail.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />

              <label htmlFor="password">Password</label>
              <input
                required
                type="password"
                placeholder="Enter password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />

              <div className="remember-forgot-div">
                <div className="remember-div">
                  <input type="checkbox" />

                  <p>Remember me</p>
                </div>

                <div className="forgot-div">
                  <p>Forgot password?</p>
                </div>
              </div>
              <button type="submit" className="login-button">
                Login
              </button>
            </form>
          </div>

          <div className="signup-div">
            <p>
              Don't have an account?
              <Link to="/signup">
                <span>SignUp</span>
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default LoginPage;
