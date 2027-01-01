import { useNavigate } from "react-router";
import { useQuery } from "@tanstack/react-query";
import BrandMark from "../../../components/ui/BrandMark";
import Button from "../../../components/ui/Button";
import Loading from "../../../utils/Loading";
import Services from "../components/Services";
import Featured from "../components/Featured";
import Brands from "../components/Brands";
import { getImageUrl, GetTopProducts } from "../../product/sdk/productApi";
import "../styles/home.css";
import logo from "../../../assets/jestertech-logo.png";

const Home = () => {

    const navigate = useNavigate();

    const { data: top, isLoading } = useQuery({
        queryKey: ["topProducts"],
        queryFn: async () => {
            return await GetTopProducts();
        }
    })

    return (
        <div className="home-container">
            <section className="hero-section">
                <div className="hero-container">
                    <div className="hero-content">

                        <span className="hero-badge">
                            <BrandMark className="hero-badge-mark" />
                            The Court of Tech · Prishtine
                        </span>

                        <h1 className="hero-title">
                            Next-Gen Tech, <br />
                            <span className="hero-title-accent">Intelligently Compared.</span>
                        </h1>

                        <p className="hero-description">
                            Explore premium devices and let our AI assistant analyze technical specs to find your exact match in seconds.
                        </p>

                        <div className="hero-buttons">
                            <Button className="btn-primary"
                                type="button"
                                onClick={() => navigate("/products")}
                            >
                                Shop Products
                            </Button>
                        </div>
                    </div>

                    <div className="hero-visual">
                        <div className="hero-glow"></div>

                        <div className="product-stack">
                            {
                                isLoading ? <Loading /> : top?.map((product, index) => (
                                    <img
                                        key={product.img}
                                        src={getImageUrl(product.img)}
                                        alt="Product Image"
                                        className={`product-img product-${index === 0 ? 'left' : index === 1 ? 'center' : 'right'}`}
                                    />
                                ))
                            }
                        </div>
                    </div>

                </div>
            </section>

            <Services />
            <Featured />
            <Brands />

            <section className="brand-band">
                <div className="brand-band-inner">
                    <img src={logo} alt="JesterTech emblem" className="brand-band-logo" />
                    <div className="brand-band-copy">
                        <h2 className="brand-band-title">Play fool. Buy smart.</h2>
                        <p>
                            JesterTech is Kosovo's court of technology — every device tested,
                            compared and priced without the royal runaround.
                        </p>
                        <Button className="brand-band-cta" type="button" onClick={() => navigate("/about")}>
                            Meet the court
                        </Button>
                    </div>
                </div>
            </section>
        </div>
    );
}

export default Home;   