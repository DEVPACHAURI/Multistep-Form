function StepOne({ values , nextStep, handleChange })  {
    const continueNext = (e) =>{
        e.preventDefault();
        nextStep();
    };

    return(
        <div className="container">
            <h1>Personal details</h1>
            <label htmlFor="name">Name:</label>
            <input 
            type = "text"
            name = "name"
            placeholder="Enter Your Name"
            value ={values.name}
            onChange={handleChange}
            />
          <label htmlFor="age">Age:</label>
            <input
            type="number"
            name ="age"
            placeholder="Enter your age"
            value = {values.age}
            onChange={handleChange}
            />
            <label htmlFor="email">Email:</label>
            <input
            type="email"
            name="email"
            placeholder="Enter your email"
            value = {values.email}
            onChange={handleChange}
            />
        
        <button onClick={continueNext} >
            Next
        </button>
    
        </div>
    )
}
export default StepOne;