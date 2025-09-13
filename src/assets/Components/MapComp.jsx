function MapComp() {
    const data = [
           
        {title:  "Database",
           subtitle:"MongoDB, MySQL"

        }
    ];

    return(
    <div>
        {data.map((value, i)=>(

        <div className="Card"  key={i}>
            <img 
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQRHhCAANgsWxtUPRz2uw-VBf9z68hCr9PyNw&s"  height="200"
            alt="image"
            width={200}
            />
        <h1>{value.tittle}</h1>
        <p>{value.para}</p>
        
        </div>
    ))}
    </div>
    );
} 
export default Card;
