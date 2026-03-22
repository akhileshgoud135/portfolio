import React, { useState } from 'react'

const Contact = () => {
  const [formData,setFormData]=useState(
    {
      name:"",
      email:"",
      subject:"",
      message:"",
    });

    const handleChange=(e)=>{
      setFormData({
        ...formData,
        [e.target.name]:e.target.value
      });
    };

    const handleSubmit=(e)=>{
      e.preventDefault();

      



      console.log(formData)
    }
  return (
    <section id="contact" className="border d-flex flex-column justify-content-center align-items-center  " style={{height:"100vh"}} data-aos="zoom-in">
      <div className='d-flex flex-column justify-content-center align-items-center'>
        <h1 className="fw-bold text-primary ">Get In Touch</h1>
        <div className='w-75 d-flex justify-content-center align-items-center '>
        <p className='fs-5 w-lg-100'>Fill out the form below and we'll get back to you soon.</p>
        </div>

        
        <form  onSubmit={handleSubmit} className='d-flex flex-column justify-content-center align-items-center  p-3 border h-75 w-75 w-lg-50 shadow-sm gap-3 rounded' style={{height:"50vh"}}>

            <div className='d-flex justify-content-between align-items-center gap-3 m-2' styles={{width:"90%"}}>
            <label htmlFor="name">Name</label>
             <input onChange={handleChange} type="text"  value={formData.name }name="name" placeholder="Enter Your Full Name"/>
            </div>

            <div className='d-flex justify-content-between align-items-center gap-3  m-2' styles={{width:"90%"}}>
            <label htmlFor="email">Email</label>
             <input  onChange={handleChange} type="text" value={formData.email} name="email" placeholder="Enter Your Valid Email"/>
             </div>
            
             <div className='d-flex justify-content-between align-items-center gap-3 m-2'  styles={{width:"90%"}}>
            <label htmlFor="subject">Subject </label>
            <input onChange={handleChange}  type="text" value={formData.subject}  name="subject"/>
            </div>

            <div className='d-flex justify-content-between align-items-center gap-3 m-2'  styles={{width:"90%"}}>
            <label htmlFor="message" >Message</label>
            <input onChange={handleChange}  type="text" value={formData.message} name="message"/>
            </div>
            
               
            <button  type="submit" className='text-light bg-success br-2 rounded w-10'>Submit</button>
          

        </form>
        
          
      </div>
    </section>
  )
}

export default Contact