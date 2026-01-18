
import React from "react";
import {NavList} from "../code/index.js";

import {Link} from "react-router-dom";
import Login from "./Log-in.jsx";

const NavBar = () => {
    return(
        <>
            <div className="nav-container">
        <h2 className="nav-h2">MovieMania</h2>
        <ul className="nav-ul">
            {
                NavList.map(({label})=>(
                    <li key={label}>
                        <Link className="nav-link" to={`/${label}`}>{label}</Link>
                    </li>
                ))
            }
        </ul>

<div className="nav-login-search-section">
    <button type="button" className="btn btn-primary">
            <Link to="/Login" className="a-login">Login</Link>
    </button>
    <button type="button" className="btn btn-primary">
        <Link to="/Signup" className="a-signup">Sign-up</Link>
    </button>
            <input type="search" placeholder="Search"/>
            <button type="submit">
                <img src="icons8-search-16.png" alt="search-icon"/>
            </button>
</div>
        </div>
        </>
    )
            }
export default NavBar;
