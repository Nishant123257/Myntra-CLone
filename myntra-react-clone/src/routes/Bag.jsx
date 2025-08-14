import { useSelector } from "react-redux";
import Bagitem from "../Components/Bagitem";
import Bagsummary from "../Components/Bagsummary";

const Bag = () => {
  const bagitems = useSelector((store) => store.bag);
  const items = useSelector((store) => store.items);
  const finalItem = items.filter((item) => {
    const itemIndex = bagitems.indexOf(item.id);
    return itemIndex >= 0;
  });
  return (
    <main>
      <div className="bag-page">
        <div className="bag-items-container">
          {finalItem.map((item) => (
            <Bagitem item={item} />
          ))}
        </div>
        <Bagsummary />
      </div>
    </main>
  );
};
export default Bag;
