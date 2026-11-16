import { useContext } from "react";
import CourseContext from "./CreateContext";

const Profile = () => {
    const courseName = useContext(CourseContext);
    
    return (
        <div>
            <h1>Profile Component</h1>
            <p>Course Name: {courseName}</p>
        </div>
    )
}

export default Profile;