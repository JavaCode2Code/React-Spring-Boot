import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

function Home() {
  const [patientData, setPatientData] = useState([]);
  const [isLoading, setLoading] = useState(true);

  useEffect(() => {
    axios
      .get("http://localhost:8080/clinicalsServices/services/api/patients")
      .then((res) => {
        setPatientData(res.data);
        setLoading(false);
      })
      .catch(() => {
        setLoading(false);
      });
  }, []);

  return (
    <div>
      <h2>Patients:</h2>
      <table align="center">
        <thead>
          <tr>
            <th>Id</th>
            <th>First Name</th>
            <th>Last Name</th>
            <th>Age</th>
            <th></th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {!isLoading
            ? patientData.map((patient) => (
                <RowCreator key={patient.id} item={patient} />
              ))
            : ""}
        </tbody>
      </table>
      <br />
      <Link to={"/addPatient"}>
        <font size="5">Register Patient</font>
      </Link>
    </div>
  );
}

function RowCreator(props) {
  const patient = props.item;
  return (
    <tr>
      <td>{patient.id}</td>
      <td>{patient.firstName}</td>
      <td>{patient.lastName}</td>
      <td>{patient.age}</td>
      <td>
        <Link to={"/patientDetails/" + patient.id}>Add Data</Link>
      </td>
      <td>
        <Link to={"/analyze/" + patient.id}>Analyze</Link>
      </td>
    </tr>
  );
}

export default Home;
