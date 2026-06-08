import axios from "axios";
import { useEffect, useState } from "react";
import Admin from "./Admin";
import Child from "./Child";

function Home({accountKey, childName, accountRetrieved}) {
    const [data, setData] = useState(null);

    useEffect(() => {
        if (accountKey !== null && data === null){
            let url = 'http://localhost:3000/api/v1/accounts/' + accountKey;
            axios.get(url, null)
                .then((response) => {
                    console.log(response);
                    setData(response.data.data);
                })
                .catch((err) =>{
                    console.log(err);
                });
        }
    }, [accountKey, data]);

    useEffect(() => {
        if (data !== null){
            accountRetrieved(data);
        }
    }, [data, accountRetrieved])

    return (
    <div className="flex flex-wrap container mx-auto">
        {/* <div>
            {data ? JSON.stringify(data, null, 2) : ' no data in home '}
        </div> */}
        {childName ? 
            <>
                {data?.kids.map(kpChild => {
                    if (kpChild.name === childName){
                        return (
                            <Child kpChild={kpChild} maxPoints={data.maxPoints}></Child>
                        )
                    }

                    return null;
                })}
            </>
        :
            <Admin accountKey={accountKey} kpData={data}></Admin>
        }
    </div>

    )

} 
export default Home;
