import { useParams } from "react-router-dom";
import { useRestaurantMenu } from "./CustomHook/useRestaurantMenu"
import { MdDeliveryDining, MdOutlineFastfood } from "react-icons/md";
import { GrLocation } from "react-icons/gr";
import { BsStar } from "react-icons/bs";
import { FaIndianRupeeSign } from "react-icons/fa6";
import { RestaurantCategory } from "./RestaurantCategory";
import { Shimmer } from "./Shimmer";


export const RestaurantMenu = () => {
    const { id } = useParams();
    let { restaurantMenu, menu, category } = useRestaurantMenu(id);

    return menu !== undefined && Object.keys(menu).length == 0 
    ? ( <Shimmer/> )
    : (<div className="text-center flex justify-center px-10 min-h-[490px] pb-4 bg-white">
        <div>
            <div className="hidden xl:flex justify-between w-[800px] min-h-[100px] text-black border-b-4 border-dotted pb-6 mt-7 ">
                <div className="flex-col">
                    <h2 className="font-semibold font-mono text-2xl mr-80 mt-2">{restaurantMenu?.name}</h2>
                    <h2 className="flex mt-2"> <MdOutlineFastfood className="mt-1 mr-1 ml-3"/>{restaurantMenu?.cuisines.join(", ")} </h2>
                    <h2 className="flex mb-2"> <GrLocation className="mt-1 ml-[10px] mr-1"/>
                        {restaurantMenu?.locality + ",     "}{restaurantMenu?.areaName},{" "}
                        {restaurantMenu?.city} - {" " + restaurantMenu?.sla?.lastMileTravelString}
                        </h2>
                </div>

                <div className="border border-slate-700 rounded-xl px-4 w-24 mr-3 mt-3">
                    <h3 className="font-bold text-lg mt-[5px] text-green-600 flex pl-2 border-b-2 border-black pb-1">
                        <BsStar className="mr-1 mt-1 text-green-600"/>{restaurantMenu?.avgRating}</h3>
                    <h3 className="font-semibold text-xs flex mt-2">{restaurantMenu?.totalRatingsString} </h3>
                </div>
            </div>

            <div className="hidden xl:flex ml-[232px] mt-3 mb-2 font-bold text-black text-lg font-sans">
                <h2 className="flex"><MdDeliveryDining className="mt-[6px] mr-[6px]"/>
                    {restaurantMenu?.sla?.deliveryTime} mins         
                </h2>
                <h3 className="flex font-bold text-lg ml-4">
                    <FaIndianRupeeSign className="mt-[6px] h-[14px] mr-[6px]"/>{restaurantMenu?.costForTwo / 100}{" for Two"}
                </h3>
            </div>

            {category && Object.values(category).map((category) => (
                <RestaurantCategory key={category?.card?.card.title} data={category.card.card}/>
            ))}

        </div>                
    </div>)
}