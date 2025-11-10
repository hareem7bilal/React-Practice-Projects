// not-found.js is also a reserved filename. It will catch all not found errors in sibling and nested pages or layouts
export default function NotFound() {
    // not-found is a class from global.css, we're importing that file globally and not as a css module
    return <main className="not-found">
        <h1>Meal not Found</h1>
        <p>Unfortunately, we could not find the requested page or meal data.</p>
    </main>
}