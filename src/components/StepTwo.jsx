function StepTwo({ values, handleChange, nextStep, prevStep }) {
    const continueNext = (e) =>{
        e.preventDefault();
        nextStep();
    };

    const backstep = (e) =>{
        e.preventDefault();
        prevStep();
    }

    return(
        <div className="container">
            <h1>Professional details</h1>
            <label htmlFor="skills">Skills:</label>
            <input 
            type = "text"
            name ="skills"
            placeholder="Enter your skills"
            value = {values.skills}
            onChange={handleChange}
            />

            <label htmlFor="experience">Experience:</label>
            <input 
            type = "text"
            name = "experience"
            placeholder="Enter your experience"
            value ={values.experience}
            onChange={handleChange}
            />
            <div className="buttons">
                  <button onClick={backstep} >
                    Back
                  </button>

                <button onClick={nextStep} >
                    Next
                </button>

            </div>
     
        </div>
    )

}
export default StepTwo;