export default function webdesign() {
    return (
        <>

            <section className=" items-center justify-center  lg:min-h-screen">
                <div className="grid grid-cols-1 lg:grid-cols-2 min-h-screen border-t border">
                    <div className="border-r grid lg:grid-rows-2">
                        <div className="order-2 lg:order-1 hidden lg:block ">

                        </div>
                        <div className="order-1 lg:order-2 ">
                            <h1 className="mb-0 lg:mb-4 text-4xl font-bold md:text-6xl p-4  lg:p-0 lg:pl-24 text-customFooterBg  ">Web Design Services</h1>
                            <h2 className="mb-0 lg:mb-4 text-4xl font-thin md:text-6xl p-4 pb-0 pt-0 lg:p-0 lg:pl-24 text-customFooterBg  ">Derry, Northern Ireland</h2>
                            <p className=" mb-0  max-w-lg lg:max-w-4xl  text-base text-customFooterBg p-4 pb-0 lg:pl-24 md:mb-10 lg:mb-12">In the digital age, your website stands as a cornerstone of your business, and investing in the right web design is paramount. At Sholden Solutions, 
                            we recognize the significance of this investment and strive to redefine the essence of design. Our approach transcends mere aesthetics; we focus on creating a design that not only captivates but effectively communicates the essence 
                            of your business, ensuring a seamless and user-friendly experience for your audience.</p>

                        </div>

                    </div>

                        <img className="object-cover h-full" src="/pexel4.png"/>
                </div>
            </section>

            <section className="flex items-center justify-center bg-gray-50 lg:min-h-screen py-16">
                <div className="px-4 mx-auto w-4/5">
                    <div className="max-w-xl mx-auto">
                        <div className="text-center ">
                            <div className="relative flex flex-col items-center">

                                <h1 className="text-5xl font-bold "> Our <span className=" bg-gradient-to-r from-indigo-700 to-purple-500 inline-block text-transparent bg-clip-text"> Designs
                                </span> </h1>
                                <div className="flex w-24 mt-1 mb-10 overflow-hidden rounded">
                                    <div className="flex-1 h-2 bg-purple-200">
                                    </div>
                                    <div className="flex-1 h-2 bg-purple-400">
                                    </div>
                                    <div className="flex-1 h-2 bg-purple-600">
                                    </div>
                                </div>
                            </div>
                            <p className="mb-16 text-base text-center text-gray-500">
                                Our first customer Rooh Vodka, a  remarkable fusion, seamlessly blending the essence of Indian and Irish heritage into a single spirit.
                                Lee the founder came to us looking for a website to assist with the launch of his Vodka brand.
                            </p>
                        </div>
                    </div>
                    <div className="grid grid-cols-1 gap-x-4 gap-y-6 lg:gap-x-8 lg:gap-y-8 md:grid-cols-2 lg:grid-cols-3">
                        <div
                            className="w-full  text-center transition-all bg-white rounded shadow  hover:shadow-lg">
                            <div className="inline-block p-4 mb-6 -mt-16 bg-purple-500 rounded-full">
                                <h3 className="text-white ">Live Customer</h3>
                            </div>
                            <img src="/roohfrontpage.png" />
                        </div>
                        <div className="w-full  text-center transition-all bg-purple-500 rounded shadow hover:shadow-lg">
                            <div className="inline-block p-4 mb-6 -mt-16 bg-white rounded-full">
                                <h3 className="text-purple-500 ">Minimalist Design</h3>
                            </div>
                            <img src="/portfoliopiece.png" />
                        </div>
                        <div
                            className="w-full  text-center transition-all bg-white rounded shadow 0 hover:shadow-lg">
                            <div className="inline-block p-4 mb-6 -mt-16 bg-purple-500 rounded-full">
                                <h3 className="text-white ">Brochure Design</h3>
                            </div>
                            <img src="/portfoliopiece2.png" />
                        </div>
                    </div>
                </div>
            </section>


            <section>
                <div className="w-full lg:w-4/5 mx-auto p-6  flex items-center justify-center pb-36 ">
                    <div className="my-auto">
                        <h3
                            className="text-5xl text-customFooterbg  pb-5 pt-5  ml-0 lg:ml-20 uppercase mt-10 lg:mt-24">
                            Growing your business <br />Growing your Brand</h3>
                        <p className="text-customFooterbg mr-6    ml-0 lg:ml-20 text-justify" >Seventy-one
                            percent of businesses now have a website in 2023. This is an increase from previous years, and can largely be
                            attributed to the impact of the Covid-19 pandemic. With the shift to online commerce and remote work, companies
                            have realized the importance of having an online presence in order to reach a wider audience and remain
                            competitive in today’s digital landscape. The Covid-19 pandemic has accelerated the trend of businesses
                            establishing a web presence, and it is likely that this trend will continue into the future - <a href="https://www.forbes.com/advisor/business/software/website-statistics/"><i>Forbes Advisor</i></a> </p>
                        <h3
                            className=" text-5xl   pb-5 pt-5  ml-0 lg:ml-20 uppercase mt-10 ">
                            Are you prepared to miss out?</h3>
                        <p className="  mr-6   ml-0 lg:ml-20 text-justify text-white" >A well designed website is one of the initial steps that a potential client takes to start building trust in you. Why not get started today and get your website underway?</p>
                        <div className="mainPageButtonsContainer sm:pb-80 lg:pb-10 pt-10 pl-0 lg:pl-20">
                            <a href="contactus.html" id="getInContact"
                                className="bg-green-500 hover:bg-white hover:border-green-500 border-green-500 hover:border border text-white hover:text-green-500 font-bold py-2 px-4 lg:py-4 lg:px-8   mt-5 my-40 h-16 w-52 sm:h-32 sm:w-80 lg:h-16 lg:w-52 text-lg lg:text-xl">
                                Get in Contact
                            </a>
                        </div>

                    </div>

                </div>
            </section>
        </>

    )
}