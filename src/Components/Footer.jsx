export function FooterSection(){
    return(
        <div className=" top-0 z-50 border-b border-white/10 bg-(--page-bg,#0f172a) text-white shadow-lg shadow-sky-400/10
        mx-auto flex  flex-wrap items-center  px-5 py-3
    
        
        ">
            <p className="pl-[40%]">All right's reserved @{new Date().getFullYear()}</p>
        </div>
    );
}