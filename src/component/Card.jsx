
import React from 'react'
import axios from 'axios'

export default function Card({ image, name, price, pid }) {

    const st1 = {
        backgroundColor: "#ffffff",
        color: "#1e293b",
        width: "230px",
        minHeight: "300px",
        borderRadius: "16px",
        overflow: "hidden",
        boxShadow: "0 8px 25px rgba(0,0,0,0.12)",
        border: "1px solid #e2e8f0",
        textAlign: "center",
        paddingBottom: "15px",
        transition: "0.3s ease",
        fontFamily: "Arial, sans-serif"
    }

    // Delete functionality
    const handleDelete = async (idd) => {
        try {
            const del = await axios.delete(`http://localhost:5000/api/delete/${idd}`)
            console.log(del)

        }
        catch (error) {
            console.log(error)
        }
    }

    return (

        <div style={st1}>

            {/* Product Image */}
            <img
                src={image}
                alt={name}
                style={{
                    height: "180px",
                    width: "100%",
                    objectFit: "cover",
                    backgroundColor: "#f1f5f9"
                }}
            />

            {/* Product Details */}
            <div style={{
                padding: "10px 15px"
            }}>

                <h3 style={{
                    fontSize: "19px",
                    color: "#1e293b",
                    margin: "10px 0",
                    fontWeight: "bold"
                }}>
                    {name}
                </h3>

                <h6 style={{
                    fontSize: "17px",
                    color: "#4f46e5",
                    margin: "10px 0 18px",
                    fontWeight: "bold"
                }}>
                    ₹ {price}
                </h6>

                {/* Delete Button */}
                <button
                    onClick={() => handleDelete(pid)}
                    style={{
                        background: "linear-gradient(135deg, #ef4444, #dc2626)",
                        color: "white",
                        border: "none",
                        padding: "10px 25px",
                        borderRadius: "8px",
                        fontSize: "14px",
                        fontWeight: "bold",
                        cursor: "pointer",
                        width: "100%",
                        boxShadow: "0 4px 10px rgba(220,38,38,0.2)"
                    }}
                >
                    🗑 Delete Product
                </button>

            </div>

        </div>
    )
}
