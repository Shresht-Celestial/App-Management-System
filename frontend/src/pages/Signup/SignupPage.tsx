import "./SignupPage.css";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

import { useContext } from "react";
import { AuthContext } from "../../context/AuthContext";
import type { User } from "../../Types";

function SignupPage() {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  const auth = useContext(AuthContext);
  if (!auth) {
    throw new Error("AuthContext is not available");
  }
  const { setUser } = auth;

  async function handleSignup(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!email || !password || !username) {
      throw console.error("fill details first");
    }

    const users: User[] = await fetch("http://localhost:3000/users")
      .then((response) => response.json())
      .then((data) => data);

    if (users.find((user) => user.email === email)) {
      throw new Error("user is already present");
    }

    const newUser = {
      name: username,
      email: email,
      password: password,
      role: "Frontend Developer"
    };

    try {
      await fetch("http://localhost:3000/users", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ ...newUser }),
      })
      .then((response) => response.json())
      .then((data) => {
          setUser(data);
          localStorage.setItem(
              "currentUser",
              JSON.stringify(data)
          );
      });

      setUsername("");
      setEmail("");
      setPassword("");
      navigate("/dashboardLayout");
    } catch (error) {
      console.error(error);
    }

    // console.log(users);
    // users.push(newUser);
    // // localStorage.setItem("users", JSON.stringify(users));

    // // localStorage.setItem("currentUser", JSON.stringify(newUser));
  }

  return (
    <div className="signup-page">
      <div className="signup-card">
        <h1>Create Account</h1>

        <p>Create your FlowBoard account</p>

        <form onSubmit={(e) => handleSignup(e)}>
          <label htmlFor="username">Username</label>

          <input
            // required
            type="text"
            placeholder="Enter your username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />

          <label htmlFor="email">Email</label>

          <input
            // required
            type="email"
            placeholder="Enter email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <label htmlFor="password">Password</label>

          <input
            // required
            type="password"
            placeholder="Enter password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <button type="submit">Sign Up</button>
        </form>
      </div>
    </div>
  );
}

export default SignupPage;
