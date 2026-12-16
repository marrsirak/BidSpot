import React, { useEffect } from "react";
import { Caption, Title } from "../../router";
import { commonClassNameOfInput } from "../../components/common/Design";
import { UseRedirectLoggedOutUser } from "../../hooks/useRedirectLoggedOutUser";
import { useDispatch, useSelector } from "react-redux";
import { getuserProfile } from "../../redux/features/authSlice";

export const UserProfile = () => {
  UseRedirectLoggedOutUser("/login");

  const {user} = useSelector(state => state.auth)
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(getuserProfile());
  }, [dispatch]);

  return (
    <>
      <section className="shadow-s1 p-8 rounded-lg">
        <div className="profile flex items-center gap-8">
          <img src={user?.photo} alt="" className="w-24 h-24 rounded-full object-cover" />
          <div>
            <Title level={5} className="capitalize">
              {user?.name}
            </Title>
            <Caption>{user?.email}</Caption>
          </div>
        </div>
        <form>
          <div className="flex items-center gap-5 mt-10">
            <div className="w-full">
              <Caption className="mb-2">Full Name </Caption>
              <input type="search" defaultValue={user?.name} className={`capitalize ${commonClassNameOfInput}`} placeholder="Sunil" disabled/>
            </div>
          </div>
          <div className="flex items-center gap-5 mt-10">
            <div className="w-1/2">
              <Caption className="mb-2">Contact Number</Caption>
              <input type="search" defaultValue={user?.phoneNumber} className={commonClassNameOfInput} placeholder="Contact Number" disabled/>
            </div>
            <div className="w-1/2">
              <Caption className="mb-2">Email</Caption>
              <input type="search" defaultValue={user?.email} className={commonClassNameOfInput} placeholder="example@gmail.com" disabled />
            </div>
          </div>
          <div className="my-8">
            <Caption className="mb-2">Role</Caption>
            <input type="search" defaultValue={user?.role} className={commonClassNameOfInput} disabled/>
          </div>
          <div className="bg-gray-100 text-gray-800 p-4 rounded-lg">
            <p>You cannot update your details for security reasons.</p>
          </div>
        </form>
      </section>
    </>
  );
};
