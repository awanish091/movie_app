## packages required for frontend

    npm i react-icons react-redux @reduxjs/toolkit react-router react-router-dom react-slick react-toastify slick-carousel

## to setup frontend for backend

### steps

    1 go to vite.config.js
        under export default below plugins define a new parameter named server
            server:{
                proxy:{
                    "/api/": "http://localhost:3000",
                    "/uploads/":"http://localhost:3000",

                }
            }

1:39:20
inside Auth => we will be creating Navigation.jsx
=> rafce

        import React from 'react'
        const Navigation = () => {
            return (
                <div>Navigation</div>
            )
        }

        export default Navigation

1:39:36
go to => app.jsx
=> importing navigation
import Navigation from "./pages/auth/Navigation.jsx";

    and pasting it under tost container

---

1:40:00 => now we have to design that navigation

```jsx
import { useState } from "react";
import {
  AiOutlineHome,
  AiOutlineLogin,
  AiOutlineUserAdd,
} from "react-icons/ai";
import { MdOutlineLocalMovies } from "react-icons/md";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { useLoginMutation } from "../../redux/api/users";
import { logout } from "../../redux/features/auth/authSlice";
```

---

    // below const Navigation

---

```jsx
const { userInfo } = useSelector((state) => state.auth);
const [dropdown, setDropdown] = useState(false);

const toggleDropdown = () => {
  setDropdown(!dropdown);
};

const dispatch = useDispatch();
const navigate = useNavigate();

// we will be using our own hook  useLoginMutation
const [logoutApiCall] = useLoginMutation();
```

---

    return <div>Navigation</div>; => nevigation will be removed

    return <div></div>;

---

1:42:48 => making ui under return in navigation.jsx

```jsx
return (
  <div className="fixed bottom-10 left-[30rem] transform translate-x-1/2 translate-y-1/2 z-50 bg-[#0f0f0f] border w-[30%] px-[4rem] rounded">
    <section className="flex justify-between items-center">
      {/* section 1 */}
      <div className="flex justify-center items-center mb-[2rem]">
        <Link
          to="/"
          className="flex items-center transition-transform transform hover:translate-x-2"
        >
          <AiOutlineHome className="mr-2 mt-[3rem]" size={26} />
          <span className="hidden nav-item-name mt-[3rem]">Home</span>
        </Link>
        <Link
          to="/movies"
          className="flex items-center transition-transform transform hover:translate-x-2 ml-[1rem]"
        >
          <MdOutlineLocalMovies className="mr-2 mt-[3rem]" size={26} />
          <span className="hidden nav-item-name mt-[3rem]">SHOP</span>
        </Link>
      </div>
      {/* section 2 */}
      <div className="relative">
        <button
          onClick={toggleDropdown}
          className="text-gray-800 focus:outline-none"
        >
          {userInfo ? (
            <span className="text-white">{userInfo.username}</span>
          ) : (
            <></>
          )}
          {userInfo && (
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className={`h-4 w-4 ml-1 ${
                dropdownOpen ? "transform rotate-180" : ""
              }`}
              fill="none"
              viewBox="0 0 24 24"
              stroke="white"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M5 15l7-7 7-7-7"
              />
            </svg>
          )}
        </button>
        {dropdown && userInfo && (
          <ul
            className={`absolute right-0 mt-2 mr-14 w-[10rem] space-y-2 bg-white text-gray-600 ${
              !userInfo.isAdmin ? "-top-20" : "-top-24"
            }`}
          >
            {userInfo.isAdmin && (
              <>
                <li>
                  <Link
                    to="/admin/movies/dashboard"
                    className="block px-4 py-2 hover:bg-gray-100"
                  >
                    Dashboard
                  </Link>
                </li>
              </>
            )}
            <li>
              <Link to="/profile" className="block px-4 py-2 hover:bg-grey-100">
                Profile
              </Link>
            </li>

            <li>
              <button
                onClick={logoutHandler}
                className="block w-full px-4 py-2 text-left hover:bg-gray-100"
              >
                {" "}
                Logout
              </button>
            </li>
          </ul>
        )}
        {!userInfo && (
          <ul className="flex">
            <li>
              <Link
                to="/login"
                className="flex items-center mt-5 transition-transform transform hover:translate-x-2 mb-[2rem]"
              >
                <AiOutlineLogin className="mr-2 mt-[4px]" size={26} />
                <span className="hidden nav-item-name">Login</span>
              </Link>
            </li>
            <li>
              <Link
                to="/register"
                className="flex items-center mt-5 transition-transform transform hover:translate-x-2 ml-[1rem]"
              >
                <AiOutlineUserAdd size={26} />
                <span className="hidden nav-item-name">Register</span>
              </Link>
            </li>
          </ul>
        )}
      </div>
      <div className="flex justify-center items-center mb-[2rem]"></div>
    </section>
  </div>
);
```

---

1:53:54
go to main.jsx

```

```
