import "../styles/service.css";
import { Link } from "react-router";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight, faLayerGroup } from "@fortawesome/free-solid-svg-icons";
import Loading from "../../../utils/Loading";
import NoInfo from "../../../utils/NoInfo";
import { useGetProductCategories } from "../../product/hooks/useProductQueries";


function Categories() {
    const { data: categories, isLoading, isError } = useGetProductCategories();

    return (
        <main className="service-page">
            <header className="service-hero">
                <span className="service-eyebrow">Browse</span>
                <h1 className="service-title">Shop by category</h1>
                <p className="service-lead">
                    Pick a category to jump straight into a filtered view of the catalog,
                    where you can still sort, search and narrow things down further.
                </p>
            </header>

            <section className="service-section">
                {isLoading ? (
                    <Loading />
                ) : isError || !categories || categories.length === 0 ? (
                    <NoInfo noInfo="No product categories available" />
                ) : (
                    <div className="service-grid">
                        {categories.map((category: string) => (
                            <Link
                                key={category}
                                to={`/products?categories=${encodeURIComponent(category)}`}
                                className="service-card is-row"
                            >
                                <span className="service-card-icon">
                                    <FontAwesomeIcon icon={faLayerGroup} />
                                </span>
                                <h3>{category}</h3>
                                <FontAwesomeIcon icon={faArrowRight} className="service-card-arrow" />
                            </Link>
                        ))}
                    </div>
                )}
            </section>
        </main>
    );
}

export default Categories;
