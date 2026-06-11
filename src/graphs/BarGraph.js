import { useEffect, useState } from "react";

export default function BarGraph({kpChild, maxPoints}) {
    const [childData, setChildData] = useState(kpChild);
    
    const [graphColor, setGraphColor] = useState({
        progress: 100,
        graphColor: '#111103',
        labelColor: '#FFFFFF',
        style: {
                width: '100%',
                color: '#FFFFFF',
                backgroundColor: '#111103'
            }
    });

    useEffect(() => {
        setChildData(kpChild);
    }, [kpChild]);

    useEffect(() => {
        if (childData){
            let result = getColor(childData.points, maxPoints);
            // console.log(result);
            setGraphColor(result);
        } 
    }, [childData, maxPoints]);

    // set some progress colors
    /* default bg-color-[#111103]
    low bg-color-[#FF0000]
    med bg-color-[#f4fc14]
    high bg-color-[#14fc14]
    */
    function getColor(points, maxPoints) {
        let progress = 100;
        let progressString = '100%';
        let graphColor = '#111103';
        let labelColor = '#FFFFFF';
        if (maxPoints){
            progress = parseFloat(points) / parseFloat(maxPoints);
            progressString = `${parseInt(progress * 100)}%`;
        }
        if (progress > .6) { 
            graphColor = '#14fc14';
            labelColor = '#000000'; 
        }
        else if (progress > .45) { 
            graphColor = '#f4fc14';
            labelColor = '#000000';
        }
        else {
            graphColor = '#ff0000';
            labelColor = '#FFFFFF';
        }

        return {
            progress: progress,
            progressString: progressString,
            graphColor: graphColor,
            labelColor: labelColor,
            style: {
                    width: progressString,
                    color: labelColor,
                    backgroundColor: graphColor
            }
        }        
    }

    return (
        <div className="w-full h-full bg-white border border-black flex rounded-lg">
            {graphColor ?
            <div className="h-full text-end bg-green-500 flex justify-end items-center rounded-lg"
                style={graphColor.style}
            >
                <div className="pe-4 text-2xl">
                    {childData?.points}
                </div>
            </div>
            :
            <span>Rendering ...</span> 
            }
        </div>
    )


}