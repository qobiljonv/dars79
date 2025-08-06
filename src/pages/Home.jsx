import { Fragment } from "react/jsx-runtime";
import { useCollection } from "../hooks/useCollection";

function Home() {
  const { data: users } = useCollection("users");

  if (!users) {
    return <h1 className="text-4xl">Loding...</h1>;
  }

  return (
    <>
      <div>
        <div>Home</div>
        <div className="dropdown dropdown-bottom">
          <div tabIndex={0} role="button" className="btn m-1">
            Online ⬇️
          </div>

          <ul
            tabIndex={0}
            className="dropdown-content menu bg-base-100 rounded-box z-1 w-15 p-2 shadow-sm ml-auto"
          >
            {users &&
              users.map((user) => {
                return (
                  <li key={user.id}>
                    {user.online && (
                      <div className="avatar avatar-online">
                        <div className="w-8 rounded-full">
                          <img src={user.photoURL} />
                        </div>
                      </div>
                    )}
                    {!user.online && (
                      <div className="avatar avatar-offline">
                        <div className="w-8 rounded-full">
                          <img src={user.photoURL} />
                        </div>
                      </div>
                    )}
                  </li>
                );
              })}
          </ul>
        </div>
      </div>
    </>
  );
}

export default Home;
