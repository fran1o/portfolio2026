import React, { useState } from 'react';
import Carousel from 'react-bootstrap/Carousel';
import styles from '../slider/Slider.module.css';


function Slider(){

  const diplomas = [{
    src: "/diplomas/diploma-python.jpeg",
    nombre: "Python",
    estado: "Finalizado - 2022",
    icon: "/libro.svg"
  },
  {
    src: "/diplomas/diploma-reacts.png",
    nombre: "React",
    estado: "Finalizado - 2022",
    icon: "/libro.svg"
  },
  {
    src: "/diplomas/diploma-javascript.png",
    nombre: "JavaScript",
    estado: "Finalizado - 2021",
    icon: "/libro.svg"
  },
  {
    src: "/diplomas/diploma-desarrolloweb.png",
    nombre: "Desarrollo Web",
    estado: "Finalizado - 2021",
    icon: "/libro.svg"
  }];

  return (
    <>
    <Carousel className="container col-12 col-md-6 mb-5">
      <Carousel.Item>
        <img className={styles.img} src={diplomas[0].src} alt={diplomas[0].nombre} />
        <Carousel.Caption>
          <p>{diplomas[0].estado}</p>
        </Carousel.Caption>
      </Carousel.Item>
      <Carousel.Item>
        <img className={styles.img} src={diplomas[1].src} alt={diplomas[1].nombre} />
        <Carousel.Caption>
          <p>{diplomas[1].estado}</p>
        </Carousel.Caption>
      </Carousel.Item>
      <Carousel.Item>
        <img className={styles.img} src={diplomas[2].src} alt={diplomas[2].nombre} />
        <Carousel.Caption>
          <p>{diplomas[2].estado}</p>
        </Carousel.Caption>
      </Carousel.Item>
      <Carousel.Item>
        <img className={styles.img} src={diplomas[2].src} alt={diplomas[2].nombre} />
        <Carousel.Caption>
          <p>{diplomas[3].estado}</p>
        </Carousel.Caption>
      </Carousel.Item>
    </Carousel>
    
    
    </>
  )
}

export default Slider;

