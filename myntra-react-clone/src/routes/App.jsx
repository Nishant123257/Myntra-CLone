import { Outlet } from "react-router-dom";
import Footer from "../Components/Footer";
import Header from "../Components/Header";
import FetchItem from "../Components/Fetchitems";
import { useSelector } from "react-redux";
import LoadingSpinner from "../Components/LoadingSpinner";

function App() {
  const { fetchDone, currentlyfetching } = useSelector(
    (store) => store.fetchStatus
  );
  return (
    <>
      <Header />
      <FetchItem />
      {!fetchDone || currentlyfetching ? <LoadingSpinner /> : <Outlet />}

      <Footer />
    </>
  );
}

export default App;
