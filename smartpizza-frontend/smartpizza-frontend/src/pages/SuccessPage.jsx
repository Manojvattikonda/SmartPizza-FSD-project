import { useNavigate } from "react-router-dom";

function SuccessPage() {

    const navigate = useNavigate();

    const transactionId =
        "TXN" +
        Math.floor(
            Math.random() * 1000000
        );

    const orderId =
        Math.floor(
            Math.random() * 10000
        );

    return (

        <div
            style={{
                minHeight: "100vh",
                background:
                    "linear-gradient(135deg,#d4fc79,#96e6a1)",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                position: "relative",
                overflow: "hidden"
            }}
        >

            {/* Celebration Background */}

            <div
                style={{
                    position: "absolute",
                    top: "5%",
                    left: "10%",
                    fontSize: "60px",
                    opacity: 0.3
                }}
            >
                🎉
            </div>

            <div
                style={{
                    position: "absolute",
                    top: "15%",
                    right: "15%",
                    fontSize: "70px",
                    opacity: 0.3
                }}
            >
                🎊
            </div>

            <div
                style={{
                    position: "absolute",
                    bottom: "15%",
                    left: "20%",
                    fontSize: "60px",
                    opacity: 0.3
                }}
            >
                🍕
            </div>

            <div
                style={{
                    position: "absolute",
                    bottom: "10%",
                    right: "20%",
                    fontSize: "70px",
                    opacity: 0.3
                }}
            >
                🎈
            </div>

            <div
                style={{
                    width: "650px",
                    background:
                        "rgba(255,255,255,0.95)",
                    padding: "35px",
                    borderRadius: "25px",
                    boxShadow:
                        "0 15px 40px rgba(0,0,0,0.2)",
                    textAlign: "center"
                }}
            >

                <h1
                    style={{
                        color: "#28a745",
                        fontSize: "42px",
                        marginBottom: "10px"
                    }}
                >
                    🎉 Order Placed Successfully!
                </h1>

                <h3
                    style={{
                        color: "#555"
                    }}
                >
                    Thank You For Choosing
                    Smart Pizza 🍕
                </h3>

                <p
                    style={{
                        color: "#666",
                        marginBottom: "30px"
                    }}
                >
                    Your delicious pizza is being
                    prepared by our chefs right now!
                </p>

                <div
                    style={{
                        backgroundColor:
                            "#f8f9fa",
                        borderRadius:
                            "20px",
                        padding: "25px",
                        textAlign: "left"
                    }}
                >

                    <h2
                        style={{
                            textAlign: "center"
                        }}
                    >
                        📦 Order Details
                    </h2>

                    <hr />

                    <p>
                        <strong>
                            Order ID:
                        </strong>
                        {" "}
                        #{orderId}
                    </p>

                    <p>
                        <strong>
                            Transaction ID:
                        </strong>
                        {" "}
                        {transactionId}
                    </p>

                    <p>
                        <strong>
                            Payment Status:
                        </strong>
                        {" "}
                        ✅ SUCCESS
                    </p>

                    <p>
                        <strong>
                            Order Status:
                        </strong>
                        {" "}
                        🍕 PREPARING
                    </p>

                    <p>
                        <strong>
                            Estimated Delivery:
                        </strong>
                        {" "}
                        🚚 25 - 30 Minutes
                    </p>

                    <p>
                        <strong>
                            Date:
                        </strong>
                        {" "}
                        {new Date().toLocaleString()}
                    </p>

                </div>

                <div
                    style={{
                        marginTop: "25px",
                        padding: "15px",
                        backgroundColor:
                            "#fff3cd",
                        borderRadius: "12px"
                    }}
                >
                    🎊 Your order has been
                    confirmed and sent to our
                    kitchen. Sit back and enjoy!
                </div>

                <div
                    style={{
                        marginTop: "30px"
                    }}
                >

                    <button
                        onClick={() =>
                            navigate("/orders")
                        }
                        style={{
                            backgroundColor:
                                "#007bff",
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
                        📋 View Orders
                    </button>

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
                        🍕 Order More Pizza
                    </button>

                </div>

            </div>

        </div>
    );
}

export default SuccessPage;