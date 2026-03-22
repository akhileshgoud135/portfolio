import React from 'react'
import javascript from '../../public/images/Javascript .png'
import flexbox from '../../public/images/Flexbox.png'
import boostrap from '../../public/images/HtmlcssBoostrap.png'
import sql from '../../public/images/SQL.jpg'
import mcp from '../../public/images/Project MCP.png'

const Certificates = () =>{
    
    const certificates=[
  {
    id: 1,
    title: "HTML & CSS Fundamentals",
    img: "https://media-content.ccbp.in/certificates/share/FVYTGUBSYH.png",
    link: ""
  },
  {
    id: 2,
    title: "Bootstrap Essentials",
    img: boostrap,
    link: "https://example.com/bootstrap"
  },
  {
    id: 3,
    title: "JavaScript Basics",
    img:javascript,
    link: "https://example.com/javascript"
  },
  
  
  {
    id: 5,
    title: "Responsive website",
    img:flexbox,
    link: "https://example.com/cpp-dsa"
  },
  
  {
    id: 7,
    title: "SQL",
    img:sql,
    link: "https://example.com/git-github"
  },
  {
    id: 8,
    title: "MCP PROJECT",
    img:mcp,
    link: "https://example.com/frontend"
  }
];

  return (
    <section id="certificates" className=' d-flex flex-row flex-lg-column justify-content-center align-items-center' style={{height:"100vh"}}> 
    <div className=' text-center'>
        <h1 className='fw-bold text-primary'>Certificates</h1>
    </div>
        <div className=" d-flex flex-nowrap flex-row justify-content-start align-items-center gap-3  overflow-x-scroll hide-scrollbar p-3 w-75 " style={{scrollbarWidth:"none"}}>
            {certificates.map((c)=>{
                return(
                    <div  
                    key={c.id}
                    className=" rounded shadow-sm p-3 gap-3 d-flex   flex-column justify-content-center align-items-center">
                        <img  width={325} height={200} src={c.img} alt={c.title}/>
                        <p className='fs-5 text-center '>{c.title}</p>
                    </div>
                )
            })

            }


        </div>

    </section>
  )
}

export default Certificates