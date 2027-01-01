import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faStar, faCartPlus } from "@fortawesome/free-solid-svg-icons";
import type { ICard } from "../../types/ICard";
import Button from "./Button";
import "./card.css";
import { useCartHook } from "../../hooks/useCartHook";
import { getImageUrl } from "../../module/product/sdk/productApi";

const Card = ({ img, price, name, rating, cartItem }: ICard) => {
    const { addCartItems } = useCartHook();
    const safeRating = Math.round(Math.min(5, Math.max(0, rating || 0)));

    return (
        <article className="card-container">
            <div className="card-img-wrapper">
                <img src={getImageUrl(img)} alt={name} className="card-img" />
            </div>

            <div className="card-content">
                <h3 className="card-title" title={name}>
                    {name}
                </h3>

                <div className="card-rating" aria-label={`Rated ${safeRating} out of 5`}>
                    {Array.from({ length: 5 }).map((_, index) => (
                        <FontAwesomeIcon
                            key={index}
                            icon={faStar}
                            className={index < safeRating ? "star-filled" : "star-empty"}
                        />
                    ))}
                    <span className="rating-value">{rating.toFixed(1)}</span>
                </div>

                <div className="card-footer">
                    <p className="price">{price.toFixed(2)}€</p>
                    <Button
                        type="button"
                        onClick={(e: React.MouseEvent<HTMLButtonElement>) => {
                            e.preventDefault();
                            e.stopPropagation();
                            addCartItems(cartItem);
                        }}
                        className="cart-btn"
                    >
                        <FontAwesomeIcon icon={faCartPlus} />
                        <span>Add</span>
                    </Button>
                </div>
            </div>
        </article>
    );
};

export default Card;
