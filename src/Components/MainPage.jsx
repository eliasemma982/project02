
import { SectionOne } from "./SectionDiv";
import { SectionTwo } from "./SectionDiv";

import '../index.css'

export default function MainPage(){
    return(
        <div className="flex row-auto items-center mx-auto  max-w-6xl flex-wrap ">
            <div className="size-2/4 text-[#d6cfcf] max-h-2/4 max-w-2/4">
                <SectionOne name="Elias" />
            </div>
            <div className=" ml-10 my-5 pl-25 shadow-xl/30 ">
                <SectionTwo/>
            </div>
            

        </div>
    );
}