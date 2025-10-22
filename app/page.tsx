import Image from 'next/image'
import ContactForm from './components/ContactForm'
import Link from "next/link"
import React from 'react'
import Testimony from './components/Testimony'


export default function Home() {

  return (
   <>


		 
     {/* <div className=' grid grid-cols-1 xl:grid-cols-[20%,auto,20%] min-h-full'>
      <div className='hidden xl:block'>
        <p className=' p-20 pt-0 pl-0 transform rotate-90 text-[130px] xl:text-[100px] 2xl:text-[120px] 3xl:text-[150px] uppercase opacity-30 font-extrabold text-center'>Affordable <br/> QUALITY</p>
        
      </div> */}
		  <div className="mx-auto  px-5 py-16 md:px-10 md:py-24 lg:py-32">
		    
		    <div className="mx-auto mb-8 w-full max-w-3xl text-center md:mb-12 lg:mb-16">
		     
		      <h1 className="mb-4 text-4xl font-bold md:text-6xl text-customFooterBg">Elevate Your Business Online, Swiftly and Affordably</h1>
		      <p className="mx-auto mb-6 max-w-lg text-base text-customFootBg md:mb-10 lg:mb-12">Crafting the online presence your small business deserves, without the lengthy development time </p>
		      
		      <div className="flex items-center justify-center">
		        <Link href="/LetsConnect" className="mr-5 flex items-center bg-customFooterBg px-8 py-4 font-semibold text-white transition [box-shadow:rgb(21,94,117)-8px_8px] hover:[box-shadow:rgb(171,_196,_245)_0px_0px] md:mr-6 lg:mr-8">
		          <p className="mx-6 font-bold text-center">Let&apos;s Connect</p>
		         
		        </Link>
		      
		      </div>
		    </div>

		    <img src="\Untitled.png" alt="" className="lg:inline-block  object-cover   hidden" />
        <img src="/untitled.png" alt="" className="inline-block  object-cover  lg:hidden" />
		  </div>

      {/* <div className='hidden xl:flex overflow-hidden items-stretch'>
      <p className=' p-20 pt-0 transform -rotate-90 text-[130px] xl:text-[100px] 2xl:text-[120px] 3xl:text-[150px] uppercase opacity-30 font-extrabold  text-right'>Customizable <br/> Reliable</p>
        </div>
      </div> */}



      <Testimony />



{/* 
<section>

  <div className="mx-auto w-full max-w-7xl px-5 md:px-10 md:py-24 lg:py-32">
   
    <h2 className="mb-12 text-center text-3xl font-bold md:text-5xl">We get results</h2>

    <div className="grid justify-items-center gap-5 sm:grid-cols-2 md:grid-cols-3 md:gap-4 lg:gap-6">
      <div className="relative rounded-md p-8 md:p-10">
        <h3 className="mb-4 text-3xl font-bold text-[#276ef1] md:text-5xl">1.5M</h3>
        <p className="text-sm text-[#647084]">Lorem ipsum dolor sit amet, &nbsp;elit ut aliquam, purus sit amet luctus venenatis elit ut aliquam, purus sit amet luctus</p>

        <div className="absolute bottom-0 left-auto right-0 top-[29%] hidden h-2/5 [border-right:1px_solid_rgb(230,_230,_230)] sm:block"></div>
      </div>
      <div className="relative rounded-md p-8 md:p-10">
        <h3 className="mb-4 text-3xl font-bold text-[#276ef1] md:text-5xl">41%</h3>

        <div className="absolute bottom-0 left-auto right-0 top-[29%] hidden h-2/5 [border-right:1px_solid_rgb(230,_230,_230)] sm:block"></div>
        <p className="text-sm text-[#647084]">Lorem ipsum dolor sit amet, &nbsp;elit ut aliquam, purus sit amet luctus venenatis elit ut aliquam, purus sit amet luctus</p>
      </div>
      <div className="relative rounded-md p-8 md:p-10">
        <h3 className="mb-4 text-3xl font-bold text-[#276ef1] md:text-5xl">3657+</h3>
        <p className="text-sm text-[#647084]">Lorem ipsum dolor sit amet, &nbsp;elit ut aliquam, purus sit amet luctus venenatis elit ut aliquam, purus sit amet luctus</p>
      </div>
    </div>
  </div>
</section>
 */}







        
{/* <section>
  
  <div className="mx-auto w-full max-w-5xl px-5 py-16 md:px-10 md:py-24 lg:py-32">
    <div className="mx-auto mb-8 w-full max-w-3xl text-center">
      <h2 className="text-3xl font-semibold md:text-5xl">Make every step <span className="bg-cover bg-center bg-no-repeat px-4 text-white" style={{ backgroundImage: "url('https://assets.website-files.com/63904f663019b0d8edf8d57c/63915f9749aaab0572c48dae_Rectangle%2018.svg')"}}>user-centric</span>
      </h2>
      <p className="mx-auto mt-4 max-w-[528px] text-[#636262] md:mb-12 lg:mb-16">Lorem ipsum dolor sit amet consectetur adipiscing elit ut aliquam,purus sit amet luctus magna fringilla urna</p>
    </div>
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-2 lg:gap-20">
      <div className="flex flex-col items-start">
        <a className="my-4 flex max-w-[480px] items-center rounded-xl border border-solid border-[#4273f6] bg-[#4273f6] p-6 font-bold text-white [box-shadow:rgb(0,_0,_0)_-4px_4px]">
          <div className="relative mr-2 flex h-14 w-14 flex-none flex-col items-center justify-center rounded-md border border-[#9b9b9b] bg-white [box-shadow:rgb(0,_0,_0)_2px_2px]">
            <img alt="" src="https://assets.website-files.com/63904f663019b0d8edf8d57c/6391586264bf263c3a734e6d_Group%2047875.png" className="inline-block h-8" />
          </div>
          <p className="ml-4 text-sm font-normal">Lorem ipsum dolor sit amet consectetur adipiscing elit ut aliquam, purus sit.</p>
        </a>
        <a className="my-4 flex max-w-[480px] items-center rounded-xl border border-solid border-black p-6 font-bold [box-shadow:rgb(0,_0,_0)_-4px_4px]">
          <div className="relative mr-2 flex h-14 w-14 flex-none flex-col items-center justify-center rounded-md border border-[#9b9b9b] bg-white [box-shadow:rgb(0,_0,_0)_2px_2px]">
            <img alt="" src="https://assets.website-files.com/63904f663019b0d8edf8d57c/6391586264bf263c3a734e6d_Group%2047875.png" className="inline-block h-8" />
          </div>
          <p className="ml-4 text-sm font-normal">Lorem ipsum dolor sit amet consectetur adipiscing elit ut aliquam, purus sit.</p>
        </a>
        <a className="my-4 flex max-w-[480px] items-center rounded-xl border border-solid border-black p-6 font-bold [box-shadow:rgb(0,_0,_0)_-4px_4px]">
          <div className="relative mr-2 flex h-14 w-14 flex-none flex-col items-center justify-center rounded-md border border-[#9b9b9b] bg-white [box-shadow:rgb(0,_0,_0)_2px_2px]">
            <img alt="" src="https://assets.website-files.com/63904f663019b0d8edf8d57c/6391586264bf263c3a734e6d_Group%2047875.png" className="inline-block h-8" />
          </div>
          <p className="ml-4 text-sm font-normal">Lorem ipsum dolor sit amet consectetur adipiscing elit ut aliquam, purus sit.</p>
        </a>
      </div>
      <div className="relative left-4 h-full max-h-[560px] w-[85%] md:left-0 md:w-[95%] lg:w-full">
        <img src="https://assets.website-files.com/63904f663019b0d8edf8d57c/63915d18de7d116535cb3813_magicpattern-am-yg8wLLIo-unsplash.jpg" alt="" className="relative mx-auto block h-[560px] w-full -rotate-[3.5deg] rounded-2xl object-cover" />
        <div className="absolute bottom-0 left-4 right-0 top-4 -z-10 h-full w-full rounded-2xl bg-black"></div>
      </div>
    </div>
  </div>
</section> */}





<section>

  <div className="mx-auto w-full max-w-7xl px-5 pt-16 md:px-10 md:pt-24 lg:pt-32">

    <div className="grid gap-16 md:grid-cols-2 md:gap-4 lg:grid-cols-[1fr_340px_1fr]">
 
      <div className="flex flex-col items-start gap-16 [grid-area:1/1/2/3] md:gap-24 md:[grid-area:1/1/2/2] lg:[grid-area:1/1/2/2]">
        <div className="flex flex-col gap-4">
          <div className="flex items-center gap-4">
            <div className="rounded-full bg-[#f2f2f7] p-2.5">
              <svg width="26" height="26" viewBox="0 0 26 26" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M23.5625 12.5938H18.9922C19.8544 11.4151 20.317 9.99158 20.3125 8.53125C20.3098 6.70042 19.5813 4.94535 18.2867 3.65076C16.9921 2.35617 15.2371 1.62769 13.4062 1.625C13.1908 1.625 12.9841 1.7106 12.8317 1.86298C12.6794 2.01535 12.5938 2.22201 12.5938 2.4375V7.00781C11.4151 6.14564 9.99158 5.683 8.53125 5.6875C6.70042 5.69019 4.94535 6.41867 3.65076 7.71326C2.35617 9.00785 1.62769 10.7629 1.625 12.5938C1.625 12.8092 1.7106 13.0159 1.86298 13.1683C2.01535 13.3206 2.22201 13.4062 2.4375 13.4062H7.00781C6.14564 14.5849 5.683 16.0084 5.6875 17.4688C5.69019 19.2996 6.41867 21.0546 7.71326 22.3492C9.00785 23.6438 10.7629 24.3723 12.5938 24.375C12.8092 24.375 13.0159 24.2894 13.1683 24.137C13.3206 23.9847 13.4062 23.778 13.4062 23.5625V18.9922C14.5849 19.8544 16.0084 20.317 17.4688 20.3125C19.2996 20.3098 21.0546 19.5813 22.3492 18.2867C23.6438 16.9921 24.3723 15.2371 24.375 13.4062C24.375 13.1908 24.2894 12.9841 24.137 12.8317C23.9847 12.6794 23.778 12.5938 23.5625 12.5938ZM8.53125 7.3125C9.30767 7.30929 10.0751 7.47897 10.7777 7.80923C11.4804 8.13949 12.1008 8.62204 12.5938 9.22188V11.7812H3.31094C3.50677 10.5369 4.14007 9.4033 5.09698 8.58416C6.05389 7.76502 7.27162 7.31411 8.53125 7.3125ZM17.4688 18.6875C16.6923 18.6907 15.9249 18.521 15.2223 18.1908C14.5196 17.8605 13.8992 17.378 13.4062 16.7781V14.2188H22.6891C22.4932 15.4631 21.8599 16.5967 20.903 17.4158C19.9461 18.235 18.7284 18.6859 17.4688 18.6875Z" fill="currentColor"></path>
              </svg>
            </div>
            <p className="max-w-xs text-customFooterBg md:max-w-[256px]">Over 50% of web activity as of 2023 is mobile users.</p>
          </div>
          <h3 className="text-2xl font-bold md:text-3xl">Mobile first design.</h3>
        </div>
        <div className="flex flex-col gap-4">
          <div className="flex items-center gap-4">
            <div className="rounded-full bg-[#f2f2f7] p-2.5">
              <svg width="26" height="26" viewBox="0 0 26 26" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M23.5625 12.5938H18.9922C19.8544 11.4151 20.317 9.99158 20.3125 8.53125C20.3098 6.70042 19.5813 4.94535 18.2867 3.65076C16.9921 2.35617 15.2371 1.62769 13.4062 1.625C13.1908 1.625 12.9841 1.7106 12.8317 1.86298C12.6794 2.01535 12.5938 2.22201 12.5938 2.4375V7.00781C11.4151 6.14564 9.99158 5.683 8.53125 5.6875C6.70042 5.69019 4.94535 6.41867 3.65076 7.71326C2.35617 9.00785 1.62769 10.7629 1.625 12.5938C1.625 12.8092 1.7106 13.0159 1.86298 13.1683C2.01535 13.3206 2.22201 13.4062 2.4375 13.4062H7.00781C6.14564 14.5849 5.683 16.0084 5.6875 17.4688C5.69019 19.2996 6.41867 21.0546 7.71326 22.3492C9.00785 23.6438 10.7629 24.3723 12.5938 24.375C12.8092 24.375 13.0159 24.2894 13.1683 24.137C13.3206 23.9847 13.4062 23.778 13.4062 23.5625V18.9922C14.5849 19.8544 16.0084 20.317 17.4688 20.3125C19.2996 20.3098 21.0546 19.5813 22.3492 18.2867C23.6438 16.9921 24.3723 15.2371 24.375 13.4062C24.375 13.1908 24.2894 12.9841 24.137 12.8317C23.9847 12.6794 23.778 12.5938 23.5625 12.5938ZM8.53125 7.3125C9.30767 7.30929 10.0751 7.47897 10.7777 7.80923C11.4804 8.13949 12.1008 8.62204 12.5938 9.22188V11.7812H3.31094C3.50677 10.5369 4.14007 9.4033 5.09698 8.58416C6.05389 7.76502 7.27162 7.31411 8.53125 7.3125ZM17.4688 18.6875C16.6923 18.6907 15.9249 18.521 15.2223 18.1908C14.5196 17.8605 13.8992 17.378 13.4062 16.7781V14.2188H22.6891C22.4932 15.4631 21.8599 16.5967 20.903 17.4158C19.9461 18.235 18.7284 18.6859 17.4688 18.6875Z" fill="currentColor"></path>
              </svg>
            </div>
            <p className="max-w-xs text-customFooterBg md:max-w-[256px]">Using various different technologies, your site will have optimised fonts, images, and other media.</p>
          </div>
          <h3 className="text-2xl font-bold md:text-3xl">Optimised websites.</h3>
        </div>
      </div>
   
      <div className="w-86 mt-4 h-[360px] bg-contain bg-[50%_100%] bg-no-repeat [grid-area:3/1/4/3] sm:mt-12 sm:h-[560px] sm:w-full md:mt-0 lg:[grid-area:1/2/1/3]  mb-4" style={{backgroundImage: "url('/Pill=False, Color=Blue.png')"}}></div>

      <div className="flex flex-col items-start gap-16 [grid-area:2/1/3/3] md:gap-24 md:[grid-area:1/2/2/3] lg:[grid-area:1/3/4/4]">
        <div className="flex flex-col gap-4 md:items-end">
          <div className="flex items-center gap-4 md:flex-row-reverse">
            <div className="rounded-full bg-[#f2f2f7] p-2.5">
              <svg width="26" height="26" viewBox="0 0 26 26" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M23.5625 12.5938H18.9922C19.8544 11.4151 20.317 9.99158 20.3125 8.53125C20.3098 6.70042 19.5813 4.94535 18.2867 3.65076C16.9921 2.35617 15.2371 1.62769 13.4062 1.625C13.1908 1.625 12.9841 1.7106 12.8317 1.86298C12.6794 2.01535 12.5938 2.22201 12.5938 2.4375V7.00781C11.4151 6.14564 9.99158 5.683 8.53125 5.6875C6.70042 5.69019 4.94535 6.41867 3.65076 7.71326C2.35617 9.00785 1.62769 10.7629 1.625 12.5938C1.625 12.8092 1.7106 13.0159 1.86298 13.1683C2.01535 13.3206 2.22201 13.4062 2.4375 13.4062H7.00781C6.14564 14.5849 5.683 16.0084 5.6875 17.4688C5.69019 19.2996 6.41867 21.0546 7.71326 22.3492C9.00785 23.6438 10.7629 24.3723 12.5938 24.375C12.8092 24.375 13.0159 24.2894 13.1683 24.137C13.3206 23.9847 13.4062 23.778 13.4062 23.5625V18.9922C14.5849 19.8544 16.0084 20.317 17.4688 20.3125C19.2996 20.3098 21.0546 19.5813 22.3492 18.2867C23.6438 16.9921 24.3723 15.2371 24.375 13.4062C24.375 13.1908 24.2894 12.9841 24.137 12.8317C23.9847 12.6794 23.778 12.5938 23.5625 12.5938ZM8.53125 7.3125C9.30767 7.30929 10.0751 7.47897 10.7777 7.80923C11.4804 8.13949 12.1008 8.62204 12.5938 9.22188V11.7812H3.31094C3.50677 10.5369 4.14007 9.4033 5.09698 8.58416C6.05389 7.76502 7.27162 7.31411 8.53125 7.3125ZM17.4688 18.6875C16.6923 18.6907 15.9249 18.521 15.2223 18.1908C14.5196 17.8605 13.8992 17.378 13.4062 16.7781V14.2188H22.6891C22.4932 15.4631 21.8599 16.5967 20.903 17.4158C19.9461 18.235 18.7284 18.6859 17.4688 18.6875Z" fill="currentColor"></path>
              </svg>
            </div>
            <p className="max-w-xs text-customFooterBg md:max-w-[256px] md:text-right">Using Google Analytics 4 and other analytics options.</p>
          </div>
          <h3 className="text-2xl font-bold md:text-right md:text-3xl">Performance Monitoring and Analytics</h3>
        </div>
        <div className="flex flex-col gap-4 md:items-end">
          <div className="flex items-center gap-4 md:flex-row-reverse">
            <div className="rounded-full bg-[#f2f2f7] p-2.5">
              <svg width="26" height="26" viewBox="0 0 26 26" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M23.5625 12.5938H18.9922C19.8544 11.4151 20.317 9.99158 20.3125 8.53125C20.3098 6.70042 19.5813 4.94535 18.2867 3.65076C16.9921 2.35617 15.2371 1.62769 13.4062 1.625C13.1908 1.625 12.9841 1.7106 12.8317 1.86298C12.6794 2.01535 12.5938 2.22201 12.5938 2.4375V7.00781C11.4151 6.14564 9.99158 5.683 8.53125 5.6875C6.70042 5.69019 4.94535 6.41867 3.65076 7.71326C2.35617 9.00785 1.62769 10.7629 1.625 12.5938C1.625 12.8092 1.7106 13.0159 1.86298 13.1683C2.01535 13.3206 2.22201 13.4062 2.4375 13.4062H7.00781C6.14564 14.5849 5.683 16.0084 5.6875 17.4688C5.69019 19.2996 6.41867 21.0546 7.71326 22.3492C9.00785 23.6438 10.7629 24.3723 12.5938 24.375C12.8092 24.375 13.0159 24.2894 13.1683 24.137C13.3206 23.9847 13.4062 23.778 13.4062 23.5625V18.9922C14.5849 19.8544 16.0084 20.317 17.4688 20.3125C19.2996 20.3098 21.0546 19.5813 22.3492 18.2867C23.6438 16.9921 24.3723 15.2371 24.375 13.4062C24.375 13.1908 24.2894 12.9841 24.137 12.8317C23.9847 12.6794 23.778 12.5938 23.5625 12.5938ZM8.53125 7.3125C9.30767 7.30929 10.0751 7.47897 10.7777 7.80923C11.4804 8.13949 12.1008 8.62204 12.5938 9.22188V11.7812H3.31094C3.50677 10.5369 4.14007 9.4033 5.09698 8.58416C6.05389 7.76502 7.27162 7.31411 8.53125 7.3125ZM17.4688 18.6875C16.6923 18.6907 15.9249 18.521 15.2223 18.1908C14.5196 17.8605 13.8992 17.378 13.4062 16.7781V14.2188H22.6891C22.4932 15.4631 21.8599 16.5967 20.903 17.4158C19.9461 18.235 18.7284 18.6859 17.4688 18.6875Z" fill="currentColor"></path>
              </svg>
            </div>
            <p className="max-w-xs text-customFooterBg md:max-w-[256px] md:text-right">Both bespoke custom design and template design available.</p>
          </div>
          <h3 className="text-2xl font-bold md:text-right md:text-3xl">Custom & Template design</h3>
        </div>
      </div>
    </div>
  </div>
</section>



<section className='bg-white'>

  <div className="mx-auto w-full max-w-7xl px-5 py-16 md:px-10 md:py-24 lg:py-32">

    <h2 className="items-center text-center text-3xl font-bold md:text-5xl">Our Simple Web Development Journey</h2>
    <p className="mx-auto mb-8 mt-4 max-w-lg text-center text-sm text-[#636262] sm:text-base md:mb-12">Embark on a collaborative journey with us, where ideas come to life. From concept to launch, your dream website awaits!</p>

    <ul className="grid gap-5 sm:grid-cols-2 md:grid-cols-4 md:gap-0">
      <li className="flex flex-col items-center gap-6 border-r-[1px] px-10 py-4 max-[767px]:p-8 max-[767px]:[border-right-style:none]">
        <h3 className=' text-center text-5xl '>1</h3>
        
        <p className="text-xl font-semibold">Initial Discovery Call</p>
        <p className="text-center text-sm text-[#636262]">Objective: Understand your goals, audience, and requirements.</p>
      </li>
      <li className="flex flex-col items-center gap-6 border-r-[1px] px-10 py-4 max-[767px]:p-8 max-[767px]:[border-right-style:none]">
      <h3 className=' text-center text-5xl '>2</h3>
        <p className="text-xl font-semibold text-center">Project Proposal </p>
        <p className="text-center text-sm text-[#636262]">Objective: Provide a detailed proposal outlining scope, timeline, and cost.</p>
      </li>
      <li className="flex flex-col items-center gap-6 border-r-[1px] px-10 py-4 max-[767px]:p-8 max-[767px]:[border-right-style:none]">
      <h3 className=' text-center text-5xl '>3</h3>
        <p className="text-xl font-semibold"> Design and Redefine</p>
        <p className="text-center text-sm text-[#636262]">Objective: Create a visual representation of your website&apos;s structure.</p>
      </li>
      <li className="flex flex-col items-center gap-6 px-10 py-4 max-[767px]:p-8 max-[767px]:[border-right-style:none]">
      <h3 className=' text-center text-5xl '>4</h3>
        <p className="text-xl font-semibold">Development Phase</p>
        <p className="text-center text-sm text-[#636262]">Objective: Transform the approved design into a fully functional website.</p>
      </li>
    </ul>
  </div>
</section>




<ContactForm />



   </>
  )
}
