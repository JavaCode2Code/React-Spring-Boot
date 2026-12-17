import './App.css';
import {Route,Routes} from 'react-router-dom';
import CollectClinicals from './component/CollectClinicals';
import AddPatient from './component/AddPatient';
import AnalyzeData from './component/AnalyzeData';
import Home from './component/Home';
import { ToastContainer } from 'react-toastify';


function App()  {

    return (
      <div className="App">
        <ToastContainer autoClose={2000} 
        position="bottom-center"/>
       <Routes>
        <Route  path="/" element={<Home/>}/>
        <Route  path="/patientDetails/:patientId" element={<CollectClinicals/>}/>
        <Route  path="/addPatient" element={<AddPatient/>}/>
        <Route  path="/analyze/:patientId" element={<AnalyzeData/>}/>
        </Routes>
      </div>
    );
  }

export default App;
