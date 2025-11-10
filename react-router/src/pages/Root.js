import { Outlet } from "react-router-dom";
import MainNavigation from "../components/MainNavigation";
import classes from "./Root.module.css";
function RootLayout() {
  return (
    <>
      <MainNavigation />
      {/* Outlet is the marker/place where the child routes are rendered */}
      <main className={classes.content}>
        <Outlet />
      </main>
    </>
  );
}

export default RootLayout;
