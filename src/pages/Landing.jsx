import React from "react";
import { useNavigate } from "react-router-dom";

const Landing = () => {
    const navigate = useNavigate();

    return (
        <div className="min-h-screen bg-gray-50">

            {/* Hero Section */}
            <section className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-20 px-6">
                <div className="max-w-6xl mx-auto grid md:grid-cols-2 items-center gap-10">

                    <div>
                        <h1 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
                            Discover Amazing Products
                        </h1>

                        <p className="text-lg mb-8 text-blue-100">
                            Shop the latest trends with unbeatable prices and premium quality.
                        </p>

                        <button
                            onClick={() => navigate("/store")}
                            className="bg-white text-blue-600 px-6 py-3 rounded-xl font-semibold hover:bg-gray-200 transition duration-300"
                        >
                            Shop Now
                        </button>
                    </div>

                    <div>
                        <img
                            src="https://images.unsplash.com/photo-1523275335684-37898b6baf30"
                            alt="Shopping"
                            className="rounded-2xl shadow-2xl"
                        />
                    </div>

                </div>
            </section>


            {/* Features Section */}
            <section className="py-16 px-6">
                <div className="max-w-6xl mx-auto text-center">

                    <h2 className="text-3xl font-bold mb-12">
                        Why Choose Us?
                    </h2>

                    <div className="grid md:grid-cols-3 gap-8">

                        <div className="bg-white p-6 rounded-2xl shadow hover:shadow-lg transition">
                            <h3 className="text-xl font-semibold mb-4">Fast Delivery</h3>
                            <p className="text-gray-600">
                                Get your products delivered quickly and safely.
                            </p>
                        </div>

                        <div className="bg-white p-6 rounded-2xl shadow hover:shadow-lg transition">
                            <h3 className="text-xl font-semibold mb-4">Premium Quality</h3>
                            <p className="text-gray-600">
                                We provide high quality verified products.
                            </p>
                        </div>

                        <div className="bg-white p-6 rounded-2xl shadow hover:shadow-lg transition">
                            <h3 className="text-xl font-semibold mb-4">Best Prices</h3>
                            <p className="text-gray-600">
                                Affordable pricing with amazing discounts.
                            </p>
                        </div>

                    </div>
                </div>
            </section>


            {/* Call To Action */}
            <section className="bg-blue-600 text-white py-16 text-center px-6">
                <h2 className="text-3xl font-bold mb-6">
                    Ready to Start Shopping?
                </h2>

                <button
                    onClick={() => navigate("/product")}
                    className="bg-white text-blue-600 px-8 py-3 rounded-xl font-semibold hover:bg-gray-200 transition duration-300"
                >
                    Explore Store
                </button>
            </section>


            {/* Footer */}
            <footer className="bg-gray-900 text-gray-300 py-8 text-center">
                <p>© 2026 YourStore. All rights reserved.</p>
            </footer>

        </div>
    );
};

export default Landing;