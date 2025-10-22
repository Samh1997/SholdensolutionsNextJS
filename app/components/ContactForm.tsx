"use client"

import { useState } from "react";

export default function ContactForm(){
    const [fullname, setFullname] = useState("");
    const [email, setEmail] = useState("");
    const [subject, setSubject] = useState("");
    const [message, setMessage] = useState("");
    const [company, setCompany] = useState("");
    const [errors, setErrors] = useState({});
   
    interface TempErrors {
        fullname?: boolean;
        email?: boolean;
        
        message?: boolean;
      }
      
      const handleValidation = () => {
        let tempErrors: TempErrors = {}; // Define the type of tempErrors
      
        let isValid = true;
      
        if (fullname.length <= 0) {
          tempErrors["fullname"] = true;
          isValid = false;
        }
        if (email.length <= 0) {
          tempErrors["email"] = true;
          isValid = false;
        }
        
        if (message.length <= 0) {
          tempErrors["message"] = true;
          isValid = false;
        }
      
        setErrors({ ...tempErrors });
        console.log("errors", errors);
        return isValid;
      };
      


    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
      
        let isValidForm = handleValidation();
      
        if (!isValidForm) {
          return;
        }
      
        const res = await fetch("/api/", { // Adjusted endpoint to /api/handler
          body: JSON.stringify({
            fullname: fullname,
            subject: "subject",
            email: email,
            company: company,
            message: message,
          }),
          headers: {
            "Content-Type": "application/json",
          },
          method: "POST",
        });
      
        const { error } = await res.json();
        if (error) {
          console.log(error);
          return;
        }
      
        console.log("Email sent successfully");
      };




    return(
        <>
        
        
<section >
    
  <div className="mx-auto w-full max-w-7xl px-5 py-16 md:px-10 md:py-24 lg:py-32">
    <div className="">
      <div className="mx-auto max-w-3xl text-center">
        <h2 className="text-3xl font-bold md:text-5xl text-customFooterBg">Let&apos;s Connect</h2>
        <p className="mx-auto mb-12 mt-4 max-w-xl text-customFooterBg ">Have a question, project idea, or just want to say hello? Fill out the form below, and we&apos;ll get back to you as soon as possible. We&apos;re excited to hear from you!</p>
      </div>
      <form className="mb-4 text-left sm:px-4 md:px-20" name="wf-form-name" method="get" onSubmit={handleSubmit}>
        
          <div>
            <label htmlFor="name-2" className="mb-1 font-medium text-customFooterBg">Full Name</label>
            <input type="text" className="h-9 w-full bg-[#f2f2f7] px-3 py-6 text-sm text-[#333333]" placeholder="" required  value={fullname}
            onChange={(e) => {
              setFullname(e.target.value);
            }} />
          </div>
          
        
        <div className="mb-4">
          <label htmlFor="field" className="mb-1 font-medium text-customFooterBg">Company</label>
          <input type="text" className="h-9 w-full bg-[#f2f2f7] px-3 py-6 text-sm text-[#333333]" placeholder="" required name="company"
            value={company}
            onChange={(e) => {
              setCompany(e.target.value);
            }}/>
        </div>
        <div className="mb-4">
          <label htmlFor="field" className="mb-1 font-medium text-customFooterBg">Email</label>
          <input type="text" className="h-9 w-full bg-[#f2f2f7] px-3 py-6 text-sm text-[#333333]" placeholder="" required   name="email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
            }} />
        </div>
        <div className="mb-8">
          <label htmlFor="field" className="mb-1 font-medium text-customFooterBg">Message</label>
          <textarea  className="h-auto min-h-[186px] w-full overflow-auto bg-[#f2f2f7] px-3 py-2 text-sm text-[#333333]" name="message"
            value={message}
            onChange={(e) => {
              setMessage(e.target.value);
            }}></textarea>
        </div>
        {/* <label className="mb-1 flex pb-4 font-medium">
          <input type="checkbox" name="checkbox-3" />
          <span className="ml-4 inline-block cursor-pointer text-sm" >I agree with the <a href="#" className="font-bold text-[#0b0b1f]">Terms &amp; Conditions</a>
          </span>
        </label> */}
         {/* Submit button as a <button> element */}
  <button type="submit" className="mr-5 flex w-full items-center justify-center bg-customFooterBg px-8 py-4 font-semibold text-white transition [box-shadow:rgb(21,94,117)-8px_8px] hover:[box-shadow:rgb(171,_196,_245)_0px_0px] md:mr-6 lg:mr-8">
    <p className="mr-6 font-bold">Let&apos;s Talk</p>
    <svg fill="currentColor" viewBox="0 0 20 21" xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 flex-none">
      <title>Arrow Right</title>
      <polygon points="16.172 9 10.101 2.929 11.515 1.515 20 10 19.293 10.707 11.515 18.485 10.101 17.071 16.172 11 0 11 0 9"></polygon>
    </svg>
  </button>
      </form>
    </div>
  </div>
</section>
        </>
    )
}