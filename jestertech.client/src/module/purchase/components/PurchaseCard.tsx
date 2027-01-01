import type { IPurchase } from "../utils/IPurchase";
import "../styles/purchase.css";
import { getImageUrl } from "../../product/sdk/productApi";

function PurchaseCard({ productTitle, purchaseDate, image, address, total }: IPurchase) {
    return (
        <div className="purchase-card">
            <img src={getImageUrl(image)} alt={productTitle} />
            <div className="purchase-content">
                <h5>{productTitle}</h5>
                <address>{address}</address>
                <p>{new Date(purchaseDate).toUTCString()}</p>
                <p>Total: {total}€</p>
            </div>
        </div>
    );
}

export default PurchaseCard;