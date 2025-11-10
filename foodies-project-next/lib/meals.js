import sql from "better-sqlite3"

const db = sql("meals.db")

export async function getMeals() {
    await new Promise((resolve) => setTimeout(resolve, 2000)) // 2 second delay
    // throw new Error("Loading meals failed!")
    //run() is used when youre updating data, all() is used when you're fetching multiple rows of data, get() is used when you're fetching a single record
    return db.prepare("SELECT * FROM meals").all()
}

export function getMeal(slug) {
    // Add dynamic values into your SQL statement like this to prevent SQL injections
    return db.prepare("SELECT * FROM meals WHERE slug = ?").get(slug)
}