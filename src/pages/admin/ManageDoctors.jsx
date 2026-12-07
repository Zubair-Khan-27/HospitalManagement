import { useEffect, useState } from "react";
import API from "../../api/axiosConfig";
import Navbar from "../../components/Navbar";
import Sidebar from "../../components/Sidebar";
import "./ManageDoctors.css";

function ManageDoctors() {

    const [doctors, setDoctors] = useState([]);

    const [form, setForm] = useState({
        username: "",
        name: "",
        age: "",
        gender: "",
        department: "",
        specialization: "",
        city: "",
        active: true
    });

    const [editingId, setEditingId] = useState(null);

    // =========================
    // LOAD ALL DOCTORS
    // =========================
    const loadDoctors = async () => {

        try {

            const response = await API.get("/doctors");

            setDoctors(response.data);

        } catch (error) {

            console.log(error);

            alert("Unable to load doctors");
        }
    };

    useEffect(() => {
        loadDoctors();
    }, []);

    // =========================
    // HANDLE INPUT CHANGE
    // =========================
    const handleChange = (e) => {

        const { name, value, type, checked } = e.target;

        setForm({
            ...form,
            [name]: type === "checkbox"
                ? checked
                : value
        });
    };

    // =========================
    // ADD / UPDATE DOCTOR
    // =========================
    const handleSubmit = async (e) => {

        e.preventDefault();

        try {

            if (editingId) {

                // UPDATE
                await API.put(
                    `/doctors/${editingId}`,
                    form
                );

                alert("Doctor updated successfully");

            } else {

                // ADD
                await API.post(
                    "/doctors",
                    form
                );

                alert("Doctor added successfully");
            }

            resetForm();
            loadDoctors();

        } catch (error) {

            console.log(error);

            alert(
                error.response?.data?.message ||
                "Operation failed"
            );
        }
    };

    // =========================
    // EDIT DOCTOR
    // =========================
    const editDoctor = (doctor) => {

        setEditingId(doctor.doctorId);

        setForm({
            username: doctor.username || "",
            name: doctor.name || "",
            age: doctor.age || "",
            gender: doctor.gender || "",
            department: doctor.department || "",
            specialization: doctor.specialization || "",
            city: doctor.city || "",
            active: doctor.active ?? true
        });
    };

    // =========================
    // DELETE DOCTOR
    // =========================
    const deleteDoctor = async (id) => {

        const confirmDelete = window.confirm(
            "Delete this doctor?"
        );

        if (!confirmDelete) {
            return;
        }

        try {

            await API.delete(
                `/doctors/${id}`
            );

            alert("Doctor deleted successfully");

            loadDoctors();

        } catch (error) {

            console.log(error);

            alert("Unable to delete doctor");
        }
    };

    // =========================
    // RESET FORM
    // =========================
    const resetForm = () => {

        setEditingId(null);

        setForm({
            username: "",
            name: "",
            age: "",
            gender: "",
            department: "",
            specialization: "",
            city: "",
            active: true
        });
    };

    return (
        <>
            <Navbar />

            <div className="layout">

                <Sidebar />

                <main className="content">

                    <h1>Manage Doctors</h1>

                    {/* =========================
                        DOCTOR FORM
                    ========================= */}

                    <form
                        className="form-box"
                        onSubmit={handleSubmit}
                    >

                        {/* USERNAME */}

                        <input
                            type="text"
                            name="username"
                            placeholder="Username"
                            value={form.username}
                            onChange={handleChange}
                            required
                        />


                        {/* DOCTOR NAME */}

                        <input
                            type="text"
                            name="name"
                            placeholder="Doctor Name"
                            value={form.name}
                            onChange={handleChange}
                            required
                        />


                        {/* AGE */}

                        <input
                            type="number"
                            name="age"
                            placeholder="Age"
                            value={form.age}
                            onChange={handleChange}
                            min="1"
                            max="100"
                        />


                        {/* GENDER */}

                        <select
                            name="gender"
                            value={form.gender}
                            onChange={handleChange}
                            required
                        >

                            <option value="">
                                Select Gender
                            </option>

                            <option value="MALE">
                                Male
                            </option>

                            <option value="FEMALE">
                                Female
                            </option>

                            <option value="OTHER">
                                Other
                            </option>

                        </select>


                        {/* DEPARTMENT */}

                        <select
                            name="department"
                            value={form.department}
                            onChange={handleChange}
                            required
                        >

                            <option value="">
                                Select Department
                            </option>

                            <option value="CARDIOLOGY">
                                Cardiology
                            </option>

                            <option value="NEUROLOGY">
                                Neurology
                            </option>

                            <option value="ORTHOPEDICS">
                                Orthopedics
                            </option>

                            <option value="DERMATOLOGY">
                                Dermatology
                            </option>

                            <option value="PEDIATRICS">
                                Pediatrics
                            </option>

                            <option value="GENERAL_MEDICINE">
                                General Medicine
                            </option>

                        </select>


                        {/* SPECIALIZATION */}

                        <input
                            type="text"
                            name="specialization"
                            placeholder="Specialization"
                            value={form.specialization}
                            onChange={handleChange}
                            required
                        />


                        {/* CITY */}

                        <select
                            name="city"
                            value={form.city}
                            onChange={handleChange}
                            required
                        >

                            <option value="">
                                Select City
                            </option>

                            <option value="NAGPUR">
                                Nagpur
                            </option>

                            <option value="PUNE">
                                Pune
                            </option>

                            <option value="MUMBAI">
                                Mumbai
                            </option>

                            <option value="HYDERABAD">
                                Hyderabad
                            </option>

                            <option value="BANGALORE">
                                Bangalore
                            </option>

                            <option value="DELHI">
                                Delhi
                            </option>

                        </select>


                        {/* ACTIVE */}

                        <label>

                            <input
                                type="checkbox"
                                name="active"
                                checked={form.active}
                                onChange={handleChange}
                            />

                            Active

                        </label>


                        {/* SUBMIT BUTTON */}

                        <button type="submit">

                            {editingId
                                ? "Update Doctor"
                                : "Add Doctor"}

                        </button>


                        {/* CANCEL BUTTON */}

                        {editingId && (

                            <button
                                type="button"
                                onClick={resetForm}
                            >
                                Cancel
                            </button>

                        )}

                    </form>


                    {/* =========================
                        ALL DOCTORS
                    ========================= */}

                    <h2>All Doctors</h2>

                    <table>

                        <thead>

                            <tr>

                                <th>ID</th>

                                <th>Name</th>

                                <th>Username</th>

                                <th>Gender</th>

                                <th>Department</th>

                                <th>Specialization</th>

                                <th>City</th>

                                <th>Active</th>

                                <th>Action</th>

                            </tr>

                        </thead>


                        <tbody>

                            {doctors.map((doctor) => (

                                <tr
                                    key={doctor.doctorId}
                                >

                                    <td>
                                        {doctor.doctorId}
                                    </td>

                                    <td>
                                        {doctor.name}
                                    </td>

                                    <td>
                                        {doctor.username}
                                    </td>

                                    <td>
                                        {doctor.gender}
                                    </td>

                                    <td>
                                        {doctor.department}
                                    </td>

                                    <td>
                                        {doctor.specialization}
                                    </td>

                                    <td>
                                        {doctor.city}
                                    </td>

                                    <td>
                                        {doctor.active
                                            ? "Yes"
                                            : "No"}
                                    </td>

                                    <td>

                                        <button
                                            type="button"
                                            onClick={() =>
                                                editDoctor(doctor)
                                            }
                                        >
                                            Edit
                                        </button>


                                        <button
                                            type="button"
                                            onClick={() =>
                                                deleteDoctor(
                                                    doctor.doctorId
                                                )
                                            }
                                        >
                                            Delete
                                        </button>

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

export default ManageDoctors;