import { useClerk, useUser, UserButton } from "@clerk/clerk-react";
import { Link } from "react-router-dom";

const Navbar = () => {
  const { openSignIn } = useClerk();
  const { user } = useUser();

  return (
    <div className="flex shadow py-5 px-10 items-center justify-between">
      <div className="logo text-2xl text-neutral-800">HireMe</div>
      {user ? (
        <div className="flex gap-5 items-center">
          <Link to={"/application"}>Applied Jobs</Link>
          <p>|</p>
          <UserButton />
        </div>
      ) : (
        <button
          onClick={openSignIn}
          className="loginBtn bg-blue-500 text-white px-6 py-2 rounded cursor-pointer"
        >
          Login
        </button>
      )}
    </div>
  );
};

export default Navbar;
