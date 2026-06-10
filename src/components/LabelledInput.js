import { useId } from "react";

export default function LabelledInput({label, value, setValue, className}) {
    const idPrefix = useId();

    return (
          <div id={`${idPrefix}`} className={className}>
            <div className="w-full flex my-2 items-center justify-center text-xl md:text-lg">
                <label className="w-1/3 me-2" htmlFor={`${idPrefix}-input`}>{label}</label>
                <input className="w-2/3 text-black" id={`${idPrefix}-input`} 
                    defaultValue={value}
                    onBlur={(event) => {
                        setValue(event.target.value);
                    }}
                ></input>
            </div>
        </div>
    )

}