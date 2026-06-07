import axios from "axios";
import react, { useEffect, useState } from "react";

export default function Admin({accountKey, kpData}) {
    const [data, setData] = useState(kpData);
    const [adminEnabled, setAdminEnabled] = useState(false);

    useEffect(() => { // here is how you make a prop 'reactive'
        setData(kpData)
    }, [kpData]);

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
            let url = 'http://localhost:3000/api/v1/accounts/kids/' + accountKey;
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
        {/* <div>
            {data ? JSON.stringify(data, null, 2) : ' no data in admin '}
        </div> */}
        <div className="w-full">
            HI there {data?.admin.name}
        </div>
        {data?.kids.map(k => {
            return (
            <div className="flex gap-2 w-full justify-center items-center">
                <div><button onClick={() => adjustPoints(k.name, -1)}> - </button></div>
                <div>{k.name}</div>
                <div>{k.points}</div>
                <div><button onClick={() => adjustPoints(k.name, 1)}> + </button></div>
            </div>
                
            )
        })}
    </div>

    )

} 
