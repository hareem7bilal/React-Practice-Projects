import Link from "next/link";
import Image from "next/image";
import logoImg from "@/assets/logo.png";
import classes from "./main-header.module.css";
import MainHeaderBackground from "./main-header-background";
import NavLink from "./nav-link";

export default function MainHeader() {
    
    return (
        <>
            <MainHeaderBackground />
            <header className={classes.header}>
                <Link href="/" className={classes.logo}>
                    {/* you need to access the src property of the logoImg object for the img element */}
                    {/* <img src={logoImg.src} alt="A plate with food on it" /> */}
                    {/* Image component automatically detects the size of the image, and sets lazy loading (img only loaded when its actually visible), width and height, and srcset ensuring that different sized imgs are loaded depending on the viewport and device, and in the best file format supported by the browser*/}
                    {/* e.g. the webp file format in Chrome, which is more efficient than png. priority prop ensures img is loaded with priority and there is no flickering*/}
                    <Image src={logoImg} alt="A plate with food on it" priority />
                    NextLevel Food
                </Link>
                <nav className={classes.nav}>
                    <ul>
                        <li>
                            <NavLink href="/meals">Browse Meals</NavLink>
                        </li>
                        <li>
                            <NavLink href="/community">Foodies Community</NavLink>
                        </li>
                    </ul>
                </nav>
            </header>
        </>
    );
}
