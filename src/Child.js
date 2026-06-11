import { useEffect, useState } from "react";
import BarGraph from "./graphs/BarGraph";

export default function Child ({kpChild, adjustPoints, maxPoints = null}){
    const [data, setData] = useState(kpChild);
    useEffect(() => {
        setData(kpChild);
    }, [kpChild]);

    return (
        <div className="flex w-full flex-wrap items-center">
            <div className="text-[24px] w-full text-center">{data?.name}</div>
            <div className="w-full flex">
                <div className="w-1/6 text-2xl"  
                >
                    <button className="sepia-[50] mx-2 px-2 bg-gray-100 disabled:bg-gray-500 text-black w-8 h-8 m-auto" type="button" 
                        onClick={() => adjustPoints(kpChild.name, -1)}
                    > 
                    - 
                    </button>
                </div>
                <BarGraph kpChild={kpChild} maxPoints={maxPoints}></BarGraph>
                <div className="w-1/6 text-2xl"  
                >
                    <button className="sepia-[50] mx-2 px-2 bg-gray-100 disabled:bg-gray-500 text-black w-8 h-8 m-auto" type="button" 
                        onClick={() => adjustPoints(kpChild.name, 1)}
                    > 
                    +
                    </button>
                </div>
            </div>
        </div>
    )
} 