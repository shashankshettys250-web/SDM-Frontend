
import React, { useEffect, useState } from 'react'
import Card from './Card'
import axios from "axios"

export default function Form() {

    const [data, setData] = useState({
        pname: '',
        pprice: '0',
        pimage: ''
    })

    const [product, setProduct] = useState([])

    // spread operator...
    const handleChange = (e) => {
        setData({ ...data, [e.target.name]: e.target.value })
    }

    const handleSubmit = async () => {
        try {
            const res = await axios.post("http://localhost:5000/api/add", data)
            console.log(res)
            alert("add memory")
        }
        catch (error) {
            console.log(error)
            alert(error)
        }
    }

    const fetchData = async () => {
        try {
            const dt = await axios.get("http://localhost:5000/api/ret")
            console.log(dt)
            setProduct(dt.data.data)
        }
        catch (error) {
            console.log(error)
        }
    }

    useEffect(() => fetchData, [])

    return (
        <div style={{
            minHeight: "100vh",
            background: "linear-gradient(135deg, #e0e7ff, #f5f3ff, #ede9fe)",
            padding: "40px 20px",
            fontFamily: "Arial, sans-serif"
        }}>

            <h1 style={{
                textAlign: "center",
                color: "#312e81",
                fontSize: "32px",
                marginBottom: "10px"
            }}>
                Product Management
            </h1>

            <p style={{
                textAlign: "center",
                color: "#64748b",
                marginBottom: "35px"
            }}>
                Add and manage your products easily
            </p>

            {/* Form Section */}
            <div style={{
                maxWidth: "450px",
                margin: "0 auto 50px",
                padding: "30px",
                backgroundColor: "#ffffff",
                borderRadius: "18px",
                boxShadow: "0 10px 30px rgba(0,0,0,0.1)"
            }}>

                <h2 style={{
                    color: "#4338ca",
                    textAlign: "center",
                    marginBottom: "25px"
                }}>
                    Add New Product
                </h2>

                <label style={labelStyle}>Product Name</label>
                <input
                    type="text"
                    placeholder="Enter product name"
                    name="pname"
                    onChange={handleChange}
                    value={data.pname}
                    style={inputStyle}
                />

                <label style={labelStyle}>Product Price</label>
                <input
                    type="number"
                    placeholder="Enter product price"
                    name="pprice"
                    onChange={handleChange}
                    value={data.pprice}
                    style={inputStyle}
                />

                <label style={labelStyle}>Product Image URL</label>
                <input
                    type="text"
                    placeholder="Enter image URL"
                    name="pimage"
                    onChange={handleChange}
                    value={data.pimage}
                    style={inputStyle}
                />

                <button
                    onClick={handleSubmit}
                    style={{
                        width: "100%",
                        padding: "13px",
                        marginTop: "15px",
                        background: "linear-gradient(135deg, #4f46e5, #7c3aed)",
                        color: "white",
                        border: "none",
                        borderRadius: "10px",
                        fontSize: "16px",
                        fontWeight: "bold",
                        cursor: "pointer",
                        boxShadow: "0 5px 15px rgba(79,70,229,0.3)"
                    }}
                >
                    + Add Product
                </button>

            </div>

            {/* Products Section */}
            <h2 style={{
                textAlign: "center",
                color: "#312e81",
                marginBottom: "25px"
            }}>
                Our Products
            </h2>

            <div style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: "25px",
                flexWrap: "wrap",
                maxWidth: "1200px",
                margin: "auto"
            }}>

                {product.map((prod, idx) => (
                    <Card
                        key={idx}
                        image={prod.pimage}
                        name={prod.pname}
                        price={prod.pprice}
                        pid={prod._id}
                    />
                ))}

            </div>

        </div>
    )
}

// Inline styles for inputs and labels
const labelStyle = {
    display: "block",
    marginBottom: "8px",
    color: "#334155",
    fontWeight: "600",
    fontSize: "14px"
}

const inputStyle = {
    width: "100%",
    padding: "12px",
    marginBottom: "20px",
    border: "1px solid #cbd5e1",
    borderRadius: "8px",
    fontSize: "15px",
    outline: "none",
    boxSizing: "border-box",
    backgroundColor: "#f8fafc"
}
