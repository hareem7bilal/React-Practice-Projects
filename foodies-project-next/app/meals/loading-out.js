// loading.js is also a reserved filename. Its content will be shown as fallback when any nested page or layout is loading data
import classes from "./loading.module.css"

export default function MealsLoadingPage(){
    return <p className={classes.loading}>Fetching meals...</p>
}