import React from 'react'
import profile from '../../public/images/profile.jpg'

const Nav = () => {
  return (
    <>
    <div className="main d-flex justify-content-between align-items-center px-5 bg-primary">
        <div className="left d-flex justify-content-between align-items-center p-2 gap-3">
            <div className="pic">
                <img width={20}
                
                src="https://img.favpng.com/6/1/10/logo-letter-png-favpng-ucdvCPyfkKwWDR1iPzwL3QCL1.jpg"></img>

            </div>
            <div className="text d-flex justify-content-column align-items-center ">
                <h1 className="name fs-5 m-0 text-light fw-bold">PORTFOLIO</h1>
            </div>
        </div>


        <div className="right d-flex justify-content-row align-items-center gap-5 text-light">
            <a className='text-light text-decoration-none'  href={'/'}>Home</a>
            <a className='text-light text-decoration-none' href={'#about'}>About</a>
            <a  className='text-light text-decoration-none' href={'#skills'}>Skills</a>
            <a   className='text-light text-decoration-none' href={'#projects'}>Projects</a>
            <a  className='text-light text-decoration-none' href={'#certificates'}>Certificates</a>
            <a  className='text-light text-decoration-none' href={'#contact'}>Contact</a>
        </div>
    </div>
    </>
  )
}

export default Nav