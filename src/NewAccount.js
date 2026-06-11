import { useEffect, useState } from "react";
import LabelledInput from "./components/LabelledInput";
import axios from "axios";
import appData from "./config/app.json";

export default function NewAccount({accountCreated}) {
    let defaultFormData = {
        name: '', email: '', accessCode: ''
    };
    const [formData, setFormData] = useState(defaultFormData);
    const [formValid, setFormValid] = useState(false);

    useEffect(() => {
        let valid = true;
        if (!formData.name) {valid = false;}
        if (!formData.email) {valid = false; }
        if (!formData.accessCode) {valid = false;}

        setFormValid(valid);

    }, [formData]);

    function addAccount() {
        let url = `${appData.apiUrl}accounts/`;
        axios.post(url, {accountData: formData})
            .then((response) => {
            // console.log('account create: ' , response);
            accountCreated(response.data.data);
            })
            .catch((err) => console.log(err));

    }
    return (

        <div className="text-white text-2xl p-2 bg-black/50 flex flex-wrap items-center">
            {/* <div className="w-full">{formData ? JSON.stringify(formData, null, 2) : ''}</div> */}
            <div className="w-11/12 flex flex-wrap items-center">
                <LabelledInput className="w-full lg:w-1/3" label="Name" value={formData.name} setValue={(name) => setFormData({...formData, name: name})}></LabelledInput>
                <LabelledInput className="w-full lg:w-1/3" label="Email" value={formData.email} setValue={(email) => setFormData({...formData, email: email})}></LabelledInput>
                <LabelledInput className="w-full lg:w-1/3" label="Passcode" value={formData.accessCode} setValue={(pass) => setFormData({...formData, accessCode: pass})}></LabelledInput>
            </div>
            <div className="w-1/12">
                <button className="mx-2 px-2 bg-gray-100 disabled:bg-gray-500 text-black w-8 h-8 m-auto" type="button"
                  disabled={!formValid}
                  onClick={addAccount}
                >
                  <span>&#8594;</span>
                </button>
            </div>
        </div>

    )
}