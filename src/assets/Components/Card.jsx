function Card(props) {
    return (
      <div>
         <div className="card">
            <img 
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQRHhCAANgsWxtUPRz2uw-VBf9z68hCr9PyNw&s"  height="200"
            alt="image"
            width={200}
            />
        <h1>Hello {props.uni}</h1>
        <p>{props.para}</p>
        
        </div>
  
     </div>
      
    );
    }
export default Card;



