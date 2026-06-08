export default function LabelledInput({label, value, setValue, className}) {

    return (
          <div className={className}>
            <div className="w-full flex my-2 items-center justify-center text-xl md:text-lg">
                <label className="w-1/3" htmlFor='account-input'>{label}</label>
                <input className="w-2/3 text-black" id='account-input' 
                    value={value}
                    onChange={(event) => {
                        setValue(event.target.value);
                    }}
                ></input>
            </div>
        </div>
    )

}