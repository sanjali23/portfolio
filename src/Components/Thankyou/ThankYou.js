import React from "react";
import "./thankyou.css";
const ThankYou = () => {
  return (
    //         <section className='my-12 py-2 thankyou-text flex gap-2 border-t border-b'>
    //         <span className='text-lg font-syne uppercase text-white'>Thank you for visiting my digital realm
    // </span>
    // <img className='w-3' src='https://www.antarabhargava.com/icons/star.svg'/>
    // <span className='text-lg font-syne uppercase text-white'>Thank you for visiting my digital realm
    // </span>
    // <img className='w-3' src='https://www.antarabhargava.com/icons/star.svg'/><span className='text-lg font-syne uppercase text-white'>Thank you for visiting my digital realm
    // </span>
    // <img className='w-3' src='https://www.antarabhargava.com/icons/star.svg'/><span className='text-lg font-syne uppercase text-white'>Thank you for visiting my digital realm
    // </span>
    // <img className='w-3' src='https://www.antarabhargava.com/icons/star.svg'/>

    //         </section>
    <div className="thankyou-container font-syne uppercase text-white lg:my-12 md:my-12 my-6 py-2  border-t border-b">
      <div class="thankyou-marquee">
        <div class="thankyou-track">
          <div class="thankyou-content flex">
            {/* 8 identical copies: the track scrolls -50%, so an even count loops seamlessly */}
            {Array.from({ length: 8 }).map((_, i) => (
              <React.Fragment key={i}>
                &nbsp;&nbsp;&nbsp;Got an idea? Let's make it real&nbsp;&nbsp;&nbsp;
                <img className="w-3" src="/star.svg" alt="" />
              </React.Fragment>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
export default ThankYou;
