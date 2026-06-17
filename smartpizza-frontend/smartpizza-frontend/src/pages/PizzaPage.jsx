import { useEffect, useState } from "react";
import API from "../services/api";
import { useNavigate } from "react-router-dom";

function PizzaPage() {

    const [pizzas, setPizzas] = useState([]);

    const navigate = useNavigate();

    useEffect(() => {

        fetchPizzas();

    }, []);

    const fetchPizzas = async () => {

        try {

            const response =
                await API.get("/pizzas");

            setPizzas(response.data);

        } catch (error) {

            alert("Failed to load pizzas");
        }
    };

    const addToCart = async (pizza) => {

        try {

            await API.post(
                "/cart/add",
                {
                    quantity: 1,

                    user: {
                        id: localStorage.getItem(
                            "userId"
                        )
                    },

                    pizza: {
                        id: pizza.id
                    }
                }
            );

            alert("Pizza Added To Cart");

        } catch (error) {

            console.error(error);

            alert("Failed To Add Pizza");
        }
    };

    const logout = () => {

        localStorage.clear();

        window.location.href = "/";
    };

    return (

        <div
            style={{
                minHeight: "100vh",
                backgroundImage:
                    "url('https://images.unsplash.com/photo-1513104890138-7c749659a591')",
                backgroundSize: "cover",
                backgroundPosition: "center",
                backgroundAttachment: "fixed"
            }}
        >

            <div
                style={{
                    backgroundColor:
                        "rgba(0,0,0,0.60)",
                    minHeight: "100vh",
                    paddingBottom: "30px"
                }}
            >

                <div
                    className="navbar"
                    style={{
                        background:
                            "rgba(255,255,255,0.15)",
                        backdropFilter:
                            "blur(12px)",
                        padding: "15px",
                        textAlign: "center",
                        color: "white",
                        marginBottom: "25px"
                    }}
                >
                    <h2>
                        🍕 Smart Pizza
                    </h2>
                </div>

                <div
                    className="button-group"
                    style={{
                        display: "flex",
                        justifyContent: "center",
                        gap: "15px",
                        flexWrap: "wrap",
                        marginBottom: "25px"
                    }}
                >

                    <button
                        onClick={() =>
                            navigate("/cart")
                        }
                    >
                        🛒 Go To Cart
                    </button>

                    <button
                        onClick={() =>
                            navigate("/orders")
                        }
                    >
                        📋 My Orders
                    </button>

                    {
                        localStorage.getItem("role") === "ADMIN" && (

                            <button
                                onClick={() =>
                                    navigate("/admin")
                                }
                            >
                                👨‍💼 Admin Panel
                            </button>

                        )
                    }

                    <button
                        onClick={logout}
                    >
                        Logout
                    </button>

                </div>

                <h1
                    className="page-title"
                    style={{
                        color: "white",
                        textAlign: "center",
                        textShadow:
                            "2px 2px 10px black",
                        marginBottom: "30px"
                    }}
                >
                    Pizza Menu
                </h1>

                <div className="pizza-container">

                    {pizzas.map((pizza) => (

                        <div
                            key={pizza.id}
                            className="pizza-card"
                        >

                            <img
                                src={`/images/${pizza.imageUrl}`}
                                alt={pizza.name}
                                style={{
                                    width: "100%",
                                    height: "220px",
                                    objectFit: "cover",
                                    borderRadius: "12px",
                                    marginBottom: "10px"
                                }}
                            />

                            <h3>
                                {pizza.name}
                            </h3>

                            <p>
                                {pizza.description}
                            </p>

                            <p>
                                <strong>
                                    ₹ {pizza.price}
                                </strong>
                            </p>

                            <p>
                                Size: {pizza.size}
                            </p>

                            <p>
                                Category:
                                {" "}
                                {pizza.category}
                            </p>

                            <button
                                onClick={() =>
                                    addToCart(pizza)
                                }
                            >
                                Add To Cart
                            </button>

                        </div>

                    ))}

                </div>

            </div>

        </div>
    );
}

export default PizzaPage;