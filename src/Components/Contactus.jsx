
import React, { useRef } from 'react';
import emailjs from '@emailjs/browser';



const Contactus = () => {
  
  const form = useRef();

  const sendEmail = (e) => {
submitForm =(e) =>{
   e.preventDefault();
if (e.target.value === ' ' ){
  return
  <div className='w-10 h-6 bg-red-300 text-black border-2 border-black rounded-2xl'>
<h3> className="bg-red-900" ⚠ Please enter your name.</h3>
  </div>
  
}}

    e.preventDefault();
    emailjs.sendForm('service_852v45i', 'template_7lgfmki', form.current, {
        publicKey: 'PDvYBlA1Q9QQ8ocnJ'
        
      })
      .then(
        () => {
          console.log('Thank you For Contacting Us'); 
          alert('Message sent successfully!');
        },
        (error) => {
          console.log('FAILED...', error.text); 
          alert('Failed to send message.');
        }
      );
  };
  return (
    <div>
        <section  className="bg-white dark:bg-gray-900">
  <div className="py-8 lg:py-16 px-4 mx-auto max-w-3xl">
    <h2 className="mb-4 text-4xl tracking-tight font-extrabold text-center text-blue-800 ">
      Contact Me
    </h2>
    <p className="mb-8 lg:mb-16 font-light text-center text-gray-500 dark:text-gray-400 sm:text-xl">
      Got a technical issue? Want to send feedback? Need
      details about our Business plan? Let us know.
    </p>
    <form ref={form} onSubmit={sendEmail} className="space-y-3">
      

      
      <div>
        <label
          htmlFor="name"
          className="block mb-2 text-sm font-medium text-gray-900 dark:text-gray-300"
        >
          Name
        </label>
        <input
          type="name"
          id="user_name"
          name="user_name"
          className="shadow-sm bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-primary-500 focus:border-primary-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-primary-500 dark:focus:border-primary-500 dark:shadow-sm-light"
          placeholder=""
          required=""
        />
      </div>
      <div>
       <label
          htmlFor="email"
          className="block mb-2 text-sm font-medium text-gray-900 dark:text-gray-300"
        >
          Email:
        </label>
        <input
          type="email"
          id="email"
          name="user_email"
          className="shadow-sm bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-primary-500 focus:border-primary-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-primary-500 dark:focus:border-primary-500 dark:shadow-sm-light"
          placeholder="name@gmail.com"
          required=""
        />
      </div>
      <div className="sm:col-span-2">
        <label
          htmlFor="message"
          className="block mb-2 text-sm font-medium text-gray-900 dark:text-gray-400"
        >
          Your message
        </label>
        <textarea
          id="message"
          name='message'
          rows={6}
          className="block p-2.5 w-full text-sm text-gray-900 bg-gray-50 rounded-lg shadow-sm border border-gray-300 focus:ring-primary-500 focus:border-primary-500 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-primary-500 dark:focus:border-primary-500"
          placeholder="Leave a comment..."
          defaultValue={""}
        />
      </div>
      <button onSubmit={() => {
        e.preventDefault();
       
      }}
        type="submit"
        className="text-white bg-blue-700 hover:bg-blue-800 border border-transparent shadow-sm font-medium rounded-lg text-sm px-4 py-2"
      >
        Send message
      </button>
    </form>
  </div>
</section>

    </div>
  )
}

export default Contactus;
