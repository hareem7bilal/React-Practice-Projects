import MealsGrid from "@/components/meals/meals-grid"
import classes from "./page.module.css"
import Link from 'next/link';
import { getMeals } from "@/lib/meals";
// Suspense component allows you to handle loading state and show fallback content until some data/resource has been loaded
// The content is streamed in and rendered once its available
import { Suspense } from "react";

// server component functions can be converted to async functions
// since this is a server component that runs on the server, reaching out to a db is safe here
async function Meals() {
    const meals = await getMeals()
    return <MealsGrid meals={meals} />

}


export default function MealsPage() {

    // Next performs some aggressive caching under the hood and loads pages from cache
    // the page is only recreated if you reload it

    return <>
        <header className={classes.header}>
            <h1>Delicious meals, created <span className={classes.highlight}> by you</span></h1>
            <p>Choose your favourite recipe and cook it yourself. It is easy and fun!</p>
            <p className={classes.cta}>
                <Link href="/meals/share">Share Your Favourite Recipe</Link>
            </p>
        </header>
        <main className={classes.main}>
            <Suspense fallback={ <p className={classes.loading}>Fetching meals...</p>}>
                <Meals />
            </Suspense>
        </main>
    </>
}