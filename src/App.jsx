// import './App.css'
// import Events from './Components/Events'
// import Header from './Components/Header'
// import List from './Components/List'
// import Parent from './Components/Parent'
// import UseEffect from './Components/UseEffect'
// import Counter from './Components/UseState'
// import UseState from './Components/UseState'

// function App() {

//   return (
//     <div className="App">
//       <UseEffect />
//       {/* <Header />
//       <Parent />
//       <List />
//       <UseState />
//       <Events />
//       <Counter /> */}
//     </div>
//   )
// }

// export default App

import { BrowserRouter, Routes, Route } from "react-router-dom";
import CourseContext from "./Components/ReactRouter/CreateContext"
import Profile from "./Components/ReactRouter/Profile"
import Protected from "./Components/ReactRouter/Protected"

function App() {
  return (
    <CourseContext.Provider value="Tarun">
      <Profile />
    </CourseContext.Provider>
    // <BrowserRouter>
    //   <Routes>
    //     <Route path="/login" element={<Login />} />
    //     <Route path="/profile" element={
    //       <Protected>
    //         <Profile />
    //       </Protected>
    //     } />
    //     </Routes>
    // </BrowserRouter>
  )
}

export default App


// console.log("App component rendered")
// setTimeout(() => {
//   console.log("App component re-rendered")
// }, 2000);
// console.log("Ok")