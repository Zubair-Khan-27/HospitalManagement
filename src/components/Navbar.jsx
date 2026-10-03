import { getRole, getUsername, logout } from "../utils/auth";

function Navbar() {
    return (
        <nav className="navbar">
            <div>
                <h2>Hospital Management System</h2>
            </div>

            <div className="nav-right">
                <span>
                    {getUsername()} ({getRole()})
                </span>

                <button onClick={logout}>Logout</button>
            </div>
        </nav>
    );
}

export default Navbar;