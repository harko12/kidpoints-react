import { useEffect, useState } from "react";
import BarGraph from "./graphs/BarGraph";

export default function Child ({kpChild, maxPoints = null}){
    const [data, setData] = useState(kpChild);
    useEffect(() => {
        setData(kpChild);
    }, [kpChild]);

    return (
        <div className="flex w-full flex-wrap items-center">
            <div className="font-xl w-1/2">{data?.name}</div>
            <div className="w-1/2">{data?.points}</div>
            <BarGraph kpChild={kpChild} maxPoints={maxPoints}></BarGraph>
        </div>
    )
} 