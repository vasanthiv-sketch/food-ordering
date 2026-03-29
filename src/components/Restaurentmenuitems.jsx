import noImage from "../assets/noImage.jpg"
import { LiaRupeeSignSolid } from "react-icons/lia";
import { IoMdArrowDropup } from "react-icons/io";
import { IoMdArrowDropdown } from "react-icons/io";
import { useState } from "react";
import { useDispatch } from "react-redux";
import { addItem } from "../constant/cartSlice";

let img_link = "https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_660/"

let Restaurentmenuitems=(i)=> {

    let [foodList,setfoodList] = useState(false)

    let dispatch=useDispatch()

    let handleClick=() => {
        setfoodList(!foodList)
    }

    let handleSubmit=(i)=>{
        dispatch(addItem(i))
    }

    return (
        <div className="bg-white rounded-lg shadow-md overflow-hidden">

            {/* Category Header */}
            <div 
            className="resTitleContainer flex justify-between items-center bg-amber-500 text-white p-[1rem] cursor-pointer font-semibold"
            onClick={handleClick}
            >
                <div className="resTitle">{i.value.card.card.title}</div>
                <div>{foodList==false ? <IoMdArrowDropdown size={22}/> : <IoMdArrowDropup size={22}/>}</div>
            </div>

            {/* Menu Items */}
            <div className="resMenuDetails flex flex-col p-[1rem] bg-white">

                {i.value.card.card.itemCards != undefined ?

                foodList && i.value.card.card.itemCards.map((x) =>

                    <div className="resMenuView flex justify-between items-center gap-[1rem] p-[1rem] border-b last:border-none hover:bg-gray-50 transition">

                        {/* Food Details */}
                        <div className="food flex flex-col gap-[0.4rem] w-[60%]">

                            <div className="foodName font-semibold text-lg">
                                {x.card.info.name}
                            </div>

                            <div className="foodPriceContainer flex items-center text-gray-700">
                                <LiaRupeeSignSolid />
                                <div className="foodPrice">{x.card.info.price / 100}</div>
                            </div>

                            <div className="text-sm text-gray-500">
                                {x.card.info.itemAttribute.vegClassifier}
                            </div>

                            <div className="foodDescription text-sm text-gray-600">
                                {x.card.info.description}
                            </div>

                        </div>

                        {/* Image Section */}
                        <div className="resMenuImgContainer relative flex flex-col items-center">

                            <img
                            className="resMenuImg w-[130px] h-[90px] object-cover rounded-lg"
                            src={x.card.info.imageId != undefined ? img_link + x.card.info.imageId : noImage}
                            />

                            <button
                            className="mt-2 bg-green-500 text-white px-3 py-1 rounded-md hover:bg-green-600 text-sm"
                            onClick={()=>handleSubmit(x)}
                            >
                                Add +
                            </button>

                        </div>

                    </div>

                )

                :

                <div className="text-gray-500">Not Available</div>

                }

            </div>

        </div>
    )
}
export default Restaurentmenuitems