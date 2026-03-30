import { useSelector } from "react-redux";
import "./UserMenu.css";
import type { UserModel } from "../../../Models/UserModel";
import { NavLink } from "react-router-dom";
import type { AppState } from "../../../Redux/Store";
import { userService } from "../../../Services/UserService";

export function UserMenu() {

    const user = useSelector<AppState, UserModel>(state => state.user);

    function logout () {
        userService.logout();
    }
    return (
        <div className="UserMenu">

            {user &&
                <div className="welcome-user">
                    <span>Hello {user.firstName} {user.lastName}</span>
                    <NavLink to='/home' onClick={logout}>Logout</NavLink>
                </div>
            }

            {!user &&
                <div className="welcome-user">
                    <span>Hello Guest</span>
                    <NavLink to='/login'>Login</NavLink>
                    <NavLink to='/register'>Register</NavLink>
                </div>
            }

        </div>
    );
}
