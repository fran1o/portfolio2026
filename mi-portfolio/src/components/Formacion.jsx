import '../css/Formacion.css'
function Formacion() {
  return (
    <>
    
    <section className="container-fluid">

        <div className="row justify-content-center mt-5">
            <div className='col-12 col-md-5 col-lg-5 div-diploma my-5 py-5'>
            <svg className="icon">
              <use href="graduation.svg"></use>
            </svg>

            <h2>Programador Web</h2>
            <p className="texto-celeste">Universidad ORT - Finalizado</p>
            <img className="img-fluid diplomaORT" src="diplomas/diploma-ort.jpg" alt="imgDiplomaORT" />
            
            <button className="btn-proyectos" onClick={() => window.open('https://drive.google.com/file/d/1G5n0liGG-9xGWC0X-AXnfnOTFmDGC3u2/view?usp=sharing')}>Escolaridad completa</button>
          </div> 
        </div>
            
          
          
    </section>
    </>
    
  );
}

export default Formacion;