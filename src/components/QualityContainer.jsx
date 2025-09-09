import Qualityphoto from "../items/y.jpg"

export const QualityContainer = ({onClicker}) => {

    return <div className="text-orange-500 bg-white text-center sm:text-left sm:h-[910px] md:h-[810px] lg:h-[664px] flex flex-col lg:flex-row justify-between items-center px-5 sm:px-16">
        <div className="max-w-xl">
            <h1 className="text-6xl mt-6 m-2 font-bold ">Are you hungery ? Want Food !</h1>
            <h2  className="text-4xl mx-2 sm:my-5 font-bold">Its on the way</h2>
            <p  className=" mt-8 text-xl sm:mx-2 sm:mt-3">Indulge in an extraordinary food ordering experience like never before. Join us on this gastronomic adventure, where exceptional flavors, sustainability, and community come together in perfect harmony. Let's celebrate the love of food and culinary exploration, one delicious order at a time.</p>
            <button className="mt-8 mx-2  p-3 rounded-xl text-white bg-orange-500 hover:bg-orange-600 sm:mt-5" onClick={onClicker} >Get Started</button>
        </div>

        <div className="mt-12 sm:mt-8 xl:mt-0 md:h-96">
            <img src={Qualityphoto} alt="" className="h-[250px] rounded-lg sm:h-[400px]"/>
        </div>
    </div>
}