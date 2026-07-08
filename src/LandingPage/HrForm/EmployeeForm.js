import Hero from "./Hero.js";

function EmployeeForm({ userType }) {

    return (
        <>
            <Hero user={userType} />
        </>
    )
}

export default EmployeeForm;