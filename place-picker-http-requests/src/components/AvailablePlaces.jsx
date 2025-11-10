import Places from "./Places.jsx";
import { useEffect, useState } from "react";
import ErrorPage from "./Error.jsx";
import { sortPlacesByDistance } from "../loc.js";
import { fetchAvailablePlaces } from "../http.js";

// const places = localStorage.getItem('places')

export default function AvailablePlaces({ onSelectPlace }) {
  const [availablePlaces, setAvailablePlaces] = useState([]);
  const [isFetching, setIsFetching] = useState(false);
  const [error, setError] = useState(null);

  // Promise is a wrapper around the eventual result of an asynchronous operation
  // React doesnt allow async component functions so we cant use async/await directly on the component
  // But we can create another async function inside the component
  // You cant make useEffect callback function asynchoronous, but you can create an async function inside the effect function

  useEffect(() => {
    // Fetch places from the server when the component mounts
    async function fetchPlaces() {
      setIsFetching(true);
      try {
        const places = await fetchAvailablePlaces();

        // You cant make navigator.geolocation.getCurrentPosition callback function asynchoronous
        navigator.geolocation.getCurrentPosition(
          (position) => {
            const sortedPlaces = sortPlacesByDistance(
              places,
              position.coords.latitude,
              position.coords.longitude
            );
            setAvailablePlaces(sortedPlaces);
            setIsFetching(false);
          },
          (geoError) => {
            console.error("Geolocation error:", geoError);
            // Fallback: Show unsorted places
            setAvailablePlaces(places);
            setIsFetching(false);
          }
        );
      } catch (error) {
        console.error("Error fetching places:", error);
        setError({
          message: error.message || "An error occurred while fetching places.",
        });
        setIsFetching(false);
      }
    }

    fetchPlaces();
    // fetch("http://localhost:3000/places")
    //   .then((response) => {
    //     return response.json();
    //   })
    //   .then((resData) => {
    //     setAvailablePlaces(resData.places);
    //   });
  }, []); // Empty dependency array means this effect runs once when the component mounts

  if (error) {
    //If you use it under the name Error (instead of ErrorPage), it might clash with the global, built-in Error class
    return <ErrorPage title="An error occurred!" message={error.message} />;
  }

  return (
    <Places
      title="Available Places"
      places={availablePlaces}
      fallbackText="No places available."
      isLoading={isFetching}
      loadingText="Fetching places data..."
      onSelectPlace={onSelectPlace}
    />
  );
}
