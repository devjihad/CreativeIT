import React from 'react';
import Successe from './CourseFundaments';



const Course = () => {
    return (
        <div className='h-[1000px] bg-slate-50 mt-36 max-w-6xl rounded-2xl mx-auto shadow-2xl shadow-zinc-900 font-serif overflow-y-scroll'>
            <h1 className='text-4xl font-bold text-center pt-10 pb-5 '>Popular Courses</h1>
            <p className='text-gray-700 text-center pb-14'>We have designed our courses with the most demanding professional skills. The knowledge, <br /> experience, and expertise gained through the program will ensure your desired job in the global market. <br /> From the list below you can enroll to any online or offline courses at any time.</p>

            {/* <hr className='border-2 border-black'/> */}

           <div className='py-10'>
            <Successe />
           </div>
        </div>
    );
};

export default Course;