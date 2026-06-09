import axios from "axios";
import { useEffect, useState } from "react";
import Child from "./Child";

export default function Admin({kpData, adminEnabled}) {
    const [data, setData] = useState(kpData);
    const [showAdmin, setShowAdmin] = useState(adminEnabled);

    useEffect(() => { // here is how you make a prop 'reactive'
        setData(kpData)
    }, [kpData]);

    useEffect(() => {
        setShowAdmin(adminEnabled);
    }, [adminEnabled]);

    function adjustPoints(name, amount) {
        let changed = false;
        for(let lcv = 0, length = data.kids.length; lcv < length; ++lcv){
            let k = data.kids[lcv];
            if (k.name === name){
                let newValue = k.points + amount;
                console.log(`adjusting value for ${name} to ${newValue}`);
                k.points = newValue;
                changed = true;
            }
        }

        if (changed){
            let url = 'http://localhost:3000/api/v1/accounts/kids/' + data.accountKey;
            axios.put(url, {kidData: data.kids})
                .then((response) => {
                console.log(response);
                setData(response.data.data);
                })
                .catch((err) => console.log(err));
        }
    }

    return (
    <div className="flex flex-wrap container">
        <div>
            {data ? JSON.stringify(data, null, 2) : ' no data in admin '}
        </div>
        {showAdmin ?
        <>
        Admin stuff
        </>
        :
        data?.kids.map(k => {
            return (
            <div className="flex gap-2 w-full justify-center items-center">
                <div><button onClick={() => adjustPoints(k.name, -1)}> - </button></div>
                <Child kpChild={k} maxPoints={kpData.maxPoints} key={k.name}></Child>
                <div><button onClick={() => adjustPoints(k.name, 1)}> + </button></div>
            </div>
                
            )
        })

        }
    </div>

    )

} 
