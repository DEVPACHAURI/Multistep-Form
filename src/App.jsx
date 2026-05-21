import { useState } from 'react'
import StepOne from './components/StepOne'
import StepTwo from './components/StepTwo'
import Confirm from './components/Confirm'
import Success from './components/Success'
import './App.css'

function App() {
    const [Step, setStep] = useState(1);
    const [Formdata, setFormdata] = useState({
      name: "",
      age: "",
      email: "",
      skills: "",
      experience: "",

    });

    //next step
    const nextStep = () =>{
      setStep(Step + 1);
    }
    
    //previous step 
    const prevStep =()=>{
      setStep(Step - 1);
    }

    //handle input changes
    const handleChange = (e) =>{
      setFormdata({ 
        ...Formdata,
        [e.target.name]: e.target.value,
      });
    }

    switch(Step){
      case 1:
        return(
          <StepOne
            nextStep = {nextStep}
            handleChange = {handleChange}
            values = {Formdata}
            />
        )
        case 2:
          return(
            <StepTwo 
            prevStep ={prevStep}
            nextStep = {nextStep}
            handleChange = {handleChange}
            values = {Formdata}
            />
          )

          case 3:
            return(
              <Confirm 
              nextStep = {nextStep}
              prevStep ={prevStep}
              values = {Formdata}
              />
            )
            case 4:
              return(
                <Success />
              )
              default:
                return null;
              
        }
}

export default App
