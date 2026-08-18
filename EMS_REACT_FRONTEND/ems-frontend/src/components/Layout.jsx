//outlet is used to render a child route

import { Outlet } from "react-router-dom";
import Navbar from "./Navbar";
//in this layout we will display nav bar and also the protected child components using <outlet/>
function Layout() {
  return (
    //  fragment
    <>
      <Navbar />
      <div className="container mt-4">
        {/* will display child component */}
        <Outlet />
      </div>
    </>
  );
}

export default Layout;
