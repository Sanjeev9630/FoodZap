import { BsTrashFill } from "react-icons/bs";
import { useDispatch } from "react-redux";
import { removeItem } from "./utils/cartSlice";


export const CartFoodItems = ({name, imageId, description, price, id}) => {
    console.log({name, price, id})
    const dispatch = useDispatch();
    const handleDecreFoodItem = (item) => {
        dispatch(removeItem(item))
    }

    return <div className="flex w-[790px]">
            <div className="m-4 flex p-4 w-[500px] text-slate-950 rounded-lg hover:bg-red-950 hover:text-white">
                <img className="rounded-lg w-[200px]"
                src={"https://bhookh-lagi-hai.vercel.app/Deal.fc6fc8e0.jpg" }
                alt="logoRes" />
                <div className="flex flex-col ml-4">
                    <h2 className="font-bold py-2 text-lg ">{name}</h2>
                    <h2 className="font-bold py-2 text-lg  ">1 Piece</h2>
                    <div className="bg-orange-500 px-5 w-[100px] rounded-full mt-2">In Stock</div>
                </div>
            </div>
            <h4 className="py-1 text-black text-lg font-bold mt-20 ml-[52px] w-[30px]"> ₹{price / 100}</h4>
            <button className="flex max-h-[40px] mt-20 ml-12 rounded-full text-black p-3 bg-orange-500 hover:bg-red-950 hover:text-white" onClick={() => handleDecreFoodItem(id)}> <BsTrashFill/> </button>
        </div>
}