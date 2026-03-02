import axios from "axios";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import API from "../config.js";

const Card = ({ product }) => {

    const navigate = useNavigate();

    const handleDetail = (id) => {
        navigate(`/product/${id}`);
    };

    const handleDelete = async(id) => {
        try {
            const res = await axios.delete(`${API}/api/products/${id}`)  
            console.log(res)
            toast.success(res.data.message)
        }
        catch (err) {
            console.log(err)
        }
    }

 


    return (
        <div className="   bg-white rounded-2xl shadow-md hover:shadow-xl transition duration-300 overflow-hidden w-72 flex flex-col justify-between">

            <img
                src={product.imageUrl}
                alt={product.name}
                className="w-full h-48 object-cover"
            />

            <div className="p-4">
                <h2 className="text-xl font-semibold text-gray-800 mb-2">
                    {product.name}
                </h2>

                <p className="text-gray-600 text-sm mb-4">
                    {product.description}
                </p>

                <div className="flex gap-3">
                    <button
                        onClick={() => handleDetail(product._id)}
                        className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition duration-200"
                    >
                        View Product
                    </button>
                    <button
                        className="bg-red-400 p-2 rounded-sm text-white w-full hover:bg-red-500"
                        onClick={() => handleDelete(product._id)}
                    >delete</button>
                </div>
            </div>

        </div>
    );
};

export default Card;