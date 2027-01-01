import { useState } from "react";
import { useAuthHook } from "../../../hooks/useAuthHook";
import { useCartHook } from "../../../hooks/useCartHook";
import { useToggleAlertHook } from "../../../hooks/useToggle/useToggleAlert";
import "../styles/cart.css";
import BrandMark from "../../../components/ui/BrandMark";
import NoInfo from "../../../utils/NoInfo";
import { getImageUrl } from "../../product/sdk/productApi";
import type { CartItem } from "../../../context/CartContext";
import Button from "../../../components/ui/Button";
import PurchaseForm from "../../purchase/components/PurchaseForm";

const Cart = () => {
    const { cartItems, removeCartItem } = useCartHook();
    const { authenticated, user } = useAuthHook();
    const { setMessage, setShowAlert, setType } = useToggleAlertHook();
    const [buyForm, setBuyForm] = useState<boolean>(false);


    async function handleBuyForm() {
        if (authenticated && user) {
            setBuyForm(true);
        } else {
            setType("error");
            setMessage("Please create an account to proceede with this action!");
            setShowAlert(true);
        }
    }

    return (
        <div className="cart-container">
            <header className="cart-hero">
                <span className="cart-eyebrow">
                    <BrandMark className="cart-eyebrow-mark" />
                    Your Coffer
                </span>
                <h1 className="cart-title">Shopping Cart</h1>
            </header>
            <div className="cart-items-container">
                {
                    cartItems.length === 0 ? <NoInfo noInfo="No cart items!" /> :
                        cartItems.map((c: CartItem, index: number) => (

                            <div className="cart-item" key={index}>
                                <img src={getImageUrl(c.image)}
                                    alt="Product Image"
                                    className="cart-item-image" />
                                <div className="cart-item-content">
                                    <p>{c.name}</p>
                                    <p className="cart-item-price">Price: {c.price}$</p>
                                    <Button
                                        className="cart-item-buy"
                                        onClick={() => handleBuyForm()}
                                        type="button"
                                    >
                                        Buy Now!
                                    </Button>
                                    <Button
                                        className="cart-item-btn"
                                        type="button"
                                        onClick={() => removeCartItem(c.id)}
                                    >
                                        Remove
                                    </Button>
                                    {
                                        buyForm &&
                                        <PurchaseForm
                                            id={c.id}
                                            setBuyForm={() => setBuyForm(b => !b)}
                                            Quantity={1}
                                            productName={c.name}
                                            productPrice={c.price}

                                        />
                                    }
                                </div>
                            </div>
                        ))
                }
            </div>
        </div>
    );
}

export default Cart;