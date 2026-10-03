import { useEffect, useState } from "react";
import API from "../../api/axiosConfig";
import Navbar from "../../components/Navbar";
import Sidebar from "../../components/Sidebar";
import "./AddPatient.css";

function AddPatient() {

    const [doctors, setDoctors] = useState([]);

    const [form, setForm] = useState({
        firstName: "",
        lastName: "",
        age: "",
        gender: "",
        address: "",
        city: "",
        disease: "",
        appointmentDate: "",
        active: true,
        doctorId: ""
    });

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

    const handleChange = (e) => {

        const value =
            e.target.name === "active"
                ? e.target.checked
                : e.target.value;

        setForm({
            ...form,
            [e.target.name]: value
        });
    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        try {

            await API.post("/patients", form);

            alert("Patient added successfully");

            setForm({
                firstName: "",
                lastName: "",
                age: "",
                gender: "",
                address: "",
                city: "",
                disease: "",
                appointmentDate: "",
                active: true,
                doctorId: ""
            });

        } catch (error) {

            console.log(error);

            alert(
                error.response?.data?.message ||
                "Unable to add patient"
            );
        }
    };

    return (
        <>
            <Navbar />

            <div className="layout">

                <Sidebar />

                <main className="content">

                    <h1>Add Patient</h1>

                    <form
                        className="form-box"
                        onSubmit={handleSubmit}
                    >

                        <input
                            name="firstName"
                            placeholder="First Name"
                            value={form.firstName}
                            onChange={handleChange}
                            required
                        />

                        <input
                            name="lastName"
                            placeholder="Last Name"
                            value={form.lastName}
                            onChange={handleChange}
                            required
                        />

                        <input
                            name="age"
                            type="number"
                            placeholder="Age"
                            value={form.age}
                            onChange={handleChange}
                            required
                        />

                        <select
                            name="gender"
                            value={form.gender}
                            onChange={handleChange}
                            required
                        >
                            <option value="">
                                Select Gender
                            </option>
                            <option value="MALE">Male</option>
                            <option value="FEMALE">Female</option>
                            <option value="OTHER">Other</option>
                        </select>

                        <input
                            name="address"
                            placeholder="Address"
                            value={form.address}
                            onChange={handleChange}
                        />

                        <input
                            name="city"
                            placeholder="City"
                            value={form.city}
                            onChange={handleChange}
                        />

                        <input
                            name="disease"
                            placeholder="Disease"
                            value={form.disease}
                            onChange={handleChange}
                        />

                        <input
                            name="appointmentDate"
                            type="date"
                            value={form.appointmentDate}
                            onChange={handleChange}
                        />

                        <select
                            name="doctorId"
                            value={form.doctorId}
                            onChange={handleChange}
                            required
                        >

                            <option value="">
                                Select Doctor
                            </option>

                            {doctors.map((doctor) => (

                                <option
                                    key={doctor.doctorId}
                                    value={doctor.doctorId}
                                >
                                    {doctor.name} -{" "}
                                    {doctor.specialization}
                                </option>

                            ))}

                        </select>

                        <label>

                            <input
                                type="checkbox"
                                name="active"
                                checked={form.active}
                                onChange={handleChange}
                            />

                            Active

                        </label>

                        <button type="submit">
                            Add Patient
                        </button>

                    </form>

                </main>

            </div>
        </>
    );
}

export default AddPatient;