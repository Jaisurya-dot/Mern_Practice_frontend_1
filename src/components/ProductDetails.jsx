import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";
import API from "../config.js";

const ProductDetails = () => {
    const { id } = useParams();
    const navigate = useNavigate();

    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchProduct = async () => {
            try {
                const { data } = await axios.get(
                    `${API}/api/products/${id}`
                );
                setProduct(data);
            } catch (err) {
                setError("Failed to load product");
            } finally {
                setLoading(false);
            }
        };

        fetchProduct();
    }, [id]);

    // 🔵 Navigate to Edit
    const handleEdit = (id) => {
        navigate(`/edit/${id}`);
    };

    // 🔴 Delete Product
    const handleDelete = async (id) => {
        try {
            await axios.delete(
                `${API}/api/products/${id}`
            );

            toast.success("Product Deleted Successfully ✅");
            navigate("/store");
        } catch (err) {
            toast.error("Delete Failed ❌");
        }
    };

    if (loading) return <p className="p-6">Loading...</p>;
    if (error) return <p className="p-6 text-red-500">{error}</p>;

    return (
        <div className="  mx-auto p-20 grid md:grid-cols-2 gap-10 bg-mauve-700 h-screen w-[100%]">

            {/* Image Section */}
            <div>
                <img
                    src={product.imageUrl}
                    alt={product.name}
                    className="w-full rounded-2xl shadow-lg object-cover"
                />
            </div>

            {/* Details Section */}
            <div className="flex flex-col justify-center">
                <h1 className="text-3xl font-bold mb-4">
                    {product.name}
                </h1>

                <p className="text-gray-600 mb-6">
                    {product.description}
                </p>

                <h2 className="text-2xl font-semibold text-blue-600 mb-6">
                    ₹ {product.price}
                </h2>

                <div className="flex gap-3">
                    <button
                        onClick={() => handleEdit(product._id)}
                        className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition duration-200"
                    >
                        Edit
                    </button>

                    <button
                        className="w-full bg-red-500 py-2 rounded-lg text-white hover:bg-red-600 transition"
                        onClick={() => handleDelete(product._id)}
                    >
                        Delete
                    </button>
                </div>
            </div>

        </div>
    );
};

export default ProductDetails;