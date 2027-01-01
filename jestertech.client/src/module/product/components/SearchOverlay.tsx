import { useEffect, useRef } from "react";
import { useNavigate, useSearchParams } from "react-router";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faMagnifyingGlass, faXmark } from "@fortawesome/free-solid-svg-icons";
import "../styles/searchOverlay.css";
import { useToggleNavbarUtilsHook } from "../../../hooks/useToggle/useToggleNavbarUtils";
import Button from "../../../components/ui/Button";

function SearchOverlay() {
    const { openSearchBarFunc } = useToggleNavbarUtilsHook();
    const [searchParams] = useSearchParams();
    const navigate = useNavigate();
    const cardRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (cardRef.current && !cardRef.current.contains(event.target as Node)) {
                openSearchBarFunc();
            }
        };
        document.addEventListener("mousedown", handleClickOutside);

        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, [openSearchBarFunc]);

    const handleSubmit = (e: React.SubmitEvent<HTMLFormElement>) => {
        e.preventDefault();
        const formData = new FormData(e.currentTarget);
        const search = String(formData.get("search") ?? "").trim();

        const params = new URLSearchParams();
        if (search) params.set("search", search);

        const query = params.toString();
        navigate(query ? `/products?${query}` : "/products");
        openSearchBarFunc();
    };

    return (
        <div className="search-overlay">
            <div className="search-overlay-card" ref={cardRef}>
                <button
                    type="button"
                    className="search-overlay-close"
                    onClick={() => openSearchBarFunc()}
                >
                    <FontAwesomeIcon icon={faXmark} />
                </button>

                <div className="search-overlay-header">
                    <h3>Search the catalog</h3>
                    <p>Find products, brands and more.</p>
                </div>

                <form className="search-overlay-form" onSubmit={handleSubmit}>
                    <div className="search-overlay-field">
                        <FontAwesomeIcon
                            icon={faMagnifyingGlass}
                            className="search-overlay-field-icon"
                        />
                        <input
                            type="text"
                            name="search"
                            className="search-overlay-input"
                            placeholder="Search for products, brands and more..."
                            defaultValue={searchParams.get("search") || ""}
                            autoFocus
                        />
                    </div>
                    <Button type="submit" className="search-overlay-submit">
                        <FontAwesomeIcon icon={faMagnifyingGlass} />
                        Search
                    </Button>
                </form>
            </div>
        </div>
    );
}

export default SearchOverlay;
