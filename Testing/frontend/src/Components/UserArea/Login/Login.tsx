/* eslint-disable @typescript-eslint/no-explicit-any */
import { useNavigate } from "react-router-dom";
import "./Login.css";
import { useForm } from "react-hook-form";
import type { CredentialsModel } from "../../../Models/CredentialsModel";
import { userService } from "../../../Services/UserService";

export function Login() {

    const navigate = useNavigate();

    const { register, handleSubmit } = useForm<CredentialsModel>();

    const send = async (credentials: CredentialsModel) => {
        try {
            await userService.login(credentials);
            navigate('/home')
        } catch (err: any) {
            console.log(err);
        }
    }

    return (
        <div className="Login">

            <h2>Login</h2>
            <form onSubmit={handleSubmit(send)}>
                <label>Email:</label>
                <input type="email" name="email" {...register('email')}/>
                
                <label>Password:</label>
                <input type="password" name="password" {...register('password')}/>
                
                <button type="submit">Login</button>
            </form>

        </div>
    );
}
