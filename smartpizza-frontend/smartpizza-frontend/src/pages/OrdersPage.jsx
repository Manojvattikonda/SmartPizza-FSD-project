import { useEffect, useState } from "react";
import API from "../services/api";
import { useNavigate } from "react-router-dom";

function OrdersPage() {

    const [orders, setOrders] = useState([]);

    const navigate = useNavigate();

    useEffect(() => {

        fetchOrders();

    }, []);

    const fetchOrders = async () => {

        try {

            const response =
                await API.get(
                    `/orders/user/${localStorage.getItem("userId")}`
                );

            setOrders(response.data);

        } catch (error) {

            console.error(error);

            alert("Failed To Load Orders");
        }
    };

    const totalSpent =
        orders.reduce(
            (sum, order) =>
                sum + order.totalAmount,
            0
        );

    return (

        <div
            style={{
                minHeight: "100vh",
                background:
                    "linear-gradient(135deg,#f5f7fa,#e4ecfb)",
                padding: "30px"
            }}
        >

            <h1
                style={{
                    textAlign: "center",
                    marginBottom: "20px"
                }}
            >
                📋 My Orders
            </h1>

            <div
                style={{
                    textAlign: "center",
                    marginBottom: "30px"
                }}
            >

                <button
                    onClick={() =>
                        navigate("/pizzas")
                    }
                    style={{
                        backgroundColor:
                            "#ff6b35",
                        color: "white",
                        border: "none",
                        padding:
                            "12px 20px",
                        borderRadius:
                            "10px",
                        cursor:
                            "pointer"
                    }}
                >
                    🍕 Back To Menu
                </button>

            </div>

            {orders.length > 0 && (

                <div
                    style={{
                        backgroundColor:
                            "white",
                        padding: "20px",
                        borderRadius:
                            "20px",
                        marginBottom:
                            "30px",
                        textAlign:
                            "center",
                        boxShadow:
                            "0 10px 25px rgba(0,0,0,0.1)"
                    }}
                >

                    <h2>
                        💰 Total Spent
                    </h2>

                    <h1
                        style={{
                            color:
                                "#28a745"
                        }}
                    >
                        ₹ {totalSpent}
                    </h1>

                </div>

            )}

            {orders.length === 0 ? (

                <div
                    style={{
                        textAlign: "center",
                        marginTop: "100px"
                    }}
                >

                    <h1>
                        📦 No Orders Found
                    </h1>

                    <p>
                        Order your first delicious pizza!
                    </p>

                </div>

            ) : (

                orders.map((order) => (

                    <div
                        key={order.id}
                        style={{
                            backgroundColor:
                                "white",
                            borderRadius:
                                "20px",
                            padding: "25px",
                            marginBottom:
                                "20px",
                            boxShadow:
                                "0 10px 25px rgba(0,0,0,0.1)"
                        }}
                    >

                        <div
                            style={{
                                display:
                                    "flex",
                                justifyContent:
                                    "space-between",
                                alignItems:
                                    "center"
                            }}
                        >

                            <h2>
                                📦 Order #{order.id}
                            </h2>

                            <span
                                style={{
                                    backgroundColor:
                                        "#28a745",
                                    color:
                                        "white",
                                    padding:
                                        "8px 15px",
                                    borderRadius:
                                        "20px",
                                    fontWeight:
                                        "bold"
                                }}
                            >
                                {order.status}
                            </span>

                        </div>

                        <hr />

                        <p>
                            💰 Amount:
                            {" "}
                            <strong>
                                ₹ {order.totalAmount}
                            </strong>
                        </p>

                        <p>
                            🚚 Delivery:
                            25-30 Minutes
                        </p>

                        <p>
                            📅 Date:
                            {" "}
                            {new Date(
                                order.orderDate
                            ).toLocaleString()}
                        </p>

                        <div
                            style={{
                                marginTop:
                                    "15px",
                                backgroundColor:
                                    "#f8f9fa",
                                padding:
                                    "10px",
                                borderRadius:
                                    "10px"
                            }}
                        >
                            🍕 Your order is being prepared by our chefs.
                        </div>

                    </div>

                ))

            )}

        </div>

    );
}

export default OrdersPage;