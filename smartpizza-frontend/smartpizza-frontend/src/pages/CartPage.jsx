import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";

function CartPage() {

    const navigate = useNavigate();

    const [cartItems, setCartItems] = useState([]);

    useEffect(() => {

        fetchCartItems();

    }, []);

    const fetchCartItems = async () => {

        try {

            const response =
                await API.get("/cart");

            const userCart =
                response.data.filter(
                    item =>
                        item.user.id ==
                        localStorage.getItem("userId")
                );

            setCartItems(userCart);

        } catch (error) {

            console.error(error);

            alert("Failed to load cart");
        }
    };

    const removePizza = async (id) => {

        try {

            await API.delete(`/cart/${id}`);

            fetchCartItems();

        } catch (error) {

            console.error(error);

            alert("Failed to remove item");
        }
    };

    const total =
        cartItems.reduce(
            (sum, item) =>
                sum +
                (item.pizza.price * item.quantity),
            0
        );

    if (cartItems.length === 0) {

        return (

            <div
                style={{
                    minHeight: "100vh",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "center",
                    alignItems: "center"
                }}
            >

                <h1>🛒 Cart Empty</h1>

                <button
                    onClick={() =>
                        navigate("/pizzas")
                    }
                    style={{
                        backgroundColor: "#ff6b35",
                        color: "white",
                        border: "none",
                        padding: "12px 20px",
                        borderRadius: "8px",
                        cursor: "pointer"
                    }}
                >
                    Browse Pizzas
                </button>

            </div>

        );
    }

    return (

        <div
            style={{
                padding: "30px",
                background:
                    "linear-gradient(135deg,#f5f7fa,#e4ecfb)",
                minHeight: "100vh"
            }}
        >

            <h1
                style={{
                    textAlign: "center",
                    marginBottom: "40px"
                }}
            >
                🛒 Your Cart
            </h1>

            {cartItems.map((item) => (

                <div
                    key={item.id}
                    style={{
                        display: "flex",
                        alignItems: "center",
                        backgroundColor: "white",
                        borderRadius: "20px",
                        padding: "20px",
                        marginBottom: "25px",
                        boxShadow:
                            "0 10px 30px rgba(0,0,0,0.15)"
                    }}
                >

                    <img
                        src={`/images/${item.pizza.imageUrl}`}
                        alt={item.pizza.name}
                        style={{
                            width: "180px",
                            height: "180px",
                            objectFit: "cover",
                            borderRadius: "20px",
                            marginRight: "25px"
                        }}
                    />

                    <div
                        style={{
                            flex: 1
                        }}
                    >

                        <h2>
                            {item.pizza.name}
                        </h2>

                        <p>
                            {item.pizza.description}
                        </p>

                        <div
                            style={{
                                display: "inline-block",
                                backgroundColor:
                                    "#ff6b35",
                                color: "white",
                                padding:
                                    "5px 12px",
                                borderRadius:
                                    "20px",
                                marginTop: "10px"
                            }}
                        >
                            Qty: {item.quantity}
                        </div>

                        <h3
                            style={{
                                marginTop: "15px"
                            }}
                        >
                            ₹ {item.pizza.price}
                        </h3>

                    </div>

                    <button
                        onClick={() =>
                            removePizza(item.id)
                        }
                        style={{
                            backgroundColor:
                                "#dc3545",
                            color: "white",
                            border: "none",
                            padding:
                                "12px 20px",
                            borderRadius:
                                "10px",
                            cursor: "pointer"
                        }}
                    >
                        Remove
                    </button>

                </div>

            ))}

            <div
                style={{
                    backgroundColor: "white",
                    borderRadius: "20px",
                    padding: "30px",
                    marginTop: "30px",
                    textAlign: "center",
                    boxShadow:
                        "0 10px 30px rgba(0,0,0,0.15)"
                }}
            >

                <h2>
                    Order Summary
                </h2>

                <h1
                    style={{
                        color: "#28a745"
                    }}
                >
                    ₹ {total}
                </h1>

                <div
                    style={{
                        marginTop: "20px"
                    }}
                >

                    <button
                        onClick={() =>
                            navigate("/pizzas")
                        }
                        style={{
                            backgroundColor:
                                "#6c757d",
                            color: "white",
                            border: "none",
                            padding:
                                "12px 20px",
                            borderRadius:
                                "10px",
                            marginRight:
                                "15px",
                            cursor:
                                "pointer"
                        }}
                    >
                        Continue Shopping
                    </button>

                    <button
                        onClick={() =>
                            navigate("/payment")
                        }
                        style={{
                            backgroundColor:
                                "#28a745",
                            color: "white",
                            border: "none",
                            padding:
                                "12px 25px",
                            borderRadius:
                                "10px",
                            cursor:
                                "pointer",
                            fontSize:
                                "16px",
                            fontWeight:
                                "bold"
                        }}
                    >
                        Proceed To Payment →
                    </button>

                </div>

            </div>

        </div>

    );
}

export default CartPage;