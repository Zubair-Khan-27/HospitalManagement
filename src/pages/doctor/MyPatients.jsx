import { useEffect, useState } from "react";
import API from "../../api/axiosConfig";
import Navbar from "../../components/Navbar";
import Sidebar from "../../components/Sidebar";
import "./MyPatients.css";

function MyPatients() {

    const [patients, setPatients] = useState([]);

    useEffect(() => {

        const loadPatients = async () => {

            try {

                const response = await API.get(
                    "/patients/my-patients"
                );

                setPatients(response.data);

            } catch (error) {

                console.log(error);
                alert("Unable to load your patients");
            }
        };

        loadPatients();

    }, []);

    return (
        <>
            <Navbar />

            <div className="layout">

                <Sidebar />

                <main className="content">

                    <h1>My Patients</h1>

                    <table>

                        <thead>

                            <tr>
                                <th>ID</th>
                                <th>Name</th>
                                <th>Age</th>
                                <th>Gender</th>
                                <th>Disease</th>
                                <th>City</th>
                                <th>Appointment</th>
                            </tr>

                        </thead>

                        <tbody>

                            {patients.map((patient) => (

                                 <tr key={patient.patientId}>

                                    <td>{patient.patientId}</td>

                                    <td>
                                        {patient.firstName}{" "}
                                        {patient.lastName}
                                    </td>

                                    <td>{patient.age}</td>

                                    <td>{patient.gender}</td>

                                    <td>{patient.disease}</td>

                                    <td>{patient.city}</td>

                                    <td>{patient.appointmentDate}</td>

                                </tr>

                            ))}

                        </tbody>

                    </table>

                    {patients.length === 0 && (
                        <p>No patients assigned.</p>
                    )}

                </main>

            </div>
        </>
    );
}

export default MyPatients;