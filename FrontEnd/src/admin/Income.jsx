import { useEffect } from "react";
import { UseRedirectLoggedOutUser } from "../hooks/useRedirectLoggedOutUser";
import { Title } from "../router";
import { CgDollar } from "react-icons/cg";
import { useDispatch, useSelector } from "react-redux";
import { getIncome } from "../redux/features/authSlice";

export const Income = () => {
  UseRedirectLoggedOutUser("/login");
  const { income } = useSelector((state) => state.auth);
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(getIncome());
  }, [dispatch]);
  //Some change on the frontend
  return (
    <>
      <section>
        <div className="shadow-s1 p-8 rounded-lg  mb-12">
          <Title level={5} className=" font-normal">
            Commission Income
          </Title>

          <div className="shadow-s3 py-16 my-16 border border-black bg-white p-8 flex items-center text-center justify-center gap-5 flex-col rounded-xl">
            <CgDollar size={80} className="text-black" />
            <div>
              <Title level={1}>${income?.commissionBalance.toFixed(2)}</Title>
              <Title>Total Income</Title>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
