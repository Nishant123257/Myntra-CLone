import { useDispatch, useSelector } from "react-redux";
import { bagAction } from "../store/bagSlice";
import { useNavigate } from "react-router-dom";
import { IoIosAddCircleOutline } from "react-icons/io";
import { FaShoppingCart } from "react-icons/fa";

const Homeitem = ({ item }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  // Access the bag array directly (item IDs)
  const bagItems = useSelector((store) => store.bag ?? []);

  // Use `.find()` instead of `.includes()`
  const isAdded = bagItems.find((id) => id === item.id);

  const handleonclick = () => {
    if (!isAdded) {
      dispatch(bagAction.addToBag(item.id));
    } else {
      // Optional: navigate to bag if clicked again
      navigate("/bag");
    }
  };
  return (
    <div className="item-container">
      <img className="item-image" src={item.image} alt="item image" />
      <div className="rating">
        {item.rating.stars} ⭐ | {item.rating.count}
      </div>
      <div className="company-name">{item.company}</div>
      <div className="item-name">{item.item_name}</div>
      <div className="price">
        <span className="current-price">Rs {item.current_price}</span>
        <span className="original-price">Rs {item.original_price}</span>
        <span className="discount">({item.discount_percentage}% OFF)</span>
      </div>
      <button
        className={`btn-add-bag btn ${isAdded ? "btn-primary" : "btn-success"}`}
        onClick={handleonclick}
      >
        {isAdded ? <FaShoppingCart /> : <IoIosAddCircleOutline />}
        {isAdded ? "Go to Bag" : "Add to Bag"}
      </button>
    </div>
  );
};
export default Homeitem;
