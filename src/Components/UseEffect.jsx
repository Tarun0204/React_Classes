import {useState, useEffect} from 'react'

const UseEffect = () => {
    const [courses, setCourses] = useState([]);

    useEffect(() => {
        const getCourses = async () => {
            const response = await fetch('https://apis.ccbp.in/te/courses');
            const data = await response.json();
            // console.log("data", data);
            // console.log("courses", data.courses);
            setCourses(data.courses);
        };

        getCourses();
    }, []);

  return (
    <div>
        <h1>UseEffect</h1>
        <ul>
            {courses.map((course) => (
                <li key={course.id}>{course.name}
                <img src={course.logo_url} alt={course.name} />           
                </li>
            ))}
        </ul>
    </div>
  )
}

export default UseEffect;