import ContactForm from "../components/ContactForm";

export default function Page(){
    return (
        <>
        <div className=" grid grid-cols-1 lg:grid-cols-3 mx-[5%] lg:mx-[20%]">
            <div className=" col-span-2">
        <ContactForm/>
        </div>
        <div className=" mx-auto w-full py-16  md:py-24 lg:py-32">
        <div className=" w-auto text-center">
        <h2 className="text-3xl font-bold md:text-5xl mx-auto pb-10 text-customFooterBg">Other ways to get in touch...</h2>
        </div>
        
        
            <div className=" border-opacity-0 md:border-opacity-80 border-white  text-customFooterBg text-center">
                <img className=" mx-auto h-28" src="/emailicon.png"></img>
                info@sholdensolutions.com
                
            </div>



           


            <div className="border-opacity-0 md:border-opacity-80  items-center justify-center center text-customFooterBg text-center">
            <img className=" mx-auto h-28" src="/phoneicon.png"></img>
                07543141832
            </div>
            
        </div>

        
        
        </div>

        

        </>
    )
}