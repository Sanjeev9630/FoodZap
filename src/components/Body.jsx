import { useEffect, useState } from "react"
import { QualityContainer } from "./QualityContainer"
import { RestaurantCard, WithPromotedLabel } from "./RestaurantCard"
import { GoSearch } from "react-icons/go";
import { scroller } from "react-scroll";
import { Link } from "react-router-dom";
import { Shimmer } from "./Shimmer";

function filterData(searchInput, restaurants) {
    return restaurants.filter(restaurant => {
        restaurant.info.name?.toLowerCase()?.include(searchInput.toLowerCase())
    })
}

export const Body = () => {
    const [ searchInput, setSearchInput ] = useState("")
    const [restaurants, setRestaurants] = useState([]);
    const [ filteredRestaurants, setFilteredRestaurants ] = useState([]);
    const PromotedRestaurantCard = WithPromotedLabel(RestaurantCard);

    const handleScroll = () => {
        scroller.scrollTo("res-list", {
            smooth: true,
            duration: 560,
            offset: -170
        })
    }
    useEffect(() => {
        getRestaurents()
    }, [])

    async function getRestaurents() {
        const data = await fetch("https://carefood-cors.vercel.app/api/proxy/swiggy/dapi/restaurants/list/v5?lat=23.02760&lng=72.58710&is-seo-homepage-enabled=true&page_type=DESKTOP_WEB_LISTING");
        const jsonResult = await data.json();

        //  import.meta.env.VITE_BASE_URL + `api/proxy/swiggy/dapi/restaurants/list/v5?lat=${lat}&lng=${lng}&is-seo-homepage-enabled=true&page_type=DESKTOP_WEB_LISTING`

        setRestaurants(jsonResult?.data?.cards[1]?.card?.card?.gridElements?.infoWithStyle?.restaurants);
        setFilteredRestaurants(jsonResult?.data?.cards[1]?.card?.card?.gridElements?.infoWithStyle?.restaurants)
    }


    return restaurants?.length === 0 
        ? ( <Shimmer/> )
        : ( 
            <>
            <QualityContainer onClicker={handleScroll}/>
            <div className="bg-white text-black">
                <div className="flex pt-[60px] xl:mr-[98px] border-b-2 border-b-slate-300 xl:pt-0  xl:ml-28 xl:pb-6" >
                    <input type="text" placeholder="search Restaurents" className="border border-solid rounded-2xl rounded-r-none border-gray-400 pl-3 pr-16 py-2" value={searchInput} 
                    onChange={(e) => setSearchInput(e.target.value)} />

                    <button className="bg-orange-900 rounded-full rounded-l-none px-3 py-3 text-white border border-l-gray-700" onChange={() => {
                        const data = filterData(searchInput, restaurants)
                        setFilteredRestaurants(data)
                    }} ><GoSearch/></button>

                    <button className="hidden lg:block px-4 rounded-full hover:bg-orange-500 hover:text-white" 
                    onClick={() => {
                        const filtered = restaurants.filter(res => res.info.avgRating > 4)
                        setFilteredRestaurants(filtered)
                    }}
                    >Top Rated Restaurents</button>    

                    <button className="hidden lg:block px-4 rounded-full hover:bg-orange-500 hover:text-white" 
                    onClick={() => {
                        let sortList = [...restaurants];
                        sortList.sort((a,b) => a.info.sla.lastMileTravel - b.info.sla.lastMileTravel);
                        setFilteredRestaurants(sortList);
                    }}
                    >Nearest Restaurents</button>  

                    <button className="hidden lg:block px-4 rounded-full hover:bg-orange-500 hover:text-white" 
                    onClick={() => {
                        let sortList = [...restaurants];
                        sortList.sort((a,b) => 
                            Number(a.info.costForTwo.substr(1, 3)) - Number(b.info.costForTwo.substr(1, 3)));
                        setFilteredRestaurants(sortList);
                    }}
                    >Cost: Low to High</button>  

                    <button className="hidden lg:block px-4 rounded-full hover:bg-orange-500 hover:text-white" 
                    onClick={() => {
                        let sortList = [...restaurants];
                        sortList.sort((a,b) => 
                            Number(b.info.costForTwo.substr(1, 3)) - Number(a.info.costForTwo.substr(1, 3)));
                        setFilteredRestaurants(sortList);
                    }}
                    >Cost: High to Low</button>  

                    <button className="hidden lg:block px-4 rounded-full hover:bg-orange-500 hover:text-white" 
                    onClick={() => {
                        let sortedList = [...restaurants];
                        sortedList.sort((a, b) => a.info.sla.deliveryTime - b.info.sla.deliveryTime);
                        setFilteredRestaurants(sortedList);
                    }}
                    >Delivery Time</button>  
                </div>

                <div id="res-list" className="flex flex-wrap sm:mx-36 md:mx-10 lg:mx-2 xl:mx-20 pb-3">
                    {filteredRestaurants?.map((restaurant) => {
                        return (
                            <Link key={restaurant.info.id} to={"/restaurant/" + restaurant.info.id }>
                                {restaurant.info.promoted 
                                ? (<PromotedRestaurantCard {...restaurant.info}/>) 
                                : (<RestaurantCard {...restaurant.info} />)}
                            </Link>
                        )
                    })}
                </div>
            </div>
        </>
    )
}