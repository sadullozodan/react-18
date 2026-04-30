import { lazy } from "react";

export const Home = lazy(() => import("../pages/Home/Home.jsx"));
export const About = lazy(() => import("../pages/About/About.jsx"));
export const Contacts = lazy(() => import("../pages/Contact/Contact.jsx"));
export const Profile = lazy(() => import("../Profile/Profile.jsx"));
export const Uslug = lazy(() => import("../pages/Uslug/Uslug.jsx"));
export const Dostavka = lazy(() => import("../pages/Dostavka/Dostavka.jsx"));
export const Pay = lazy(() => import("../pages/Pay/Pay.jsx"));
export const Katalog = lazy(() => import("../pages/Katalog/Katalog.jsx"));
export const Policy = lazy(() => import("../pages/Policy/Policy.jsx"));
export const Notfound = lazy(() => import("../Notfound/Notfound.jsx"));