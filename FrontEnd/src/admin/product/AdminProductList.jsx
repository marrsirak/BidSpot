import { Loader, Title } from "../../router";
import { Table } from "../../components/Table";
import { UseRedirectLoggedOutUser } from "../../hooks/useRedirectLoggedOutUser";
import { useDispatch, useSelector } from "react-redux";
import { useEffect } from "react";
import { deleteProduct, getAllProduct, getAllProductOfUser } from "../../redux/features/productSlice";

export const AdminProductList = () => {
  UseRedirectLoggedOutUser("/")
  const dispatch = useDispatch()
  const { products, isLoading } = useSelector(state => state.product)

  useEffect(() => {
    dispatch(getAllProduct())
  }, [dispatch]);

  if (isLoading) {
    return <Loader />
  }
  if (products?.length === 0) {
    return (
      <div className="flex justify-center item-center h-auto w-auto">
        <h2 className="text-3xl text-gray-700">No Products Found!</h2>
      </div>
    );
  }
  const delProduct = async (id) => {
    await dispatch(deleteProduct(id));
    await dispatch(getAllProductOfUser());
  }
  return (
    <>
      <section className="shadow-s1 p-8 rounded-lg">
        <div className="flex justify-between">
          <Title level={5} className=" font-normal">
            Product Lists
          </Title>
        </div>
        <hr className="my-5" />
        <Table products={products} delProduct={delProduct} isAdmin={true}/>
      </section>
    </>
  );
};
