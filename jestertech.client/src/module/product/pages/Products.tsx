import "../styles/products.css";
import { useSearchParams } from "react-router";
import { faCaretLeft, faCaretRight } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { Link } from "react-router";
import { faRotate } from "@fortawesome/free-solid-svg-icons/faRotate";
import { useAuthHook } from "../../../hooks/useAuthHook";
import { useGetProductsAdvanced } from "../hooks/useProductQueries";
import BrandMark from "../../../components/ui/BrandMark";
import Button from "../../../components/ui/Button";
import SearchBar from "../components/SearchBar";
import SortFilter from "../components/SortFilter";
import ErrorUtil from "../../../utils/ErrorUtil";
import Loading from "../../../utils/Loading";
import NoInfo from "../../../utils/NoInfo";
import type { IProductPage } from "../sdk/IProduct";
import Card from "../../../components/ui/Card";
import AiDisplay from "../../ai/components/AiDisplay";


const Products = () => {
    const [searchParams, setSearchParams] = useSearchParams();
    const { authenticated, user } = useAuthHook();

    const params = {
        page: searchParams.get("page") || undefined,
        pageSize: searchParams.get("pageSize") || undefined,
        search: searchParams.get("search") || undefined,
        sort: searchParams.get("sort") || undefined,
        categories: searchParams.getAll("categories"),
    };

    const { data: products, isLoading, refetch, isError, isRefetchError } = useGetProductsAdvanced({
        params: params
    });

    return (
        <main className="products-container">
            <header className="products-hero">
                <span className="products-eyebrow">
                    <BrandMark className="products-eyebrow-mark" />
                    The Court's Catalogue
                </span>
                <h1 className="products-title">Every Device in the Court</h1>
            </header>
            <div className="productSearch-container">
                {
                    isError &&
                    <Button
                        className="refetchBtn"
                        type="button"
                        onClick={() => refetch()}>
                        <FontAwesomeIcon icon={faRotate} />
                    </Button>
                }
                <SearchBar />
                <SortFilter />
            </div>
            {
                isRefetchError &&
                <ErrorUtil func={() => refetch()} msg="Error occurred while refetching products." />
            }
            <div className="productsDisplay-wrapper">
                <div className="productsDisplay-container">
                    {
                        (!isError || !isRefetchError) &&
                            isLoading ?
                            <div className="loadingProducts">
                                <Loading />
                            </div>
                            :
                            products?.products.length === 0 ?
                                <NoInfo noInfo="No products found. Try adjusting your filter!" /> :
                                products?.products.map((p: IProductPage) => (
                                    <Link
                                        to={`/products/${p.id}`}
                                        className='productCard'
                                        key={p.id}
                                    >
                                        <Card
                                            img={p.image}
                                            name={p.title}
                                            price={p.price}
                                            rating={p.averageRating}
                                            cartItem={{
                                                name: p.title,
                                                price: p.price,
                                                image: p.image,
                                                id: p.id,
                                            }}
                                        />
                                    </Link>
                                ))
                    }
                </div>

                {
                    (authenticated && user) &&
                    <AiDisplay mode="general" />
                }
            </div>
            <div className="pageNumbers-container">
                <div className="pageNumbers">
                    <Button
                        type="button"
                        className="arrowBtn"
                        disabled={parseInt(params.page || "1") <= 1}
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
                    {
                        Array.from({ length: Math.ceil((products?.totalCount || 1) / (products?.pageSize || 1)) }, (_, index) => (
                            <Button
                                key={index}
                                type="button"
                                className={`pageLink ${parseInt(params.page || "1") === index + 1 ? 'active' : ''}`}
                                onClick={() => {
                                    setSearchParams(prev => {
                                        const params = new URLSearchParams(prev);
                                        params.set("page", (index + 1).toString());
                                        return params;
                                    });
                                }}
                            >
                                {index + 1}
                            </Button>
                        ))
                    }
                    <Button
                        type="button"
                        className="arrowBtn"
                        disabled={parseInt(params.page || "1") >= Math.ceil((products?.totalCount || 1) / (products?.pageSize || 1))}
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
            </div>
        </main>
    );
}

export default Products;