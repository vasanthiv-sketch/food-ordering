import { useParams } from "react-router"
import { RestaurentMenuData } from "../assets/RestaurentMenuData"
import { useEffect, useState } from "react"
import Restaurentmenuitems from "./Restaurentmenuitems"

let Restaurent = () => {

    let [resData, setresData] = useState(null)

    let urlId = useParams()

    let result = RestaurentMenuData.filter((x) => x.data.cards[2].card.card.info.id === urlId.id)

    useEffect(() => setresData(result[0]), [])

    return (
        resData == null ?

        <div className="flex  justify-center items-center h-[70vh] text-2xl font-semibold text-amber-600">
            Loading....
        </div>

        :

        <div className="resMenuContent pt-[100px] bg-gray-100 px-[10rem] py-[3rem] min-h-screen">

            {/* Restaurant Name */}
            <div className="resName text-center font-bold text-3xl pb-[2rem] text-amber-600">
                {
                    resData.data.cards[0].card.card != undefined
                        ? resData.data.cards[0].card.card.text
                        : resData.data.cards[2].card.card.info.name
                }
            </div>

            {/* Menu List */}
            <div className="resMenu flex flex-col gap-[1.5rem]">

                {resData.data.cards[4].groupedCard.cardGroupMap.REGULAR.cards.map((x) =>

                    <div className="bg-white rounded-lg shadow-md hover:shadow-lg transition duration-200 border border-gray-200">

                        <Restaurentmenuitems value={x} />

                    </div>

                )}

            </div>

        </div>
    )
}

export default Restaurent
