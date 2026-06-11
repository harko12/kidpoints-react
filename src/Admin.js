import axios from "axios";
import { useEffect, useState } from "react";
import Child from "./Child";
import LabelledInput from "./components/LabelledInput";
import appData from './config/app.json';

export default function Admin({kpData, adminEnabled, accountRetrieved}) {
    const [data, setData] = useState(kpData);
    const [showAdmin, setShowAdmin] = useState(adminEnabled);
    const [adminValidated, setAdminValidated] = useState(false);
    const [adminCode, setAdminCode] = useState('');

    const getWorkData = ()  => {
        let newData = {};
        newData.admin = data.admin;
        newData.accountKey = data.accountKey;
        newData.maxPoints = data.maxPoints;
        newData.kids = JSON.parse(JSON.stringify(data.kids, null, 2));

        return newData;
    }

    useEffect(() => { // here is how you make a prop 'reactive'
        setData(kpData)
    }, [kpData]);

    useEffect(() => {
        setShowAdmin(adminEnabled);
    }, [adminEnabled]);

    function validateAdminCode() {
        if (data && adminCode === data.admin.passcode){
            setAdminValidated(true);
        }
    }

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
            let url = `${appData.apiUrl}accounts/kids/${data.accountKey}`;
            axios.put(url, {kidData: data.kids})
                .then((response) => {
                console.log(response);
                // setData(response.data.data);
                accountRetrieved(response.data.data);
                })
                .catch((err) => console.log(err));
        }
    }

    function save() {
        let url = `${appData.apiUrl}accounts/${data.accountKey}`;
        axios.put(url, {accountData: data})
            .then((response) => {
            console.log(response);
            // setData(response.data.data);
            accountRetrieved(response.data.data);

            })
            .catch((err) => console.log(err));
    }

    function cancel() {
        setData(kpData);
    }

    function adminSetMaxPoints(mp){
        mp = parseInt(mp);
        if (isNaN(mp) || mp <= 0){
            mp = 10;
        }
        let workData = getWorkData();
        console.log('setting max points to ', mp);
        workData.maxPoints = mp;
        setData(workData);
    }

    function adminSetKid(oldKidName, kidName, points){
        points = parseInt(points);
        if (isNaN(points) || points < 0){
            points = 0;
        }
        let workData = getWorkData();
        if (oldKidName === null){ // handle add
            workData.kids.push({name: kidName, points: points});
            oldKidName = kidName;
        }

        let index = workData.kids.findIndex((k) => k.name === oldKidName);
        if (kidName === null){ //handle delete
            workData.kids.splice(index,1);
        }
        else {
            if (oldKidName !== kidName){ // handle rename
                workData.kids[index].name = kidName;
            }

            if (points > workData.maxPoints){
                points = workData.maxPoints;
            }
            workData.kids[index].points = points;
        }
        setData(workData);
    }

    return (
    <div className="flex flex-wrap container">
        {/* <div className="w-full">
            kpData: {data ? JSON.stringify(kpData, null, 2) : ' no data in admin '}
        </div>
        <div className="w-full">
            state data: {data ? JSON.stringify(data, null, 2) : ' no data in admin '}
        </div> */}
        {data && showAdmin ?
        <>
        <div className={`flex items-center bg-black text-white sepia-[50] p-4 rounded-xl mx-auto ${adminValidated ? 'hidden': ''}`}
        >
            <LabelledInput className="" label="Admin Code" value={adminCode} setValue={(code) => setAdminCode(code)}></LabelledInput>
            <div className="p-2">
                <button className="mx-2 px-2 bg-gray-100 text-black w-8 h-8 m-auto" type="button"
                onClick={() => {validateAdminCode()}}
                ><span>&#8594;</span>
                </button>
            </div>
        </div>
        <div className={`bg-black text-white sepia-[50] container p-4 rounded-xl max-w-[600px] mx-auto  ${!adminValidated ? 'hidden': ''}`}
        >
            <LabelledInput className="w-full" 
                label="Max Points" 
                value={data.maxPoints}
                setValue={(mp) => (adminSetMaxPoints(mp))} 
            />
            <div className="w-full flex flex-wrap border-2 border-white">
            {data.kids.map((k) => {
                return(
                <div className="w-full p-2" key={k.name}>
                    <LabelledInput className="w-full text-start" 
                    label="Name:" 
                    value={k.name}
                    setValue={(name) => (adminSetKid(k.name, name, k.points))}
                     />
                    <LabelledInput className="w-full text-start" 
                    label="Current Points:" 
                    value={k.points}
                    setValue={(points) => (adminSetKid(k.name, k.name, points))}
                     />

                    <div className="text-end py-2">
                        <span className="px-2">Remove {k.name} ?</span>
                        <button className="mx-2 px-2 bg-gray-100 text-black w-8 h-8 m-auto" type="button"
                        onClick={() => {adminSetKid(k.name,null, 10)}}
                        ><span>-</span>
                        </button>
                    </div>
                </div>
                )
            })}
                <div className="w-full text-end py-2">
                    <span className="px-2">Add new kid</span>
                    <button className="mx-2 px-2 bg-gray-100 text-black w-8 h-8 m-auto" type="button"
                    onClick={() => {adminSetKid(null,`new kid ${data.kids.length}`, 10)}}
                    ><span>+</span>
                    </button>
                </div>
            </div>
            <div className="my-4 flex gap-x-2 justify-end">
                <button className="mx-2 px-2 bg-gray-100 text-black h-8 m-auto" type="button"
                onClick={cancel}
                ><span>Cancel</span>
                </button>
                <button className="mx-2 px-2 bg-gray-100 text-black h-8 m-auto" type="button"
                onClick={save}
                ><span>Save</span>
                </button>
            </div>

        </div>
        </>
        :
        <div className="container mx-auto max-w-[600px]">
            {
                data?.kids.map(k => {
                    return (
                    <div className="flex gap-2 w-full justify-center items-center">
                        <div><button onClick={() => adjustPoints(k.name, -1)}> - </button></div>
                        <Child kpChild={k} maxPoints={data.maxPoints} key={k.name}></Child>
                        <div><button onClick={() => adjustPoints(k.name, 1)}> + </button></div>
                    </div>
                        
                    )
                })
            }
        </div>
        }
    </div>

    )

} 
