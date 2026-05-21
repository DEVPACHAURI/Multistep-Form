function Confirm({ values, nextStep, prevStep }) {

    const submitform = (e)=>{
        e.preventDefault();
        nextStep();
    }

    return(<div className="container">
        <h1>Confirm your details</h1>
        <ul>
            <li>
                <strong>Name:</strong> {values.name}
            </li>
            <li>
                <strong>Age:</strong> {values.age}
            </li>
            <li>
                <strong>Email:</strong> {values.email}
            </li>
            <li>
                <strong>Skills:</strong> {values.skills}
            </li>
            <li>
                <strong>Experience:</strong> {values.experience}
            </li>
        </ul>
        <div className="buttons">
            <button onClick={prevStep} >
                Previous
            </button>
            <button onClick={submitform} >
                Submit
            </button>
        </div>

    </div>
    )

}

export default Confirm;