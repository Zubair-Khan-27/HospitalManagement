import { Link } from "react-router-dom";
import { getRole } from "../utils/auth";

function Sidebar() {

    const role = getRole();

    return (
        <div className="sidebar">

            <h3>Menu</h3>

            {role === "ADMIN" && (
                <>
                    <Link to="/admin">Dashboard</Link>
                    <Link to="/admin/doctors">Doctors</Link>
                    <Link to="/admin/patients">Patients</Link>
                    <Link to="/admin/prescriptions">Prescriptions</Link>
                </>
            )}

            {role === "DOCTOR" && (
                <>
                    <Link to="/doctor">Dashboard</Link>
                    <Link to="/doctor/patients">My Patients</Link>
                    <Link to="/doctor/prescriptions">Prescriptions</Link>
                </>
            )}

            {role === "RECEPTIONIST" && (
                <>
                    <Link to="/reception">Dashboard</Link>
                    <Link to="/reception/add-patient">
                        Add Patient
                    </Link>
                    <Link to="/reception/doctors">
                        Doctors
                    </Link>
                </>
            )}

        </div>
    );
}

export default Sidebar;