import { Link } from "react-router-dom"
import Gen from "../items/foodapplogo.png"

export const Title = () => {
    return <div>
        <Link to="/">
            <img className="px-5 w-50 sm:ml-4 md:ml-6" alt="logo" src={Gen} />
        </Link>
    </div>
}