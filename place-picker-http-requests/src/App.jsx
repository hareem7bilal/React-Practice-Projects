import { useRef, useState, useCallback, useEffect } from "react";
import ErrorPage from "./components/Error.jsx";
import Places from "./components/Places.jsx";
import Modal from "./components/Modal.jsx";
import DeleteConfirmation from "./components/DeleteConfirmation.jsx";
import logoImg from "./assets/logo.png";
import AvailablePlaces from "./components/AvailablePlaces.jsx";
import { updateUserPlaces, fetchUserPlaces } from "./http.js";

function App() {
  const selectedPlace = useRef();

  const [userPlaces, setUserPlaces] = useState([]);
  const [isFetching, setIsFetching] = useState(false);
  const [errorFetchingPlaces, setErrorFetchingPlaces] = useState(null);
  const [errorUpdatingPlaces, setErrorUpdatingPlaces] = useState(null);
  const [modalIsOpen, setModalIsOpen] = useState(false);

  useEffect(() => {
    async function fetchPlaces() {
      setIsFetching(true);
      try {
        const places = await fetchUserPlaces();
        setUserPlaces(places);
      } catch (error) {
        console.error("Failed to fetch user places:", error);
        setErrorFetchingPlaces({
          message:
            error.message || "An error occurred while fetching user places.",
        });
      } finally {
        setIsFetching(false);
      }
    }
    fetchPlaces();
  }, []);

  function handleStartRemovePlace(place) {
    setModalIsOpen(true);
    selectedPlace.current = place;
  }

  function handleStopRemovePlace() {
    setModalIsOpen(false);
  }

  async function handleSelectPlace(selectedPlace) {
    // we should show a loading indicator while the places are being updated if not using optimistic updating
    // await updateUserPlaces([selectedPlace, ...userPlaces]);

    //optimistic updating is a technique where you update the UI immediately
    //before the server confirms the change, assuming that the server will succeed
    //this makes the app feel more responsive, but you need to handle errors properly
    //if the server fails to update, you need to revert the UI change
    //in this case, we are updating the userPlaces state immediately
    //and then calling the updateUserPlaces function to update the server
    //if the server fails, we revert the userPlaces state to the previous value
    setUserPlaces((prevPickedPlaces) => {
      if (!prevPickedPlaces) {
        prevPickedPlaces = [];
      }
      if (prevPickedPlaces.some((place) => place.id === selectedPlace.id)) {
        return prevPickedPlaces;
      }
      return [selectedPlace, ...prevPickedPlaces];
    });

    try {
      //state update is not immediately reflected in the next line, only after the next render
      // so we need to use the current state value
      await updateUserPlaces([selectedPlace, ...userPlaces]);
    } catch (error) {
      setUserPlaces(userPlaces);
      console.error("Failed to update user places:", error);
      setErrorUpdatingPlaces({
        message: error.message || "An error occurred while updating places.",
      });
    }
  }

  // useCallback is used to memoize the function so that it is not recreated on every render
  // this is useful when passing the function as a prop to child components
  // to prevent unnecessary re-renders of the child components
  // handleRemove Place will be recreated only when userPlaces changes
  const handleRemovePlace = useCallback(
    async function handleRemovePlace() {
      setUserPlaces((prevPickedPlaces) =>
        prevPickedPlaces.filter(
          (place) => place.id !== selectedPlace.current.id
        )
      );

      try {
        // we should show a loading indicator while the places are being updated if not using optimistic updating
        await updateUserPlaces(
          userPlaces.filter((place) => place.id !== selectedPlace.current.id)
        );
      } catch (error) {
        // revert the userPlaces state to the previous value
        // this is necessary because the userPlaces state was updated optimistically
        // if the server fails to update, we need to revert the UI change
        // so we set the userPlaces state to the previous value
        setUserPlaces(userPlaces);
        console.error("Failed to update user places:", error);
        setErrorUpdatingPlaces({
          message: error.message || "An error occurred while deleting place.",
        });
      }

      setModalIsOpen(false);
    },
    [userPlaces]
  );

  function handleErrorUpdatingPlaces() {
    setErrorUpdatingPlaces(null);
  }

  return (
    <>
      {/* onClose closes the modal when the user presses the escape key */}
      <Modal open={errorUpdatingPlaces} onClose={handleErrorUpdatingPlaces}>
        {/* the modal is always part of the DOM, but it is hidden when not open */}
        {errorUpdatingPlaces && (
          <ErrorPage
            title="An error occurred!"
            message={errorUpdatingPlaces.message}
            onConfirm={handleErrorUpdatingPlaces}
          />
        )}
      </Modal>
      <Modal open={modalIsOpen} onClose={handleStopRemovePlace}>
        <DeleteConfirmation
          onCancel={handleStopRemovePlace}
          onConfirm={handleRemovePlace}
        />
      </Modal>
      <header>
        <img src={logoImg} alt="Stylized globe" />
        <h1>PlacePicker</h1>
        <p>
          Create your personal collection of places you would like to visit or
          you have visited.
        </p>
      </header>
      <main>
        {errorFetchingPlaces && (
          <ErrorPage
            title="An error occurred!"
            message={errorFetchingPlaces.message}
            onConfirm={() => setErrorFetchingPlaces(null)}
          />
        )}
        {!errorFetchingPlaces && (
          <Places
            title="I'd like to visit ..."
            fallbackText="Select the places you would like to visit below."
            isLoading={isFetching}
            loadingText="Fetching your places ..."
            places={userPlaces}
            onSelectPlace={handleStartRemovePlace}
          />
        )}

        <AvailablePlaces onSelectPlace={handleSelectPlace} />
      </main>
    </>
  );
}

export default App;
