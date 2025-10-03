import React from "react";
import SideBar from "../components/layout/SideBar";

export default function Dashboard() {
  return (
    <SideBar>
      <h1 className="text-2xl font-bold">Dashboard</h1>
      <p>Welcome to the admin dashboard!</p>
    </SideBar>
  );
}
