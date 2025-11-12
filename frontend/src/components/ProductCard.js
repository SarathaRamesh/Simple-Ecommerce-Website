import { Link } from 'react-router-dom';
function getProductImage(product) {
  if (!product.images || product.images.length === 0) {
    return process.env.PUBLIC_URL +'/images/no-image.jpg'; // fallback image
  }
  // Use backend URL to serve images
  return process.env.PUBLIC_URL + product.images[0].image;
}
export default function ProductCard({ product }) {
  // Defensive check in case the product has no image
 const imageSrc = getProductImage(product);

  return (
    <div className="col-sm-12 col-md-6 col-lg-3 my-3">
      <div className="card p-3 rounded">
        <img
          className="card-img-top mx-auto"
          src={imageSrc}
          alt={product.name}
          style={{ height: '200px', objectFit: 'contain' }}
        />

        <div className="card-body d-flex flex-column">
          <h5 className="card-title">
            <Link to={`/product/${product._id}`}>{product.name}</Link>
          </h5>

          <div className="ratings mt-auto">
            <div className="rating-outer">
              <div
                className="rating-inner"
                style={{ width: `${(product.ratings / 5) * 100}%` }}
              ></div>
            </div>
          </div>

          <p className="card-text">${product.price}</p>

          <Link
            to={`/product/${product._id}`}
            id="view_btn"
            className="btn btn-block"
          >
            View Details
          </Link>
        </div>
      </div>
    </div>
  );
}
