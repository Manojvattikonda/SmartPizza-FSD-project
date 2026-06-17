import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";

function PaymentPage() {

    const navigate = useNavigate();

    const [total, setTotal] = useState(0);

    const [paymentMethod, setPaymentMethod] =
        useState("UPI");

    useEffect(() => {

        fetchCartTotal();

    }, []);

    const fetchCartTotal = async () => {

        try {

            const response =
                await API.get("/cart");

            const userCart =
                response.data.filter(
                    item =>
                        item.user.id ==
                        localStorage.getItem("userId")
                );

            const amount =
                userCart.reduce(
                    (sum, item) =>
                        sum +
                        (
                            item.pizza.price *
                            item.quantity
                        ),
                    0
                );

            setTotal(amount);

        } catch (error) {

            console.error(error);

            alert("Failed To Load Cart");
        }
    };

    const handlePayment = async () => {

        try {

            const response =
                await API.post(
                    `/orders/place/${localStorage.getItem("userId")}`
                );

            const transactionId =
                "TXN" +
                Math.floor(
                    Math.random() * 1000000
                );

            navigate(
                "/success",
                {
                    state: {
                        order: response.data,
                        transactionId:
                            transactionId
                    }
                }
            );

        } catch (error) {

            console.error(error);

            alert(
                error.response?.data?.message ||
                "Order Creation Failed"
            );
        }
    };

    return (

        <div
            style={{
                minHeight: "100vh",
                background:
                    "linear-gradient(135deg,#fff4e6,#ffe0cc)",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                position: "relative",
                overflow: "hidden"
            }}
        >

            <div
                style={{
                    position: "absolute",
                    fontSize: "120px",
                    opacity: "0.05",
                    top: "10%",
                    left: "10%"
                }}
            >
                ₹
            </div>

            <div
                style={{
                    position: "absolute",
                    fontSize: "140px",
                    opacity: "0.05",
                    top: "15%",
                    right: "15%"
                }}
            >
                💳
            </div>

            <div
                style={{
                    position: "absolute",
                    fontSize: "110px",
                    opacity: "0.05",
                    bottom: "15%",
                    left: "20%"
                }}
            >
                $
            </div>

            <div
                style={{
                    position: "absolute",
                    fontSize: "130px",
                    opacity: "0.05",
                    bottom: "10%",
                    right: "20%"
                }}
            >
                €
            </div>

            <div
                style={{
                    width: "500px",
                    background:
                        "rgba(255,255,255,0.9)",
                    backdropFilter:
                        "blur(10px)",
                    borderRadius: "25px",
                    padding: "35px",
                    boxShadow:
                        "0 15px 35px rgba(0,0,0,0.15)",
                    textAlign: "center",
                    zIndex: 1
                }}
            >

                <h1>
                    💳 Payment Gateway
                </h1>

                <p
                    style={{
                        color: "#666"
                    }}
                >
                    Secure Checkout
                </p>

                <div
                    style={{
                        backgroundColor:
                            "#f8f9fa",
                        padding: "20px",
                        borderRadius:
                            "15px",
                        marginTop: "20px",
                        marginBottom:
                            "25px"
                    }}
                >

                    <h3>
                        Total Amount
                    </h3>

                    <h1
                        style={{
                            color:
                                "#28a745"
                        }}
                    >
                        ₹ {total}
                    </h1>

                </div>

                <div
                    style={{
                        textAlign: "left"
                    }}
                >

                    <label>
                        <input
                            type="radio"
                            value="UPI"
                            checked={
                                paymentMethod ===
                                "UPI"
                            }
                            onChange={(e) =>
                                setPaymentMethod(
                                    e.target.value
                                )
                            }
                        />
                        {" "}
                        📱 UPI
                    </label>

                    <br />
                    <br />

                    <label>
                        <input
                            type="radio"
                            value="Credit Card"
                            checked={
                                paymentMethod ===
                                "Credit Card"
                            }
                            onChange={(e) =>
                                setPaymentMethod(
                                    e.target.value
                                )
                            }
                        />
                        {" "}
                        💳 Credit Card
                    </label>

                    <br />
                    <br />

                    <label>
                        <input
                            type="radio"
                            value="Debit Card"
                            checked={
                                paymentMethod ===
                                "Debit Card"
                            }
                            onChange={(e) =>
                                setPaymentMethod(
                                    e.target.value
                                )
                            }
                        />
                        {" "}
                        💳 Debit Card
                    </label>

                    <br />
                    <br />

                    <label>
                        <input
                            type="radio"
                            value="Cash On Delivery"
                            checked={
                                paymentMethod ===
                                "Cash On Delivery"
                            }
                            onChange={(e) =>
                                setPaymentMethod(
                                    e.target.value
                                )
                            }
                        />
                        {" "}
                        💵 Cash On Delivery
                    </label>

                </div>

                <div
                    style={{
                        marginTop: "25px",
                        padding: "12px",
                        backgroundColor:
                            "#fff3cd",
                        borderRadius:
                            "10px"
                    }}
                >
                    Selected:
                    {" "}
                    <strong>
                        {paymentMethod}
                    </strong>
                </div>

                <button
                    onClick={handlePayment}
                    style={{
                        marginTop: "25px",
                        width: "100%",
                        backgroundColor:
                            "#28a745",
                        color: "white",
                        border: "none",
                        padding: "15px",
                        borderRadius:
                            "12px",
                        fontSize: "18px",
                        fontWeight:
                            "bold",
                        cursor: "pointer",
                        boxShadow:
                            "0 8px 20px rgba(40,167,69,0.3)"
                    }}
                >
                    🔒 Pay ₹ {total}
                </button>

            </div>

        </div>
    );
}

export default PaymentPage;