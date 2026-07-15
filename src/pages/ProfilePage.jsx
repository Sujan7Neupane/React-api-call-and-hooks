import React from "react";
import { useParams } from "react-router";

const ProfilePage = () => {
  const { id } = useParams();

  //   console.log(id);

  if (id) {
    return <h1>Viewing profile of user: {id}</h1>;
  }

  return <h1>My Profile</h1>;
};

export default ProfilePage;

// TODO: useNavigate hook
