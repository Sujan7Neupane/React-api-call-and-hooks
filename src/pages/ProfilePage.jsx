import React, { useContext } from "react";
import { useParams } from "react-router";
import { AuthContext } from "../context/AuthContext";

const ProfilePage = () => {
  // const { user } = useContext(AuthContext);
  // const { id } = useParams();

  // console.log(user);

  // if (id) {
  //   return <h1>Viewing profile of user: {id}</h1>;
  // }

  return <div>{/* <h1>{user?.name}</h1> */}</div>;
};

export default ProfilePage;

// TODO: useNavigate hook
