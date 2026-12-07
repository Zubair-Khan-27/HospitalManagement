    import { Link } from "react-router-dom";
    import Navbar from "../../components/Navbar";
    import Sidebar from "../../components/Sidebar";
    import "./DoctorDashboard.css";

    function DoctorDashboard() {

        return (
            <>
                <Navbar />

                <div className="layout">

                    <Sidebar />

                    <main className="content">

                        <h1>Doctor Dashboard</h1>

                        <div className="cards">

                            <Link to="/doctor/patients" className="card">
                                <h2>My Patients</h2>
                                <p>View assigned patients</p>
                            </Link>

                            <Link to="/doctor/prescriptions" className="card">
                                <h2>Prescriptions</h2>
                                <p>Manage patient prescriptions</p>
                            </Link>

                        </div>

                    </main>

                </div>
            </>
        );
    }

    export default DoctorDashboard;