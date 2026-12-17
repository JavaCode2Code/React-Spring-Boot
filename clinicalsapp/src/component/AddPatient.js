import { useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function AddPatient() {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [age, setAge] = useState("");

  const handleSubmit = async (event) => {
    event.preventDefault();

    const data = {
      firstName: firstName,
      lastName: lastName,
      age: age,
    };

    try {
      await axios.post(
        "http://localhost:8080/clinicalsServices/services/api/patients",
        data,
      );
      toast("Patient added Successfully");
    } catch (error) {
      console.error("Failed to add patient:", error);
      toast.error("Failed to add patient");
    }
  };

  return (
    <div className="container">
      <h2>Create Patient:</h2>
      <form
        onSubmit={(e) => {
          e.preventDefault();
        }}
      >
        First Name:{" "}
        <input
          type="text"
          name="firstName"
          onChange={(e) => setFirstName(e.target.value)}
        />
        Last Name:{" "}
        <input
          type="text"
          name="lastName"
          onChange={(e) => setLastName(e.target.value)}
        />
        Age:{" "}
        <input
          type="text"
          name="age"
          onChange={(e) => setAge(e.target.value)}
        />
        <button type="submit" onClick={handleSubmit.bind(this)}>Confirm</button>
      </form>
      <Link to={"/"}>Go Back</Link>
    </div>
  );
}

export default AddPatient;
