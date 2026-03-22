import React from 'react'
import profile from '../../public/images/profile.jpg'
const About = () => {
  return (
    <section  id="about" className="w-100 p-5 d-flex flex-column flex-lg-row justify-content-center align-text-center" style={{height:"100vh"}}>
    <div className="top m-2 p-3 w-50">
        
        <img  className="rounded" width={200} src={profile}></img>
    </div>


    <div className="bottom  w-60">
        <h1 className="about fs-3 fw-bold text-primary m-2 p-2">About Me</h1>
        <p className="para  m-2 p-2 fs-5">
            Hello, I’m Akhilesh Goud, a B.Tech Computer Science (AI & ML) student with a strong interest in Frontend Development. I enjoy building clean, responsive, and user-friendly web interfaces using modern web technologies.
            I am a quick learner, consistent, and a problem solver who enjoys learning new concepts and applying them in real projects. I focus on improving my skills every day and believe in writing simple, efficient, and readable code.
            My goal is to become a skilled Frontend Developer and contribute to meaningful projects while continuously growing as a developer.
        </p>
    </div>
    </section>
  )
}

export default About