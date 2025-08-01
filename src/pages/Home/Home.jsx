import Carousel from 'react-bootstrap/Carousel';
import { useNavigate } from 'react-router-dom';

export default function Home() {

  const navigate = useNavigate();
  function goToProducts() { navigate('/products');
  }

  return (
    <>
      <Carousel>
        <Carousel.Item>
          <div className="d-block w-100 bg-dark text-success p-5 text-center" style={{ height: '350px', fontSize: '2rem' }}>
            BEST QUALITY PRODUCTS AT OUR STORE
          </div>
          <Carousel.Caption>
            <h3 className="text-light">Why Choose Us?</h3>
            <ul className="list-unstyled text-light fs-5">
              <li>✔️ Premium materials</li>
              <li>✔️ Trendy products</li>
              <li>✔️ Available shipping across Egypt</li>
            </ul>
          </Carousel.Caption>
        </Carousel.Item>

        <Carousel.Item>
          <div className="d-block w-100 bg-dark text-white p-5 text-center" style={{ minHeight: '350px', fontSize: '2.5rem' }}>
            DISCOVER MORE OF OUR NEW COLLECTION
            <div className="mt-4">
              <button className="btn btn-light btn-lg mt-5" onClick={goToProducts}>
                VIEW PRODUCTS
              </button>
            </div>
          </div>
        </Carousel.Item>
      </Carousel>

      <div className="d-flex justify-content-center align-items-center" style={{ height: "30vh" }}>
        <button className="btn btn-success w-100 mx-5" onClick={goToProducts}>
          VIEW PRODUCTS
        </button>
      </div>
    </>
  );
}
