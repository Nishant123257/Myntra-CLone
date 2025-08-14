import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { itemsAction } from "../store/itemSlice";
import { fetchstatusAction } from "../store/fetchStatusSlice";

const FetchItem = () => {
  const fetchDone = useSelector((store) => store.fetchStatus.fetchDone);
  const dispatch = useDispatch();

  useEffect(() => {
    if (fetchDone) return;

    const controller = new AbortController();
    const signal = controller.signal;

    dispatch(fetchstatusAction.markFetchingstarted());

    fetch("http://localhost:8080/items", { signal })
      .then((res) => res.json())
      .then(({ items }) => {
        dispatch(itemsAction.addInitialItem(items[0]));
        dispatch(fetchstatusAction.markFetchDone());
      })
      .catch((error) => {
        if (error.name !== "AbortError") {
          console.error("Fetch error:", error);
        }
      })
      .finally(() => {
        dispatch(fetchstatusAction.markFetchingFinished());
      });

    return () => {
      controller.abort(); // ✅ only abort here
    };
  }, [fetchDone]);

  return null; // cleaner than <></>
};

export default FetchItem;
