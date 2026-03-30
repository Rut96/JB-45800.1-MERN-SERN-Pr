/* eslint-disable @typescript-eslint/no-explicit-any */
import { useNavigate } from "react-router-dom";
import "./Register.css";
import type { UserModel } from "../../../Models/UserModel";
import { useForm } from "react-hook-form";
import { userService } from "../../../Services/UserService";

export function Register() {

    const navigate = useNavigate();
    const { register, handleSubmit } = useForm<UserModel>();

    async function send(user: UserModel) {
        try {
            await userService.register(user);
            navigate("/home");
        } catch (err: any) {
            console.log(err.message);
        }
    }

    return (
        <div className="Register">

            <form onSubmit={handleSubmit(send)}>
                <label>First Name: </label>
                <input type="text" {...register("firstName")} />

                <label>Last Name: </label>
                <input type="text" {...register("lastName")} />

                <label>Email: </label>
                <input type="email" {...register("email")} />

                <label>password: </label>
                <input type="password" {...register("password")} />

                <button>register</button>
            </form>

        </div>
    );
}
