import { useState } from "react";

function StateComp(){
    const [value, SetValue] = useState(0);


//function increment(){
//setValue(value+1)
//}

return(
    
    <div>
        <h1>Value: {value}</h1>
        <button onClick={() => SetValue(value + 1)}> increment</button>
        <button onClick={() => SetValue(value - 1)}> Decrement</button>
        <button onClick={() => SetValue(0)}> Reset</button>
        <button onClick={() => SetValue(value * 2)}>Double</button>
        <button onClick={() => SetValue(value / 2)}>Half</button>
        <button onClick={() => SetValue(value * value)}>SQRT</button>
    </div>

    
);
}
export default StateComp;