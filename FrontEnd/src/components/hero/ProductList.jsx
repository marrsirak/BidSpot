import { Container, Heading } from "../../router";
import { ProductCard } from "../cards/ProductCard";

export const ProductList = ({ products }) => {
  // Filter the products to only include verified, not sold out, and not closed
  const filteredProducts = products?.filter((item) => 
    item?.isVerify === true && 
    item?.isSoldout !== true && 
    item?.isClosed !== true
  );

  return (
    <>
      <section className="product-home">
        <Container>
          <Heading
            title="Live Auctions"
            subtitle={<span className="!text-black">{`Explore on the world's best & largest Bidding marketplace with our beautiful Bidding products. We want to be a part of your smile, success, and future growth.`}</span>}
          />

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 my-8">
            {filteredProducts?.slice(0, 12)?.map((item, index) => (
              <ProductCard item={item} key={index + 1} />
            ))}
          </div>
        </Container>
      </section>
    </>
  );
};
