/* eslint-disable @typescript-eslint/no-explicit-any */
import { useForm } from "react-hook-form";
import "./Register.css";
import { UserModel } from "../../../Models/UserModel";
import { userService } from "../../../Services/UserService";
import { useNavigate } from "react-router-dom";

export function Register() {

    const { register, handleSubmit } = useForm<UserModel>()
    const navigate = useNavigate();

    const send = async (user: UserModel) => {
        try {
            await userService.register(user);
            navigate('/home');
        } catch (err: any) {
            console.log(err.message);
        }
    }

    return (
        <div className="Register">

            <h2>Register</h2>
            <form onSubmit={handleSubmit(send)}>
                <label>First Name:</label>
                <input type="text" {...register('firstName')} />

                <label>Last Name: </label>
                <input type="text" {...register('lastName')} />

                <label>Email:</label>
                <input type="email" {...register('email')} />

                <label>Password:</label>
                <input type="password" {...register('password')} />

                <button>Register</button>

            </form>

        </div>
    );
}
