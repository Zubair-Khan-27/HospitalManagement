import { Link } from "react-router-dom";
import Navbar from "../../components/Navbar";
import Sidebar from "../../components/Sidebar";
import "./AdminDashboard.css";

function AdminDashboard() {

    return (
        <>
            <Navbar />

            <div className="layout">

                <Sidebar />

                <main className="content">

                    <h1>Admin Dashboard</h1>

                    <div className="cards">

                        <Link to="/admin/doctors" className="card">
                            <h2>Doctors</h2>
                            <p>Manage doctors</p>
                        </Link>

                        <Link to="/admin/patients" className="card">
                            <h2>Patients</h2>
                            <p>View all patients</p>
                        </Link>

                        <Link
                            to="/admin/prescriptions"
                            className="card"
                        >
                            <h2>Prescriptions</h2>
                            <p>View patient prescriptions</p>
                        </Link>

                    </div>

                </main>

            </div>
        </>
    );
}

export default AdminDashboard;