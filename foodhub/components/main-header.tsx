import Link from "next/link"
import Logo from "../assets/logo.png"
import classes from "./main-header.module.css"
import Image from "next/image"
import MainHeaderBackground from "./main-header-background";
import NavLink from "../app/nav-link";

export default function Header() {
  return (
    <>
    <MainHeaderBackground />
    <header className={classes.headerContainer}>
      <div className={classes.brand}>
        <Link href="/" className={classes.logo}>
          <Image src={Logo} alt="FoodHub logo" className={classes.logoImage} />
          <span className={classes.logoText}>FoodHub</span>
        </Link>
      </div>

      <nav className={classes.nav}>
        <ul className={classes.navList}>
          <li className={classes.navItem}>
            <NavLink href="/community">Join the Community</NavLink> 
          </li>
          <li className={classes.navItem}>
            <NavLink href="/meals">Explore Meals</NavLink>
          </li>
        </ul>
      </nav>
    </header>
    </>
  );
}