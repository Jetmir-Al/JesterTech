import { useAuthHook } from "../../../hooks/useAuthHook";
import Button from "../../../components/ui/Button";
import { useNavigate } from "react-router";
import NoInfo from "../../../utils/NoInfo";
import "../styles/profile.css";
import { useToggleAlertHook } from "../../../hooks/useToggle/useToggleAlert";
import Loading from "../../../utils/Loading";
import PurchaseCard from "../../purchase/components/PurchaseCard";
import type { IPurchase } from "../../purchase/utils/IPurchase";
import AiDisplay from "../../ai/components/AiDisplay";
import { useSearchParams } from "react-router";
import { faCaretLeft, faCaretRight } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useLogout } from "../hooks/useAuthQueries";
import { useGetPurchases } from "../../purchase/hooks/usePurchaseQueries";

const Profile = () => {
    const { user } = useAuthHook();
    const { setMessage, setShowAlert, setType } = useToggleAlertHook();
    const { mutateAsync: logout, isPending } = useLogout();
    const navigate = useNavigate();
    const [searchParams, setSearchParams] = useSearchParams();

    const handleLogout = async () => {
        try {
            await logout();
            navigate("/");
        }
        catch {
            setMessage("Logout failed. Please try again.");
            setType("error");
            setShowAlert(true);
        }
    }

    const { isLoading, data: purchase } = useGetPurchases({
        params: Object.fromEntries(searchParams)
    });


    return (
        <div className="userPage-container">
            <div className="userInfo">
                <div className="userCard">

                    <h2>
                        Username: {user && user.name}
                    </h2>
                    <h2>
                        Email: {user && user.email}
                    </h2>
                    <i>Nr. of purchases: {purchase?.totalCount}</i>
                    <Button
                        className="logout-button"
                        onClick={() => handleLogout()}
                        disabled={isPending}
                        type="button">
                        Logout
                    </Button>
                </div>
            </div>

            <div className="purchase-section">
                <h2 className="">Purchase</h2>
                <div className="purchase-container">
                    {
                        isLoading ? <Loading /> :
                            purchase?.purchases.length === 0 ?
                                < NoInfo noInfo="No purchase information available." />
                                :
                                purchase?.purchases.map((p: IPurchase) => (
                                    <PurchaseCard
                                        key={p.id}
                                        productTitle={p.productTitle}
                                        address={p.address}
                                        quantity={p.quantity}
                                        image={p.image}
                                        cardholderName={p.cardholderName}
                                        maskedCardNumber={p.maskedCardNumber}
                                        id={p.id}
                                        total={p.total}
                                        userName={p.userName}
                                        purchaseDate={p.purchaseDate}
                                    />
                                ))
                    }

                    {
                        purchase?.totalCount !== undefined &&
                        <div className="pageNumbers-container">
                            <Button
                                type="button"
                                className="arrowBtn"
                                disabled={parseInt(searchParams.get("page") || "1") <= 1}
                                onClick={() => {
                                    setSearchParams(prev => {
                                        const params = new URLSearchParams(prev);
                                        params.set("page", (parseInt(params.get("page") || "1") - 1).toString());
                                        return params;
                                    });
                                }}
                            >
                                <FontAwesomeIcon icon={faCaretLeft} />
                            </Button>


                            <p>
                                Page {parseInt(searchParams.get("page") || "1")} of {Math.ceil(purchase?.totalCount / 5) || 1}
                            </p>

                            <Button
                                type="button"
                                className="arrowBtn"
                                disabled={parseInt(searchParams.get("page") || "1") >= (Math.ceil(purchase?.totalCount / 5) || 1)}
                                onClick={() => {
                                    setSearchParams(prev => {
                                        const params = new URLSearchParams(prev);
                                        params.set("page", (parseInt(params.get("page") || "1") + 1).toString());
                                        return params;
                                    });
                                }}
                            >
                                <FontAwesomeIcon icon={faCaretRight} />
                            </Button>
                        </div>
                    }
                </div>
            </div>
            <AiDisplay mode="purchases" />
        </div>
    );
};
export default Profile;