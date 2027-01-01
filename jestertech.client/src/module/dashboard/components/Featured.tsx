import { useQuery } from "@tanstack/react-query";
import "../styles/featured.css";
import { useNavigate } from "react-router";
import { GetFeaturedProducts } from "../../product/sdk/productApi";
import Loading from "../../../utils/Loading";
import Card from "../../../components/ui/Card";

const Featured = () => {
    const { data: featured, isLoading } = useQuery({
        queryKey: ["featured"],
        queryFn: async () => {
            return await GetFeaturedProducts();
        }
    });
    const navigate = useNavigate();
    return (
        <div className="featured-container">
            <h2 className="featured-title">Featured Products</h2>
            <div className="swiperFeatured">
                {
                    isLoading ? <Loading />
                        : featured?.map((f, index: number) => (
                            <div
                                className={`item item${index}`}
                                key={f.id}
                                onClick={() => navigate(`/products/${f.id}`)}
                            >
                                <Card
                                    img={f.image}
                                    name={f.title}
                                    price={f.price}
                                    rating={f.averageRating}
                                    cartItem={{
                                        id: f.id,
                                        image: f.image,
                                        name: f.title,
                                        price: f.price,
                                    }}
                                />

                            </div>
                        ))
                }
            </div>
        </div>
    );
}

export default Featured;