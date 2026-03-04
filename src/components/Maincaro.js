import React from 'react'
import Carousel from 'react-bootstrap/Carousel';

function Maincaro() {
  return (
    <Carousel>
      <Carousel.Item>
        <img
          className="d-block w-100"
          src="https://media.psg.fr/image/upload/c_fill,ar_16:9,w_1921,g_auto/f_avif/q_90/v1/jpg_22_skppvm?_a=BAVMn6B00"
          alt="First slide"
        />
        <Carousel.Caption>
          <h3>Stats
&
Facts :
Retour
sur
la
victoire
face
au
Havre !</h3>
          <p>Nulla vitae elit libero, a pharetra augue mollis interdum.</p>
        </Carousel.Caption>
      </Carousel.Item>

      <Carousel.Item>
        <img
          className="d-block w-100"
          src="https://english.ahram.org.eg/Media/News/2025/6/1/2025-638843335250685688-68.jpg"
          alt="Second slide"
        />
        <Carousel.Caption>
          <h3>Stats
&
Facts :
Retour
sur
la
victoire
face
au
Havre !</h3>
          <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
        </Carousel.Caption>
      </Carousel.Item>

      <Carousel.Item>
        <img
          className="d-block w-100"
          src="https://english.ahram.org.eg/Media/News/2025/6/1/2025-638843339019826896-982.jpg"
          alt="Third slide"
        />
        <Carousel.Caption>
          <h3>Stats
&
Facts :
Retour
sur
la
victoire
face
au
Havre !</h3>
          <p>
            Praesent commodo cursus magna, vel scelerisque nisl consectetur.
          </p>
        </Carousel.Caption>
      </Carousel.Item>
    </Carousel>
  )
}

export default Maincaro