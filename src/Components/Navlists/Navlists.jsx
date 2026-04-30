import React from "react";
import { NavLink } from "react-router";
const navLists = [
  {
    path: "/",
    title: "Home",
  },
  {
    path: "/uslug",
    title: "Uslug",
  },
 
];
export default function Navlists() {
  return (
    <>
      {navLists.map((navList) => (
        <NavLink
          style={({ isActive }) => ({
            fontWeight: isActive ? "bold" : "normal",
            color: isActive ? "#167FFE" : "black",
            textDecoration: isActive ? "underline" : "none",
            textUnderlineOffset: 5,
          })}
          key={navList.title}
          to={navList.path}
        >
          {navList.title}
        </NavLink>
      ))}
    </>
  );
}
