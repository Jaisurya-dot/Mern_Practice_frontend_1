import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";
import API from "../config.js";

const EditModel = () => {
    const { id } = useParams();
    const navigate = useNavigate();

    const [form, setForm] = useState({
        name: "",
        description: "",
        imageUrl: "",
        price: ""
    });
    const [loading, setLoading] = useState(true);
    const [errors, setErrors] = useState({});

    // Fetch existing product
    useEffect(() => {
        const fetchProduct = async () => {
            try {
                const { data } = await axios.get(
                    `${API}/api/products/${id}`
                );

                // Fix: Handle backend response structure (_id, __v fields)
                setForm({
                    name: data.name || "",
                    description: data.description || "",
                    imageUrl: data.imageUrl || "",
                    price: data.price || ""
                });
            } catch (err) {
                toast.error("Failed to load product ");
                console.error("Fetch error:", err);
            } finally {
                setLoading(false);
            }
        };

        if (id) {
            fetchProduct();
        }
    }, [id]);

    const validateForm = () => {
        const newErrors = {};

        if (!form.name.trim()) newErrors.name = "Name is required";
        if (!form.description.trim()) newErrors.description = "Description is required";
        if (!form.imageUrl.trim()) newErrors.imageUrl = "Image URL is required";
        if (!form.price || form.price <= 0) newErrors.price = "Valid price is required";

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setErrors((prev) => ({ ...prev, [name]: "" }));

        setForm((prev) => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!validateForm()) {
            toast.error("Please fix the errors below ");
            return;
        }
        try {
            await axios.put(
                `${API}/api/products/${id}`,
                {
                    name: form.name,
                    description: form.description,
                    imageUrl: form.imageUrl,
                    price: parseFloat(form.price) // Fix: Ensure number type
                }
            );
            toast.success("Product Updated Successfully ");
            navigate("/product");
        } catch (err) {
            console.error("Update error:", err);
            toast.error(err.response?.data?.message || "Update Failed ");
        }
    };

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gray-100">
                <p className="p-6 text-lg">Loading product...</p>
            </div>
        );
    }

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
            <form
                onSubmit={handleSubmit}
                className="bg-white p-8 rounded-2xl shadow-xl w-full max-w-md space-y-4"
            >
                <h2 className="text-3xl font-bold text-center text-gray-800 mb-6">
                    Edit Product
                </h2>

                {/* Name Field */}
                <div>
                    <input
                        type="text"
                        name="name"
                        value={form.name}
                        onChange={handleChange}
                        placeholder="Product name"
                        className={`w-full p-3 border rounded-xl focus:outline-none focus:ring-2 transition ${errors.name
                                ? 'border-red-500 focus:ring-red-500'
                                : 'border-gray-300 focus:ring-blue-500'
                            }`}
                    />
                    {errors.name && (
                        <p className="text-red-500 text-sm mt-1">{errors.name}</p>
                    )}
                </div>

                {/* Description Field */}
                <div>
                    <input
                        type="text"
                        name="description"
                        value={form.description}
                        onChange={handleChange}
                        placeholder="Product description"
                        className={`w-full p-3 border rounded-xl focus:outline-none focus:ring-2 transition ${errors.description
                                ? 'border-red-500 focus:ring-red-500'
                                : 'border-gray-300 focus:ring-blue-500'
                            }`}
                    />
                    {errors.description && (
                        <p className="text-red-500 text-sm mt-1">{errors.description}</p>
                    )}
                </div>

                {/* Image URL Field */}
                <div>
                    <input
                        type="url"
                        name="imageUrl"
                        value={form.imageUrl}
                        onChange={handleChange}
                        placeholder="https://images.unsplash.com/..."
                        className={`w-full p-3 border rounded-xl focus:outline-none focus:ring-2 transition ${errors.imageUrl
                                ? 'border-red-500 focus:ring-red-500'
                                : 'border-gray-300 focus:ring-blue-500'
                            }`}
                    />
                    {errors.imageUrl && (
                        <p className="text-red-500 text-sm mt-1">{errors.imageUrl}</p>
                    )}
                </div>

                {/* Price Field */}
                <div>
                    <input
                        type="number"
                        name="price"
                        value={form.price}
                        onChange={handleChange}
                        min="0"
                        step="0.01"
                        placeholder="0.00"
                        className={`w-full p-3 border rounded-xl focus:outline-none focus:ring-2 transition ${errors.price
                                ? 'border-red-500 focus:ring-red-500'
                                : 'border-gray-300 focus:ring-blue-500'
                            }`}
                    />
                    {errors.price && (
                        <p className="text-red-500 text-sm mt-1">{errors.price}</p>
                    )}
                </div>

                <button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-blue-600 text-white py-3 rounded-xl hover:bg-blue-700 focus:outline-none focus:ring-4 focus:ring-blue-300 font-semibold transition disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    Update Product
                </button>

                <button
                    type="button"
                    onClick={() => navigate("/product")}
                    className="w-full bg-gray-500 text-white py-3 rounded-xl hover:bg-gray-600 transition font-medium"
                >
                    Cancel
                </button>
            </form>
        </div>
    );
};

export default EditModel;
