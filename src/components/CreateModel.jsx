import axios from "axios";
import React, { useState } from "react";
import { toast } from "react-toastify";
import API from "../config.js";

const CreateModel = () => {
    const [form, setForm] = useState({
        name: "",
        description: "",
        imageUrl: "",
        price: ""
    });

    const handleChange = (e) => {
        const { name, value } = e.target;

        setForm((prev) => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const res = await axios.post(`${API}/api/products`, form)
            console.log(res)
            if (res.data.success ==true) {
                toast.success(res.data.message);
            }
            else {
                toast.error("Product failed");
            }
        } 
        catch (err) {
            toast.error("Product failed", err);
        }
    };

    
    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-100">
            <form
                onSubmit={handleSubmit}
                className="bg-white p-8 rounded-2xl shadow-md w-96 space-y-4"
            >
                <h2 className="text-2xl font-bold text-center mb-4">
                    Create Product
                </h2>

                <input
                    type="text"
                    name="name"
                    placeholder="Product Name"
                    value={form.name}
                    onChange={handleChange}
                    className="w-full p-2 border rounded-lg"
                />

                <input
                    type="text"
                    name="description"
                    placeholder="Description"
                    value={form.description}
                    onChange={handleChange}
                    className="w-full p-2 border rounded-lg"
                />

                <input
                    type="text"
                    name="imageUrl"
                    placeholder="Image URL"
                    value={form.imageUrl}
                    onChange={handleChange}
                    className="w-full p-2 border rounded-lg"
                />

                <input
                    type="number"
                    name="price"
                    placeholder="Price"
                    value={form.price}
                    onChange={handleChange}
                    className="w-full p-2 border rounded-lg"
                />

                <button
                    type="submit"
                    className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition"
                >
                    Create Product
                </button>
            </form>
        </div>
    );
};

export default CreateModel;