import { Link } from "react-router-dom"
import { Title } from "./Title"
import { BsCart3 } from "react-icons/bs"
import { useSelector } from "react-redux"
import { useOnlineStatus } from "./CustomHook/useOnlineStatus"
import { store } from "./utils/Store"

export const Header = () => {
    const onlineStatus = useOnlineStatus();

    const cartItems = useSelector(store => store.cart.items)

    return ( 
        <div className="flex min-h-16 justify-between sticky top-0 z-50 shadow-xl bg-orange-400 text-black text-lg">
            <Title/>
            <div className="flex -ml-12">
                <ul className="flex items-center">
                    <li className="hidden md:block sm:px-10 pt-1">Online : {onlineStatus ? "🟢" : "🔴"}</li>
                    <Link className="hidden xl:block px-10 rounded-xl hover:bg-white hover:text-black h-10 pt-2 " to={'/'}>
                        <li>Home</li>                    
                    </Link>
                    <Link className="hidden xl:block px-10 rounded-xl hover:bg-white hover:text-black h-10 pt-2" to={'/aboutus'}>
                        <li>About US</li>
                    </Link>
                    <Link className="hidden xl:block px-10 rounded-xl hover:bg-white hover:text-black h-10 pt-2" to={'/faq'}>
                        <li>FAQ</li>
                    </Link>
                    <Link className="px-5 hover:bg-white hover:text-black hover:rounded-xl h-10 pt-2" to="/cart" >
                        <li className="flex"><BsCart3 className="mt-1 mr-1"/> - {cartItems.length}</li>
                    </Link>                    
                </ul>
            </div>
            <button className="hidden sm:block sm:mr-4 md:mr-10 bg-orange-800 text-white my-6 py-2 px-5 rounded-md hover:bg-white hover:text-black">
                <Link to='/login'>Login</Link>
            </button>
        </div>
    )    
}
