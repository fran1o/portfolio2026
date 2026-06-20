
import 'bootstrap/dist/css/bootstrap.min.css';
import Cv from '../src/components/Cv.jsx';
import Slider from '../src/components/slider/Slider.jsx';
import Icon from '/libro.svg';
import Proyectos from './components/Proyectos.jsx';
import Portada from './components/Portada.jsx';
import Formacion from './components/Formacion.jsx';
import PortadaDiplomas from './components/PortadaDiplomas.jsx';
import Footer from './components/Footer.jsx';

function App() {

  

return (   
    <>
      <section style={{background: "radial-gradient(circle, #5a5959, #000)"}}>
        <Portada />
        <Cv />
        <Proyectos />
        <PortadaDiplomas />
        <Formacion />
        <Slider />
        <Footer />
        
      </section>
    </>
  )
}

export default App
