import React, {useEffect} from 'react';

export default function Modal(props) {
    const {open, cancel, primary, secondary, closeIcon, titleContent, content} = props;

    // simple useEffect to capture ESC key to close the modal 
    useEffect(() => {
        const handleKeyDown = (e) => {
            if (e.key === 'Escape' && open) {
                if (cancel) {
                    cancel.f();
                }
            }
        };

        document.addEventListener('keydown', handleKeyDown);
        return () => document.removeEventListener('keydown', handleKeyDown);
    }, [open, cancel]);


    if (!open) return null;

    return (
        <div className="fixed flex justify-center items-center w-[100vw] h-[100vh] z-50 bg-black/50 sepia-[50]">
            <div className="relative max-w-[80vw] max-h-[80vh] text-start text-xl text-white bg-black p-4 rounded-xl border-2 border-white">
                {titleContent && 
                <div className="title">
                    {titleContent}
                    <div className="titleCloseBtn">
                        <button onClick={cancel?.f}>{closeIcon ?? 'X'}</button>
                    </div>
                </div>
                }

                <div className="body max-w-[75vw] max-h-[75vh]  overflow-auto">
                    <div className="bodyContent h-fit">
                        {content}
                    </div>
                </div>

                <div className="absolute -bottom-8 right-0 flex justify-end items-center gap-2 py-2 mt-4">
                    {secondary &&
                    <button
                        className="mx-2 px-2 bg-gray-100 disabled:bg-gray-500 text-black w-8 h-8 m-auto"
                        onClick={secondary.f}
                        id="cancelBtn">
                        {secondary.label ?? 'cancel'}
                    </button>
                    }
                    {primary && 
                    <button
                        className="mx-2 px-2 bg-gray-100 disabled:bg-gray-500 text-black  h-8 m-auto"
                        onClick={primary.f}
                    >{primary.label ?? 'Ok'}</button>
                    }
                </div>
            </div>
        </div>

    );
};