import React from 'react'
import './Home.css'
import profile from '../../public/images/mainpic.jpg'
const Home = () => {
  return (
    <>
    <section id="home" className="border left d-flex flex-column flex-lg-row justify-content-center align-items-center" style={{height:"100vh"}}>

    <div className="left w-50 p-5"> 
      <h1 className="name fw-bold fs-1">Mandadi Akhilesh Goud</h1>
      <p className="para fs-5">A Front-End Developer</p>
      <a className=" text-decoration-none"  style={{fontSize:"16px"}}href={'#projects'}>view my work</a>

    </div>


    <div className=" w-50 d-flex justify-content-center align-items-center p-5">
      
      <div className=''
      style={{
        width:"220px",
        height:"220px",
        border:"2px solid blue",
        borderRadius:"50%",
        display:"flex",
        justifyContent:"center",
        alignItems:"center"
      }}
      >
        <img
          className=""
           style={{
            aspectRatio:"1",
            width:"200px",
        objectFit:"cover",
        borderRadius:"50%"
      }}
          src={profile}>

        </img>
      </div>

    </div>
    </section>
    </>



       

  
  )
}

export default Home