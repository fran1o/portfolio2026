import Card from 'react-bootstrap/Card';
import ListGroup from 'react-bootstrap/ListGroup';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import Container from 'react-bootstrap/Container';
import '../css/Proyectos.css';
import Collapse from 'react-bootstrap/Collapse';
import Button from 'react-bootstrap/Button'
import { useState } from 'react';


function Proyectos () {

  const [proyectoAbierto, setProyectoAbierto] = useState("api-cliente");

  return (
    <>

    <div className="container">
      <h2 className='text-center mt-4 texto-blanco d-block d-md-none'>Proyectos</h2>
      <div className="d-flex justify-content-center">
    <Navbar className='navbar-proyectos' data-bs-theme="dark">
            
            <Container>
              
              <Nav className="me-auto d-flex gap-1 gap-sm-2">
                <Navbar.Brand className='text-center p-2 d-none d-md-block'>Proyectos:</Navbar.Brand>
                <Button className='botones-navbar' onClick={() => setProyectoAbierto( proyectoAbierto === "babytraker" ? null : "babytraker")}>
                  BabyTraker
                </Button>
                <Button className='botones-navbar' onClick={() => setProyectoAbierto( proyectoAbierto === "api-cliente" ? null : "api-cliente")}>
                  API + Cliente
                </Button>
                <Button className='botones-navbar' onClick={() => setProyectoAbierto( proyectoAbierto === "delivery" ? null : "delivery")}>
                  Delivery
                </Button>
                <Button className='botones-navbar' onClick={() => setProyectoAbierto( proyectoAbierto === "web" ? null : "web")}>
                  Diseños Web
                </Button>
                <Button className='botones-navbar' onClick={() => setProyectoAbierto( proyectoAbierto === "springboot" ? null : "springboot")}>
                  Springboot
                </Button>
              </Nav>
            </Container>
        </Navbar>
    </div>
    </div>

    <Collapse in={proyectoAbierto === "api-cliente"}>
        <div>
          <Card className="card-sistema my-4">
          <Card.Body>

            <div className="text-center mb-4">
              <h3 className='texto-blanco'>📦 Sistema de Gestión de Depósito</h3>
              <p className='texto-blanco'>
                Sistema compuesto por una API REST desarrollada en ASP.NET Core
                y un cliente web ASP.NET MVC para la gestión de artículos y
                movimientos de un depósito de papelería.
              </p>

              <div className="d-flex justify-content-center gap-2 flex-wrap">
                <span className="badge bg-secondary">ASP.NET Core</span>
                <span className="badge bg-secondary">ASP.NET MVC</span>
                <span className="badge bg-secondary">JWT</span>
                <span className="badge bg-secondary">Entity Framework</span>
                <span className="badge bg-secondary">Swagger</span>
              </div>
            </div>

            <div className="row justify-content-center">

              <div className="col-md-5 mt-2">
                <Card className="card-proyectos h-100 align-items-center pt-5">
                  <Card.Img className='img-api-cliente img-fluid' variant="top" src="proyectos/fotoapi.png"
                  />

                  <Card.Body className="text-center">
                    <Card.Title>🔌 API REST</Card.Title>

                    <Card.Text>
                      Backend desarrollado en ASP.NET Core con JWT,
                      Entity Framework y documentación Swagger.
                    </Card.Text>

                    <button
                      className="btn-proyectos"
                      onClick={() =>
                        window.open(
                          "https://github.com/fran1o/DepositoPapeleriaApi"
                        )
                      }
                    >
                      GitHub API
                    </button>
                  </Card.Body>
                </Card>
              </div>

              <div className="col-md-5 mt-2">
                <Card className="card-proyectos h-100 align-items-center pt-5">
                  <Card.Img className='img-api-cliente img-fluid'
                    variant="top"
                    src="proyectos/clientefoto.png"
                  />

                  <Card.Body className="text-center">
                    <Card.Title>🖥️ Cliente Web</Card.Title>

                    <Card.Text>
                      Aplicación ASP.NET MVC que consume la API
                      mediante servicios HTTP y vistas Razor.
                    </Card.Text>

                    <button
                      className="btn-proyectos"
                      onClick={() =>
                        window.open(
                          "https://github.com/fran1o/ClienteDepositoApi"
                        )
                      }
                    >
                      GitHub Cliente
                    </button>
                  </Card.Body>
                </Card>
              </div>

            </div>

          </Card.Body>
        </Card>
        </div>
    </Collapse>

    <Collapse in={proyectoAbierto === "delivery"}>
    <div className='row justify-content-center '>
      <Card  className="card-proyectos my-3 col-lg-4">
        <Card.Img variant="top" src="proyectos/deliverypepote.png" className="img-fluid p-2 img-pepote" alt="delivery" />
        <Card.Body className='text-center'>
            <Card.Title>Delivery Pepote</Card.Title>
            <Card.Text>
              Aplicación web para la gestión de pedidos y repartidores desarrollada con React y Firebase.
              Permite registrar pedidos, administrar repartidores, registrar el efectivo con el que sale cada repartidor, visualizar los pedidos asignados, consultar pedidos del dia y analizar la facturación total generada por el negocio.
              Este proyecto fue desarrollado para una pizzería real con el objetivo de optimizar la gestión operativa y centralizar la información en una única plataforma.
            </Card.Text>
            <div className="d-flex justify-content-center gap-2 flex-wrap">
                <span className="badge bg-secondary">React</span>
                <span className="badge bg-secondary">Firebase Firestore</span>
                <span className="badge bg-secondary">Javascript</span>
                <span className="badge bg-secondary">React router</span>
              </div>
            <button className="btn-proyectos" onClick={() => window.open('https://fran1o.github.io/Proyecto-Delivery/')}>Ver demo</button>
        </Card.Body>
        </Card>
    </div>
    </Collapse>

    <Collapse in={proyectoAbierto === "babytraker"}>
      <div className="row justify-content-center">
        <Card className="card-proyectos my-3 col-lg-4 ">
        
        <Card.Img variant="top" src="proyectos/babytraker.png" className=" img-fluid  img-babytraker" alt="babytraker" />
        <Card.Body className='text-center'>
            <Card.Title>BabyTraker</Card.Title>
            <Card.Text>
              Aplicación de seguimiento de bebés desarrollada con React, Vite, Redux, React Router y Bootstrap. La aplicación permite a los usuarios registrar eventos que el bebé completa durante el día, actualizar estadísticas y métricas en tiempo real, y proporcionar varias funcionalidades incluyendo el registro de usuarios, inicio de sesión, cierre de sesión, gestión de eventos y análisis estadístico.
            </Card.Text>
             <ListGroup variant="flush">
              <ListGroup.Item className='card-lista'>Login user: baby18</ListGroup.Item>
              <ListGroup.Item className='card-lista'>Login password: baby18</ListGroup.Item>
            </ListGroup>
            <div className="d-flex mt-4 justify-content-center gap-2 flex-wrap">
                <span className="badge bg-secondary">React</span>
                <span className="badge bg-secondary">Vite</span>
                <span className="badge bg-secondary">Redux</span>
                <span className="badge bg-secondary">Axios</span>
                
              </div>
            <button className="btn-proyectos" onClick={() => window.open('https://fran1o.github.io/BabyTracker/')}>Ver demo</button>
        </Card.Body>
        </Card>           
      </div>
    </Collapse>
    <Collapse in={proyectoAbierto === "web"}>
      <div className="row justify-content-center gap-3">
        <Card className="card-sistema my-4">
            <Card.Body>

              <div className="text-center mb-4">
                <h3 className='texto-blanco'>Diseños de interfaz web</h3>
                <div className="d-flex justify-content-center gap-2 flex-wrap">
                  <span className="badge bg-secondary">HTML</span>
                  <span className="badge bg-secondary">CSS</span>
                  <span className="badge bg-secondary">Bootstrap</span>
                </div>
              </div>

              <div className="row justify-content-center">

                <div className="col-md-5 mt-2">
                  <Card className="card-proyectos h-100 align-items-center pt-5">
                    <Card.Img className='img-fluid img-zara' variant="top" src="proyectos/zara.png"
                    />

                    <Card.Body className="text-center">
                      <Card.Title>ZARA</Card.Title>

                      <button
                        className="btn-proyectos"
                        onClick={() => window.open('https://fran1o.github.io/ZARA/')}>
                        Ver demo
                      </button>
                    </Card.Body>
                  </Card>
                </div>

                <div className="col-md-5 mt-2">
                  <Card className="card-proyectos h-100 align-items-center pt-5">
                    <Card.Img className='img-fluid img-mvdmusic'
                      variant="top"
                      src="proyectos/mvdmusic.png"
                    />

                    <Card.Body className="text-center">
                      <Card.Title>MVD Music</Card.Title>

                      <button className="btn-proyectos" onClick={() => window.open('https://fran1o.github.io/MVDMUSIC/')}>Ver demo</button>
                    </Card.Body>
                  </Card>
                </div>

              </div>
            </Card.Body>
        </Card>
      </div>
    </Collapse>
    <Collapse in={proyectoAbierto === "springboot"}>
        <div>
          <Card className="card-sistema my-4">
          <Card.Body>

            <div className="text-center mb-4">
              <h3 className='texto-blanco'>🚦Sistema de Gestión de Peajes en ruta</h3>
              <p className='texto-blanco'>
              
                Plataforma de gestión de peajes en ruta desarrollada en Java con Spring Boot, con arquitectura basada en patrones de diseño y eventos en tiempo real, que simula la operación del sistema con administración por roles, dos tipos de login (administrador y propietario) y actualización automática del estado de los usuarios.
              <br />
              El proyecto puede descargarse y ejecutarse localmente utilizando Maven para su prueba.
              </p>


              <div className="d-flex justify-content-center gap-2 flex-wrap">
                <span className="badge bg-secondary">Java 21</span>
                <span className="badge bg-secondary">Spring Boot</span>
                <span className="badge bg-secondary">Spring Web</span>
                <span className="badge bg-secondary">Maven</span>
                <span className="badge bg-secondary">Arquitectura en capas</span>
                <span className="badge bg-secondary">Patrones de diseño (MVC, Facade, Observer, State)</span>
                <span className="badge bg-secondary">POO</span>
              </div>
            </div>

            <div className="row justify-content-center">

              <div className="col-md-5">
                <Card className="card-proyectos h-100 align-items-center pt-5">
                  <Card.Img className='img-peajes img-fluid' variant="top" src="proyectos/peajesadmin.png"
                  />

                  <Card.Body className="text-center">
                    <Card.Title>ADMINISTRADOR</Card.Title>
                    <ListGroup variant="flush">
                      <ListGroup.Item className='card-lista'>Login user: 12345678</ListGroup.Item>
                      <ListGroup.Item className='card-lista'>Login password: admin.123</ListGroup.Item>
                    </ListGroup>
                    <button className="btn-proyectos" onClick={() => window.open('https://github.com/fran1o/Peajes-Springboot-2025')}>Ver github</button>
                  </Card.Body>
                </Card>
              </div>

              <div className="col-md-5">
                <Card className="card-proyectos h-100 align-items-center pt-5">
                  <Card.Img className='img-peajes img-fluid'
                    variant="top"
                    src="proyectos/peajespropietario.png"
                  />

                  <Card.Body className="text-center">
                    <Card.Title>PROPIETARIO</Card.Title>

                    <ListGroup variant="flush">
                      <ListGroup.Item className='card-lista'>Login user: 23456789</ListGroup.Item>
                      <ListGroup.Item className='card-lista'>Login password: prop.123</ListGroup.Item>
                    </ListGroup>
                    <button className="btn-proyectos" onClick={() => window.open('https://github.com/fran1o/Peajes-Springboot-2025')}>Ver github</button>
                  </Card.Body>
                </Card>
              </div>

            </div>

          </Card.Body>
        </Card>
        </div>
    </Collapse>
    </>
    
  )
}

export default Proyectos;