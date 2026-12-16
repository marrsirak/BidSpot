import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getAllProduct } from "../redux/features/productSlice";
import { getAllCategory } from "../redux/features/categorySlice";
import { Container } from "../components/common/Design";
import Filter from "./admin/Filter";
import { ProductCard } from "./cards/ProductCard";

const Listing = () => {
  const dispatch = useDispatch();
  const { products, loading, error } = useSelector((state) => state.product);
  const { categorys } = useSelector((state) => state.category);

  // Filter state
  const [filterState, setFilterState] = useState({
    category: "",
    priceRange: [0, 100000],
    liveFilter: "all", // New live filter state
  });  

  // Fetch data
  useEffect(() => {
    dispatch(getAllProduct());
    dispatch(getAllCategory());
  }, [dispatch]);

  // Filter logic
  const filteredProducts = (products || []).filter((item) => {
    // Category filter
    const matchesCategory = filterState.category === "" || item.category === filterState.category;
  
    // Price filter
    const matchesPrice =
      item.price >= filterState.priceRange[0] &&
      item.price <= filterState.priceRange[1];
  
    // Live products filter based on liveFilter state
    let matchesLive = true;
    switch (filterState.liveFilter) {
      case "closed-false":
        matchesLive = item.isClosed === false;
        break;
      case "closed-true":
        matchesLive = item.isClosed === true;
        break;
      case "soldout-false":
        matchesLive = item.isSoldout === false;
        break;
      case "soldout-true":
        matchesLive = item.isSoldout === true;
        break;
      case "closed-soldout-true":
        matchesLive = item.isClosed === true && item.isSoldout === true;
        break;
      case "closed-soldout-false":
        matchesLive = item.isClosed === false && item.isSoldout === false;
        break;
      default:
        matchesLive = true;
    }
  
    return matchesCategory && matchesPrice && matchesLive;
  });
  

  return (
    <div className="mt-32">
      <Container className="flex">
        {/* Filter Sidebar */}
        <div className="sticky top-0 h-[80vh] w-[25%] border-2 border-black py-8 p-5 rounded-lg">
          <Filter
            filterState={filterState}
            onFilterChange={setFilterState}
            categories={categorys || []}
          />
        </div>

        {/* Product List */}
        <div className="w-[75%] px-5 ml-10 rounded-lg overflow-y-auto">
          {loading && <p>Loading...</p>}
          {error && <p>Error: {error}</p>}
          {filteredProducts.length === 0 && !loading && !error && (
            <p>No products found.</p>
          )}

          <section className="product-home">
            <Container>
              <div className="heading">
                <h1>All Auction Listings</h1>
                <p className="!text-black">
                  Explore our marketplace...
                </p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 my-8">
                {filteredProducts.slice(0, 12).map((item) => (
                  <ProductCard item={item} key={item._id} />
                ))}
              </div>
            </Container>
          </section>
        </div>
      </Container>
    </div>
  );
};

export default Listing;


