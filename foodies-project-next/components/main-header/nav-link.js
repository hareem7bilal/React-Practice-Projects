//use client should be added as far down the component tree as possible. Majority of components should stay as server side components
"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import classes from "./nav-link.module.css"

export default function NavLink({ href, children }) {
    const path = usePathname();
    return <Link
        href={href}
        className={
            path.startsWith(href) ? `${classes.link} ${classes.active}` : classes.link
        }
    >
        {children}
    </Link>
}