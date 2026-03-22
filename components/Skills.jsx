import React from 'react'

const Skills = () => {
  return (
    <section id="skills" className="d-flex flex-column justify-content-center align-items-start " style={{height:"120vh",paddingLeft:"120px",backgroundImage:"url('https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTu3KnH1hAtM82LAG4vIJTseDlgoigon9F_PQ&s')",backgroundRepeat:"no-repeat",backgroundSize:"cover"}}>
      <div>
        <h1 className="fs-1 fw-bold text-center text-primary m-2 p-2 ">My Skills</h1>
      </div>
        <div className="d-flex justify-content-center flex-column align-items-center fs-4">
            <ul>
             <li>HTML & CSS -Responsive web design </li>
             <li>Bootstrap – Modern UI components</li>
             <li>JavaScript – DOM & basic logic</li>
             <li>React – Components & hooks</li>
             <li>Python and C++ -Programing </li>
             <li>SQL-Database</li>
             </ul>
          </div>
        
    </section>
  )
}

export default Skills