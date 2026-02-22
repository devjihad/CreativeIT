import React from 'react';
import facility1 from '../assets/facility1.png'
import facility2 from '../assets/facility2.png'
import facility3 from '../assets/facility3.png'
const Facility = () => {
    return (
        <div>

            <div className='text-center mt-14  '>
                <h1 className='text-4xl font-bold mb-3'>Exclusive Solutions that Set Us Apart</h1>
                <p className='text-gray-700'>Our aim is to make your learning experience the best possible by providing you with additional facilities <br /> that will help you to grow without bounds.</p>
            </div>

            <div className="h-screen">
           <div className="pt-16 mt-10 font-serif flex justify-between gap-8 overflow-x-scroll px-28" id="review">

           <div  className="bg-red-50 px-5 py-10 rounded-xl w-[320px]">
            <img src={facility1} alt="" />
            <h1 className="text-black text-xl font-semibold my-4">Lifetime Support</h1>
            <p className="text-gray-700">
            Creative IT and its students share a lifetime bond. We strengthen our bond with you by providing lifelong support that helps you to overcome any problem in your career path even after completing your course. Our expert support team ensures 24-hour service to all of our students. The personalized feedback that you receive from us, helps you grow, every day. </p>
           </div>

           
           <div  className="bg-yellow-50 px-5 rounded-xl py-10 w-[320px]">
            <img src={facility2} alt="" />
            <h1 className="text-black text-xl font-semibold my-2">Career Placement Support</h1>
            <p className="text-gray-700">Our career placement department is ready to help you find a lucrative job. We ensure your resume gets into the hands of the right hiring manager. So far this department has helped more than 42000 students to find jobs in competitive global platforms. Promising a better future, we have successfully raised the job placement rate to 46% in 2024.</p>
           </div>


           <div  className="bg-blue-50 px-5 py-10 rounded-xl w-[320px]">
            <img src={facility3} alt="" />
            <h1 className="text-black text-xl font-semibold my-2">Class Videos</h1>
            <p className="text-gray-700">No need to worry if you miss a topic in the class. We record most of our classes so that students who miss a session can still get the information they need. They can watch the videos again and again until they understand the topic thoroughly. Our motto is to provide you a flexible learning experience to gradually improve your competence.</p>
           </div>

           </div>
        </div>
        </div>
    );
};

export default Facility;