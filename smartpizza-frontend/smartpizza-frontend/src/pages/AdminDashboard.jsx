import { useEffect, useState } from "react";
import API from "../services/api";

function AdminDashboard() {

    const [pizzas, setPizzas] = useState([]);

    const [pizza, setPizza] = useState({
        name: "",
        description: "",
        price: "",
        size: "",
        category: "",
        imageUrl: "",
        available: true
    });

    useEffect(() => {
        fetchPizzas();
    }, []);

    const fetchPizzas = async () => {

        try {

            const response =
                await API.get("/pizzas");

            setPizzas(response.data);

        } catch (error) {

            console.error(error);
        }
    };

    const handleChange = (e) => {

        setPizza({
            ...pizza,
            [e.target.name]: e.target.value
        });
    };

    const addPizza = async () => {

        try {

            await API.post(
                "/pizzas",
                pizza
            );

            alert(
                "Pizza Added Successfully"
            );

            setPizza({
                name: "",
                description: "",
                price: "",
                size: "",
                category: "",
                imageUrl: "",
                available: true
            });

            fetchPizzas();

        } catch (error) {

            console.error(error);

            alert(
                "Failed To Add Pizza"
            );
        }
    };

    const updatePizza = async (
        id,
        updatedPizza
    ) => {

        try {

            await API.put(
                `/pizzas/${id}`,
                updatedPizza
            );

            alert(
                "Pizza Updated Successfully"
            );

            fetchPizzas();

        } catch (error) {

            console.error(error);

            alert(
                "Failed To Update Pizza"
            );
        }
    };

    const deletePizza = async (id) => {

        try {

            await API.delete(
                `/pizzas/${id}`
            );

            alert(
                "Pizza Deleted Successfully"
            );

            fetchPizzas();

        } catch (error) {

            console.error(error);

            alert(
                "Cannot Delete Pizza.\nPizza may be linked to previous orders."
            );
        }
    };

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
                    marginBottom: "30px"
                }}
            >
                👨‍💼 Admin Dashboard
            </h1>

            <div
                style={{
                    backgroundColor: "white",
                    padding: "25px",
                    borderRadius: "20px",
                    marginBottom: "30px",
                    boxShadow:
                        "0 10px 25px rgba(0,0,0,0.1)"
                }}
            >

                <h2>
                    ➕ Add New Pizza
                </h2>

                <input
                    name="name"
                    placeholder="Pizza Name"
                    value={pizza.name}
                    onChange={handleChange}
                />

                <br /><br />

                <input
                    name="description"
                    placeholder="Description"
                    value={pizza.description}
                    onChange={handleChange}
                />

                <br /><br />

                <input
                    name="price"
                    placeholder="Price"
                    value={pizza.price}
                    onChange={handleChange}
                />

                <br /><br />

                <input
                    name="size"
                    placeholder="Size"
                    value={pizza.size}
                    onChange={handleChange}
                />

                <br /><br />

                <input
                    name="category"
                    placeholder="Category"
                    value={pizza.category}
                    onChange={handleChange}
                />

                <br /><br />

                <input
                    name="imageUrl"
                    placeholder="Image File Name"
                    value={pizza.imageUrl}
                    onChange={handleChange}
                />

                <br /><br />

                <button
                    onClick={addPizza}
                    style={{
                        backgroundColor:
                            "#28a745",
                        color: "white",
                        border: "none",
                        padding:
                            "10px 20px",
                        borderRadius:
                            "8px",
                        cursor:
                            "pointer"
                    }}
                >
                    Add Pizza
                </button>

            </div>

            <div
                style={{
                    backgroundColor: "white",
                    padding: "25px",
                    borderRadius: "20px",
                    boxShadow:
                        "0 10px 25px rgba(0,0,0,0.1)"
                }}
            >

                <h2>
                    🍕 Manage Pizzas
                </h2>

                {pizzas.map((p) => (

                    <div
                        key={p.id}
                        style={{
                            border:
                                "1px solid #ddd",
                            padding:
                                "15px",
                            marginBottom:
                                "15px",
                            borderRadius:
                                "10px"
                        }}
                    >

                        <h3>
                            {p.name}
                        </h3>

                        <p>
                            {p.description}
                        </p>

                        <p>
                            ₹ {p.price}
                        </p>

                        <button
                            onClick={() => {

                                const newPrice =
                                    prompt(
                                        "Enter New Price",
                                        p.price
                                    );

                                if (!newPrice)
                                    return;

                                updatePizza(
                                    p.id,
                                    {
                                        ...p,
                                        price:
                                            Number(
                                                newPrice
                                            )
                                    }
                                );
                            }}
                            style={{
                                backgroundColor:
                                    "#ffc107",
                                color:
                                    "black",
                                border:
                                    "none",
                                padding:
                                    "8px 15px",
                                borderRadius:
                                    "6px",
                                cursor:
                                    "pointer",
                                marginRight:
                                    "10px"
                            }}
                        >
                            ✏️ Update
                        </button>

                        <button
                            onClick={() =>
                                deletePizza(
                                    p.id
                                )
                            }
                            style={{
                                backgroundColor:
                                    "#dc3545",
                                color:
                                    "white",
                                border:
                                    "none",
                                padding:
                                    "8px 15px",
                                borderRadius:
                                    "6px",
                                cursor:
                                    "pointer"
                            }}
                        >
                            🗑️ Delete
                        </button>

                    </div>

                ))}

            </div>

        </div>
    );
}

export default AdminDashboard;