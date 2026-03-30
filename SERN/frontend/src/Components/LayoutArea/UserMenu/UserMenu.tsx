import { NavLink } from "react-router-dom";
import { userService } from "../../../Services/UserService";
import "./UserMenu.css";
import { useSelector } from "react-redux";
import type { AppState } from "../../../Redux/Store";
import type { UserModel } from "../../../Models/UserModel";

export function UserMenu() {
    const user = useSelector<AppState, UserModel>(state => state.user);
    // const [user, setUser] = useState(userService.user);

    function logout() {
        userService.logout();
        console.log('Success logout');
        // setUser(null); // пока нет редакса, обновляем юзера в сервисе, а потом обновляем юзера в стейте, чтобы отобразить изменения на странице
    }

    return (
        <div className="UserMenu">
            {!user &&
                <div className="welcome-user">
                    <span>Hello Guest </span>
                    <NavLink to="/login">Login</NavLink>
                    <NavLink to="/register">Register</NavLink>
                </div>
            }

            {user &&
                <div className="welcome-user">
                    <p>Hello {user.firstName} {user.lastName} </p>
                    <NavLink to="/home" onClick={logout}>Logout</NavLink>
                </div>
            }
        </div>
    );
}
