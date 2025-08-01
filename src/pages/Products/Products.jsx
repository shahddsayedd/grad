import React, { useEffect } from "react";
import { useNavigate } from 'react-router-dom';
import { useProductStore } from "../../services/api";
import { useParams } from 'react-router-dom';




export default function Products() {
  const products = useProductStore((state) => state.products);
  const getProducts = useProductStore((state) => state.getProducts);
  const loading = useProductStore((state) => state.loading);
  const error = useProductStore((state) => state.error);
  const navigate = useNavigate();

  useEffect(() => {
    getProducts();
  }, []);

  return (
    <div className="container">
      <div className="row">
        {loading ? ( <p>Loading...</p>):error ? (<p className="text-danger">{error}</p>) : 
        (products.map((prod) => <Item prod={prod} key={prod.id} />)
        )}
      </div>
    </div>
  );
}

function Item({ prod }) {
  const navigate = useNavigate();
  return (
    <div className="col-md-3 ">
      <div className="card h-100">
        <img src={prod.image} className="card-img-top p-3 object-fit-contain" alt={prod.title} height={200}/>

        <div className="card-body d-flex flex-column">
          <h5 className="card-title fs-6">{prod.title}</h5>
          <p className="card-text fw-bold">${prod.price}</p>
          <div className="mt-auto gap-2">
            <button className="btn btn-success btn-sm my-3"
           onClick={() => window.alert("added to cart")} >Add to Cart</button>
            <button
  className="btn btn-primary btn-sm"
  onClick={() => navigate(`/Productsd/${prod.id}`)} 
>
  View Details
</button>

          </div>
        </div>
      </div>
    </div>
  );
}





