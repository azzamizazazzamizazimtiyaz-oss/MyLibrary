import { NavLink } from "react-router-dom";

function Navbar({ favorites = [] }) {
  const links = [
    { name: "Dashboard", path: "/" },
    { name: "Explore", path: "/explore" },
    { name: "Manage", path: "/manage" },
    { name: "Favorite ⭐", path: "/favorite" },
    { name: "About", path: "/about" },
  ];

  return (
    <nav className="bg-white shadow-md px-6 py-4">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <h1 className="text-2xl font-bold text-blue-600">
          MyLibrary
        </h1>

        <div className="flex gap-6">
          {links.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              className={({ isActive }) =>
                isActive
                  ? "text-blue-600 font-bold"
                  : "text-gray-600 hover:text-blue-600"
              }
            >
              {link.name}
            </NavLink>
          ))}
        </div>
      </div>
    </nav>
  );
}

export default Navbar;