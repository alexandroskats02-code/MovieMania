import React from "react";
 // import{useForm,handleSumbit} from "react-hook-form";


const Login = () => {




    return (
        <>

            <div className="log-container">
            <h2>Login</h2>
            <div className="form-floating mb-3">
                <input type="email" className="form-control" id="floatingInput" placeholder="name@example.com"/>
                <label htmlFor="floatingInput">Email address</label>
            </div>
            <div className="form-floating">
                <input  type="password" className="form-control" id="floatingPassword" placeholder="Password"/>
                <label htmlFor="floatingPassword">Password</label>
            </div>
            </div>

        </>
             )
            }
export default Login;