import "./navbar.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBars, faMagnifyingGlass, faCartShopping, faUser, faSun } from "@fortawesome/free-solid-svg-icons";
import { faMoon } from "@fortawesome/free-regular-svg-icons/faMoon";
import { useToggleModeHook } from "../../hooks/useToggle/useToggleModeHook";
import { useToggleNavbarUtilsHook } from "../../hooks/useToggle/useToggleNavbarUtils";
import Button from "../ui/Button";
import LogIn from "../../module/auth/components/Login";
import SignUp from "../../module/auth/components/Signup";
import { useNavigate } from "react-router";
import SideBar from "./SideBar";
import { useAuthHook } from "../../hooks/useAuthHook";
import { faUserGear } from "@fortawesome/free-solid-svg-icons/faUserGear";
import { faChartBar } from "@fortawesome/free-solid-svg-icons/faChartBar";
import { faStore } from "@fortawesome/free-solid-svg-icons/faStore";
import { ToolTip, ToolTipContent, ToolTipTrigger } from "../ui/CustomToolTip";
import SearchOverlay from "../../module/product/components/SearchOverlay";
import BrandMark from "../ui/BrandMark";

const NavBar = () => {
    const { toggleMode, mode } = useToggleModeHook();
    const { user, authenticated } = useAuthHook();
    const { toggleDisplayForm, openSideBar, openSideBarFunc, openSearchBarFunc, openSearchBar, toggleDisplayFormFunc, toggleForm } = useToggleNavbarUtilsHook();
    const navigate = useNavigate();

    return (
        <>
            <nav className="navbar-container">
                <div className="navbar-left">
                    <ToolTip>
                        <ToolTipTrigger>
                            <Button
                                type="button"
                                onClick={() => openSideBarFunc()}
                                className=""
                            >
                                <FontAwesomeIcon icon={faBars} className="icons" />
                            </Button>
                        </ToolTipTrigger>
                        <ToolTipContent side="right">
                            Open sidebar
                        </ToolTipContent>
                    </ToolTip>

                    <Button
                        className="navbar-title"
                        type="button"
                        onClick={() => navigate("/")}                    >
                        <BrandMark className="navbar-mark" />
                        <span className="brand-wordmark">
                            Jester<span className="brand-wordmark-accent">Tech</span>
                        </span>
                    </Button>
                </div>
                <div className="navbar-right">
                    <ToolTip>
                        <ToolTipTrigger>
                            <Button
                                type="button"
                                className=""
                                onClick={toggleMode}>
                                {
                                    mode ?
                                        <FontAwesomeIcon icon={faSun} className="icons" /> :
                                        <FontAwesomeIcon icon={faMoon} className="icons" />
                                }
                            </Button>
                        </ToolTipTrigger>
                        <ToolTipContent side="bottom">
                            Switch to {mode ? "light" : "dark"} mode
                        </ToolTipContent>
                    </ToolTip>
                    <ToolTip>
                        <ToolTipTrigger>
                            <Button
                                type="button"
                                className=""
                                onClick={() => openSearchBarFunc()}>
                                <FontAwesomeIcon icon={faMagnifyingGlass} className="icons" />
                            </Button>
                        </ToolTipTrigger>
                        <ToolTipContent side="bottom">
                            Search for products, brands and more...
                        </ToolTipContent>
                    </ToolTip>

                    <ToolTip>
                        <ToolTipTrigger>
                            <Button
                                type="button"
                                className=""
                                onClick={() => navigate("/products")}>
                                <FontAwesomeIcon icon={faStore} className="icons" />
                            </Button>
                        </ToolTipTrigger>
                        <ToolTipContent side="bottom">
                            Go to products page
                        </ToolTipContent>
                    </ToolTip>

                    <ToolTip>
                        <ToolTipTrigger>
                            <Button
                                className=""
                                type="button"
                                onClick={() => navigate("/compare")}
                            >
                                <FontAwesomeIcon
                                    icon={faChartBar}
                                    className="icons" />
                            </Button>
                        </ToolTipTrigger>
                        <ToolTipContent side="bottom">
                            Go to compare products page
                        </ToolTipContent>
                    </ToolTip>

                    <ToolTip>
                        <ToolTipTrigger>
                            <Button
                                type="button"
                                className=""
                                onClick={() => navigate("/cart")}>
                                <FontAwesomeIcon icon={faCartShopping} className="icons" />
                            </Button>
                        </ToolTipTrigger>
                        <ToolTipContent side="bottom">
                            Go to cart
                        </ToolTipContent>
                    </ToolTip>


                    {authenticated && user ?
                        <ToolTip>
                            <ToolTipTrigger>
                                <Button
                                    type="button"
                                    className=""
                                    onClick={() => navigate("/profile")}>
                                    <FontAwesomeIcon icon={faUserGear} className="icons" />
                                </Button>
                            </ToolTipTrigger>
                            <ToolTipContent side="left">
                                Go to profile
                            </ToolTipContent>
                        </ToolTip>

                        :
                        <ToolTip>
                            <ToolTipTrigger>
                                <Button
                                    type="button"
                                    className=""
                                    onClick={() => toggleDisplayFormFunc()}>
                                    <FontAwesomeIcon icon={faUser} className="icons" />
                                </Button>
                            </ToolTipTrigger>
                            <ToolTipContent side="left">
                                Go to login
                            </ToolTipContent>
                        </ToolTip>
                    }
                </div>
            </nav>
            {
                toggleDisplayForm && (
                    toggleForm ?
                        <LogIn /> :
                        <SignUp />
                )
            }
            {
                openSearchBar && <SearchOverlay />
            }

            {
                openSideBar && <SideBar />
            }
        </>
    );
}

export default NavBar;