# Clinicals App

Clinicals App is a React frontend for managing patient records and viewing their clinical measurements. It connects to a clinical services backend running at `http://localhost:8080`.

## What the application does

### When the page loads

The home page (`/`) requests the patient list from:

```text
GET /clinicalsServices/services/api/patients
```

It displays each patient's ID, first name, last name, and age. Each row provides:

- **Add Data** — opens `/patientDetails/:patientId` to view the patient and submit a clinical measurement.
- **Analyze** — opens `/analyze/:patientId` to load and display that patient's clinical report.

Use **Register Patient** to open `/addPatient`.

### Register a patient

The patient form collects a first name, last name, and age. Confirming the form sends:

```text
POST /clinicalsServices/services/api/patients
```

with those values as JSON.

### Add clinical data

The patient details page loads the selected patient and lets you submit a measurement. The supported measurement types are blood pressure (`bp`), height/weight (`hw`), and heart rate (`heartrate`). Confirming sends the patient ID, measurement type, and entered value to:

```text
POST /clinicalsServices/services/api/clinicals
```

### View a clinical report

The Analyze page requests the selected patient's report from:

```text
GET /clinicalsServices/services/api/patients/analyze/:patientId
```

It displays the patient's details and clinical entries, including the component, value, and measured date/time.

## Requirements

- Node.js and npm
- The clinical services backend available at `http://localhost:8080`

The frontend does not include a local database or bundled patient seed data. Patient and clinical data are supplied by the backend.

## Install and run

From the project directory:

```bash
npm install
npm start
```

Open [http://localhost:3000](http://localhost:3000). Keep the backend running while using the app.

## Manage npm packages

To initialize a separate npm package, first create and enter its directory, then run:

```powershell
New-Item -ItemType Directory -Path .\my-package
Set-Location .\my-package
npm init -y
```

Do not run `npm init` in this application's root; it already has a `package.json`.

Install a runtime package:

```bash
npm install <package-name>
```

Install a development-only package:

```bash
npm install --save-dev <package-name>
```

Remove a package:

```bash
npm uninstall <package-name>
```

Remove extraneous installed packages and verify npm's cache:

```bash
npm prune
npm cache verify
```

## Create a React module

This project keeps React modules in `src/component/`. In Windows PowerShell, create a component file from the project directory:

```powershell
@'
import React from "react";

function PatientSummary() {
  return <section>Patient Summary</section>;
}

export default PatientSummary;
'@ | Set-Content -Path .\src\component\PatientSummary.js
```

Rename `PatientSummary` and the file to match the component you are adding. Import it where needed, for example:

```javascript
import PatientSummary from "./component/PatientSummary";
```

## Clean a component module

If you no longer need a component, remove only its file. Replace the example path with the exact file you intend to delete:

```powershell
Remove-Item .\src\component\PatientSummary.js
```

Remove any imports and routes that refer to the component before rebuilding.

## Build

Create an optimized production build in `build/`:

```bash
npm run build
```

## Clean generated build output

To remove the generated production build on Windows PowerShell:

```powershell
Remove-Item -Recurse -Force .\build
```

Run this only when you want to delete the generated build; the next `npm run build` recreates it.

## Test

Run the Create React App test runner:

```bash
npm test
```

To run tests once in a CI environment:

```bash
$env:CI = "true"
npm test -- --watchAll=false
```

The current `src/App.test.js` is the Create React App starter test. The repository does not currently include dedicated tests for patient or clinical-data workflows.

## Sample manual test data

Use fictional values in a development or test backend:

| Action | Example |
| --- | --- |
| Register patient | First name: `Maya`; last name: `Chen`; age: `34` |
| Add blood pressure | Type: Blood Pressure; value: `120/80` |
| Add height/weight | Type: Height/Weight; value: `170 cm / 65 kg` |
| Add heart rate | Type: Heart Rate; value: `72 bpm` |

After adding measurements, return to the patient list and select **Analyze** to view the report returned by the backend.
