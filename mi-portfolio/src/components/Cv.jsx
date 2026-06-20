import { FaGithub, FaLinkedin } from "react-icons/fa";
import fotoMia from "/fotocvstudio.jpg";
import "../css/Cv.css";
import { motion } from "framer-motion";
import Button from "react-bootstrap/esm/Button";


function Cv() {
  return (
    <>
    <section className="container-fluid">
      <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="row justify-content-center align-items-center gap-4 ">
        <div className='col-7 mt-3 row div-infomia '>
          <div className="col-12 col-md-5 col-lg-5 justify-content-center align-items-center d-flex">
            <img className='img-fluid foto-mia' src={fotoMia} alt="Foto mia" />
          </div>
          <div className="col-12 col-md-7 justify-content-center align-items-center d-flex flex-column">
            <div className="col-12 ">
              <p className="texto-analista col-12 ">Analista en Tecnologías de la Información</p>
              <p className="texto-infomia">

                Desarrollador full stack (frontend + backend + APIs) con base en desarrollo web, programación orientada a objetos y bases de datos.
              </p>
              <div className="row justify-content-center align-items-center">
                  <Button onClick={() => window.open("https://drive.google.com/file/d/1BstXJA0kfEdt5hlRBpBL7DFZrPz6DL5r/view?usp=sharing","_blank")} className="boton-vercv col-12 col-sm-6 col-md-5 col-lg-5">
                    Ver currículum
                  </Button>
                <div className="contenedor-redes col-sm-6">
                  <div className="col-4 text-center">
                  
                    <a href="https://www.linkedin.com/in/francisco-gonzalez-74b055234/" target="_blank" rel="noreferrer" className=" redes-portada">
                      <FaLinkedin size={30} />
                    </a>

                </div>
                <div className="col-4 text-center">
                  <a href="https://github.com/Fran1o" target="_blank" rel="noreferrer" className="redes-portada" >
                     <FaGithub size={30} />
                  </a>
                </div>
                </div>
                
                
              </div>
            </div>
            
          </div>
              
              
          
        </div>
        
      
        

      </motion.div>
          
          
    </section>
    </>
    
  );
}

export default Cv;