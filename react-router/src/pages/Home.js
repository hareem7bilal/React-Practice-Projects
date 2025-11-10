import { Link } from "react-router-dom";

function HomePage() {
  return (
    <>
      <h1>Home Page</h1>
      <p>
        {/* Go to <a href="/products">the list of products</a> */}
        Go to <Link to="/products">the list of products</Link>
      </p>
    </>
  );
}

// using anchor element, under the hood we're sending a new http request to the server thats serving this website, and hence we see the page reload
// we load the entire javascript code and restart the react app, which is unecessary and results in context/app-wide state being lost
// we dont want to lose the benefits of SPAs. It should just change the url and let react react router know about this chnage so we can load the appropriate element
// this is possible using the Link element, which listens to clicks on that element and prevents the browser defualt of sending an HTTP request
// it takes a look at the route definitions to update the page accordingly and load the relevant content. It will also update the url


export default HomePage;
