//Nest assumes that you can catch any errors with this component, including client-side errors
"use client"

// error.js is also a reserved filename. It will handle errors in sibling and nested pages or layouts
export default function Error({error}) {
    // error is a class from global.css, we're importing that file globally and not as a css module
    return <main className="error">
        <h1>An Error Ocurred!</h1>
        <p>Failed to fetch meal data. Please try again later.</p>
    </main>
}