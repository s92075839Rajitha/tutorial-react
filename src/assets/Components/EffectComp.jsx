import React,  { useEffect} from 'react'

function EffectComp(){
    const [value, setValue] = useState(0);
    //const [count, setcount] = useState(0);

useEffect(()=>{
    document.title = '${value}';


});

/*useEffect(() => {
    setTimeout(() => {
        setCount(count + 1));
}, 500);

});*/


return(
    
    <div>
        <h1>Value: {value}</h1>
        <button onClick={() => setValue(value + 1)}> Click me</button>
     
    </div>

    
);
}
export default EffectComp;


