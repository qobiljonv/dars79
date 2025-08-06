import { useSelector } from "react-redux";
import { useLogout } from "../hooks/useLogout";

function Navbar() {
  const { isPending, logout } = useLogout();
  const { user } = useSelector((store) => store.user);
  return (
    <>
      <section className="p-5">
        <div className="border-2 flex py-6 px-3  rounded-2xl justify-between">
          <div className="flex items-center gap-3">
            <img
              className="rounded-[50%] ml-4"
              src={user.photoURL}
              alt="Qobiljon"
              width={30}
              height={30}
            />
            <h1 className="font-bold">{user.displayName}</h1>
          </div>
          <div>
            {" "}
            {!isPending && (
              <button onClick={logout} className="btn btn-accent">
                Logout
              </button>
            )}
            {isPending && (
              <button
                onClick={logout}
                className="btn btn-ghost disabled"
                disabled
              >
                Logout
              </button>
            )}
          </div>
        </div>
      </section>
    </>
  );
}

export default Navbar;
