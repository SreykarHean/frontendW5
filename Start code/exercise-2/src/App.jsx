import React from "react";
export const vinhData = {
  firstName: "Vinh",
  lastName: "Hoang Nhu",
  title: "PN Training Manager",
};

export const myData = {
  firstName: "My",
  lastName: "Ngo",
  title: "PN Trainer",
};

// TODO Edit the User component code to be able to display DIFFERENT users !
export function User({ firstName, lastName, title }) { 
  return ( 
  <div id="user" data-testid="user"> 
    <h2>{firstName} {lastName}</h2> 
    <p>{title}</p> 
  </div> 
  ) 
} 
function App() { 
  const ALL_PNV_TEACHERS = [vinhData, myData]
  return ( 
    <div id="app"> 
    <h1>PNV TEAM !!</h1> 
    <p>Here are some PNV trainers and educators, do you know them?</p> 
    {ALL_PNV_TEACHERS.map((teacher, index) => ( 
      <User 
        key={index} 
        firstName={teacher.firstName} 
        lastName={teacher.lastName} 
        title={teacher.title} 
      /> 
    ))} 
  </div> 
  )
} 
export default App;
