import { useEffect, useState } from "react";
import API from "../../api/axiosConfig";
import Navbar from "../../components/Navbar";
import Sidebar from "../../components/Sidebar";
import "./Doctors.css";

function Doctors() {

    const [doctors, setDoctors] = useState([]);

    useEffect(() => {

        const loadDoctors = async () => {

            try {

                const response = await API.get("/doctors");

                setDoctors(response.data);

            } catch (error) {

                console.log(error);
                alert("Unable to load doctors");
            }
        };

        loadDoctors();

    }, []);

    return (
        <>
            <Navbar />

            <div className="layout">

                <Sidebar />

                <main className="content">

                    <h1>Doctors</h1>

                    <table>

                        <thead>

                            <tr>
                                <th>ID</th>
                                <th>Name</th>
                                <th>Department</th>
                                <th>Specialization</th>
                                <th>City</th>
                                <th>Status</th>
                            </tr>

                        </thead>

                        <tbody>

                            {doctors.map((doctor) => (

                                <tr key={doctor.doctorId}>

                                    <td>{doctor.doctorId}</td>

                                    <td>{doctor.name}</td>

                                    <td>{doctor.department}</td>

                                    <td>{doctor.specialization}</td>

                                    <td>{doctor.city}</td>

                                    <td>
                                        {doctor.active
                                            ? "Available"
                                            : "Inactive"}
                                    </td>

                                </tr>

                            ))}

                        </tbody>

                    </table>

                </main>

            </div>
        </>
    );
}

export default Doctors;