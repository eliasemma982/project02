
import Sectiontwoimg from '../assets/images/image004.jpg'



export function SectionOne(
    {name="Elias Emmanuel Elias",
    message="Lorem, ipsum dolor sit amet consectetur adipisicing elit. Maxime inventore, debitis nemo adipisci non, labore eius id omnis vero quia veritatis minus! Quo hic est nobis fugit expedita unde porro!"  
    }
){
    
    return(
        <div>
            <h2>I'm {name}</h2>
            <span>
                <p>{message}</p>
            </span>
        </div>
    );
}

export function SectionTwo(){
    return(
        <div>
            <span>
                <img src={Sectiontwoimg} alt="image" sizes="5" />
            </span>
        </div>
    );
}