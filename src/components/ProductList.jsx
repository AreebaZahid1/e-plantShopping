import { useDispatch, useSelector } from "react-redux";
import { addToCart } from "../redux/CartSlice";
import plants from "../data/plants";

function ProductList() {
  const dispatch = useDispatch();

  const cartItems = useSelector(
    (state) => state.cart.items
  );

  const categories = [
    "Indoor Plants",
    "Flowering Plants",
    "Succulents",
  ];

  const isAdded = (id) => {
    return cartItems.some(
      (item) => item.id === id
    );
  };

  return (
    <main className="products-page">
      <div className="products-header">
        <span>OUR COLLECTION</span>

        <h1>Beautiful Plants for Your Home</h1>

        <p>
          Explore our collection of beautiful plants
          and bring a little more nature into your life.
        </p>
      </div>

      {categories.map((category) => {
        const categoryPlants = plants.filter(
          (plant) =>
            plant.category === category
        );

        return (
          <section
            className="category-section"
            key={category}
          >
            <h2>{category}</h2>

            <div className="product-grid">
              {categoryPlants.map((plant) => (
                <div
                  className="product-card"
                  key={plant.id}
                >
                  <img
                    src={plant.image}
                    alt={plant.name}
                    className="product-image"
                    onError={(e) => {
                      e.currentTarget.src =
                        "https://placehold.co/600x450/e8f5e9/2e7d32?text=Plant";
                    }}
                  />

                  <div className="product-details">
                    <h3>{plant.name}</h3>

                    <p>{plant.description}</p>

                    <div className="product-footer">
                      <strong>
                        ${plant.price.toFixed(2)}
                      </strong>

                      <button
                        onClick={() =>
                          dispatch(addToCart(plant))
                        }
                        disabled={isAdded(plant.id)}
                      >
                        {isAdded(plant.id)
                          ? "Added ✓"
                          : "Add to Cart"}
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        );
      })}
    </main>
  );
}

export default ProductList;