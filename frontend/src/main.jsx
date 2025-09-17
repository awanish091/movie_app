import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import store from "./redux/store.js";
import { Provider } from "react-redux";
import {
  Route,
  RouterProvider,
  createRoutesFromElements,
} from "react-router-dom";
import { createBrowserRouter } from "react-router";


//auth

//restricted
import Home from "./pages/home.jsx";

// createBrowserRouter: This function creates a router that uses the HTML5 history API to keep your app's UI in sync with the URL. It allows your app to handle navigation and routing using the browser's built-in history features.
const router = createBrowserRouter(
  // createRoutesFromElement: This function creates route objects from React elements. It helps you define your app's routes in a more declarative way using JSX.

  // Route: This component defines a path in your app and specifies which component should be rendered when the user navigates to that path.
  createRoutesFromElements(
    <Route path="/" element={<App />}>
      {/* // Route: This component defines a path in your app and specifies which component should be rendered when the user navigates to that path. in this case it is going to be Home.jsx */}
      <Route index={true} path="/" element={<Home />} />
    </Route>
  )
);

createRoot(document.getElementById("root")).render(
  // Provider: This component makes the Redux store available to your entire app. It ensures that any component in your app can access the store and its state.
  <Provider store={store}>
    {/* // RouterProvider: This component provides the router to your app, enabling it to handle navigation and routing. It ensures that your app can respond to changes in the URL and display the appropriate components. */}
    <RouterProvider router={router} />
  </Provider>
);
