import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link, useParams } from "react-router-dom";

function AnalyzeData() {
  const [data, setData] = useState({});
  const { patientId } = useParams();
  const [isLoading, setLoading] = useState(true);
  const clinicalData = Array.isArray(data.clinicalDataList)
    ? data.clinicalDataList
    : [];

  useEffect(() => {
    axios
      .get(
        "http://localhost:8080/clinicalsServices/services/api/patients/analyze/" +
          patientId,
      )
      .then((res) => {
        setData(res.data);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Unable to analyze patient data", error);
        setLoading(false);
      });
  }, [patientId]);

  return (
    <div>
      <h2>Patient Details:</h2>
      First Name: {data.firstName}
      <br />
      Last Name: {data.lastName}
      <br />
      Age: {data.age}
      <h2>Clinical Report:</h2>
      {isLoading ? (
        <p>Loading clinical report...</p>
      ) : (
        <table align="center">
          <thead>
            <tr>
              <th scope="col">Component</th>
              <th scope="col">Value</th>
              <th scope="col">Measured Date/Time</th>
            </tr>
          </thead>
          <tbody>
            {clinicalData.length === 0 ? (
              <tr>
                <td colSpan="3">No clinical data available.</td>
              </tr>
            ) : (
              clinicalData.map((eachEntry, index) => (
                <tr key={`${eachEntry.id}-${index}`}>
                  <td>{eachEntry.componentName}</td>
                  <td>{eachEntry.componentValue}</td>
                  <td>{eachEntry.measuredDateTime}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      )}
      <Link to={"/"}>Go Back</Link>
    </div>
  );
}

export default AnalyzeData;
