import React from 'react';

const Contact = () => {
  return (
    <div className="brutalist-card h-full !bg-black !text-white !border-black dark:!border-white py-12 px-8 flex flex-col gap-12 items-center text-center" id="contact">
      
      <div className="flex w-full flex-col items-center">
        <h2 className="text-5xl md:text-8xl tracking-tighter text-[var(--accent)] leading-none mb-6">
          LET'S <br /> TALK.
        </h2>
        <a href="mailto:jallasampath29@gmail.com" className="text-lg md:text-2xl font-inter font-bold hover:underline underline-offset-8 mb-2 hover:text-[var(--accent)] transition-colors">
          jallasampath29@gmail.com
        </a>
        <a href="tel:7032311497" className="text-lg md:text-2xl font-inter font-bold hover:underline underline-offset-8 hover:text-[var(--accent)] transition-colors">
          +91 70323 11497
        </a>
      </div>

      <div className="w-full bg-white p-8 md:p-12 text-black border-4 border-black hover:border-[var(--accent)] transition-colors text-left">
        <form action="https://formsubmit.co/jallasampath29@gmail.com" method="POST" className="flex flex-col gap-6 font-inter">
          <input type="hidden" name="_captcha" value="false" />
          <input type="text" name="name" placeholder="NAME" required className="border-4 border-black bg-transparent p-4 uppercase font-bold focus:outline-none focus:border-[var(--accent)] transition-colors" />
          <input type="email" name="email" placeholder="EMAIL" required className="border-4 border-black bg-transparent p-4 uppercase font-bold focus:outline-none focus:border-[var(--accent)] transition-colors" />
          <textarea name="message" rows="4" placeholder="YOUR MESSAGE" required className="border-4 border-black bg-transparent p-4 uppercase font-bold focus:outline-none focus:border-[var(--accent)] transition-colors resize-none"></textarea>
          
          <button type="submit" className="bg-[var(--accent)] text-black uppercase font-black text-2xl py-6 mt-4 hover:bg-black hover:text-white transition-colors w-full border-4 border-black">
            Send
          </button>
        </form>
      </div>
    </div>
  );
};

export default Contact;
