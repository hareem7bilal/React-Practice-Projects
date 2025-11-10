import { getMeal } from "@/lib/meals"
import classes from "./page.module.css"
import Image from "next/image"
import { notFound } from "next/navigation"


export default async function MealDetailsPage({ params }) {
    // special params prop can be destructered, any dynamic path segment thats configured for this route will be stored as a value against the key (mealSlug) in the params object
    const meal = getMeal(params.mealSlug)
    if (!meal) {
        //shows the closest not found or error page. If the error page is closer than the not found page, it will show that
        notFound();
    }
    meal.instructions = meal.instructions.replace(/\n/g, "<br/>")
    return <>
        <header className={classes.header}>
            <div className={classes.image}>
                {/* use fill as fallback when you dont know exact image dimensions */}
                <Image src={meal.image} alt={meal.title} fill />
            </div>
            <div className={classes.headerText}>
                <h1>{meal.title}</h1>
                <p className={classes.creator}>by <a href={`mailto: ${meal.creator_email}`}>{meal.creator}</a></p>
                <p className={classes.summary}>{meal.summary}</p>
            </div>
        </header>
        <main>
            <p className={classes.instructions}
                dangerouslySetInnerHTML={{
                    __html: meal.instructions
                }}></p>
        </main>
    </>
}