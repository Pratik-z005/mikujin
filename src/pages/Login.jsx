import React from "react";

// react-router-dom!
import { Link } from "react-router-dom";

// css!
import css from "./Login.module.css";
import "../index.css";

const Login = () => {
  return (
    <>
      <div className={css.container}>
        <h1 className="title">Explorely</h1>
        <br />
        <input className="inputs" type="text" placeholder="Email or Username" />
        <br />
        <input className="inputs" type="password" placeholder="Password" />
        <br />
        <button className={css.loginBtn}>
          <Link to={"/home"} className="links">
            Login
          </Link>
        </button>

        <p>
          Don't have an account?{" "}
          <Link to="/signUp" id={css.signUp}>
            Sign up
          </Link>
        </p>
      </div>
    </>
  );
};

export default Login;
