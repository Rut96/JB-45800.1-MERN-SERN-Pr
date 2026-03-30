/* eslint-disable @typescript-eslint/no-explicit-any */
import { useNavigate } from "react-router-dom";
import "./Login.css";
import { useForm } from "react-hook-form";
import type { CredentialsModel } from "../../../Models/CredentialsModel";
import { userService } from "../../../Services/UserService";

export function Login() {

    const navigate = useNavigate();
    const { register, handleSubmit } = useForm<CredentialsModel>();

        async function send(credentials: CredentialsModel) {
        try {
            await userService.login(credentials);
            navigate('/home');
        } catch (err:any) {
            console.log(err.message);
        }
    }

    return (
        <div className="Login">

            <form onSubmit={handleSubmit(send)}>
                <label>Email: </label>
                <input type="email" {...register("email")} />

                <label>password: </label>
                <input type="password" {...register("password")} />

                <button>Login</button>
            </form>
        </div>
    );
}
