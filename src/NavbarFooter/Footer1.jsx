import footerImg from "../assets/footer img.png"
import { FaLocationDot } from "react-icons/fa6";
import { FaPhone } from "react-icons/fa6";
import { HiOutlineMailOpen } from "react-icons/hi";

const Footer1 = () => {
    return (
        <div className="bg-stone-800 font-serif">
            <div className=" flex justify-between p-12  ab">
            <img src={footerImg} alt=""  />
            <div className="text-center relative">
                <h1 className="text-white text-3xl mb-2">Admission Is Going on</h1>
                <p className="text-gray-400">Enroll to any online or offline course now, take one step <br />ahead towards a competent career</p>
              
            </div>
            <img src={footerImg} alt="" />
        </div>

        <div className="text-white flex justify-center ">
                    <button className="px-6 py-2 bg-transparent hover:bg-red-800 border-2 rounded-xl mr-5 text-xl font-semibold">Join Free Seminar</button>
                    <button className="px-6 py-2 bg-transparent hover:bg-red-400 border-2 rounded-xl text-xl font-semibold">Browse Course</button>
                </div >

                {/* FOOTER 1 DETAILS */}

                <div className="flex justify-around mt-10">

                <div className="flex flex-col gap-7">  
                    {/* DIV 1 */}
                    <h1 className="text-white text-2xl ">Contact</h1>

                   <div>
                   <p className="text-gray-400 flex gap-4 items-start"><FaLocationDot className="text-gray-400 mt-1"/> Head Office:<br/>Momtaz Plaza (4th Floor)<br/>House # 07 , Road # 04<br/>Dhanmondi, Dhaka- 1205</p>
                   </div>

                   <div>
                    <p className="text-gray-400 flex gap-4 items-start"><FaPhone className="text-gray-400 mt-2"/>+880 1777308777<br/>+880 1624666000<br/>+880 1624888444<br/>+880 1966177177<br/>+880 1625555444</p>
                   </div>

                   <div>
                   <p className="text-gray-400 flex gap-4 items-start">< HiOutlineMailOpen className="text-gray-400 mt-1"/>info@creativeitinstitute.com</p>
                   </div>
                </div>

                <div className="flex flex-col gap-5">

                    {/* DIV 2 */}
                    <h1 className="text-white text-2xl">Quick Links</h1>
                    <p className="text-gray-400 text-xl">Free Seminar Schedule</p>
                    <p className="text-gray-400 text-xl">Mentors</p>
                    <p className="text-gray-400 text-xl">Success Story</p>
                    <p className="text-gray-400 text-xl">Our Gallery</p>
                    <p className="text-gray-400 text-xl">FAQ</p>
                    <p className="text-gray-400 text-xl">Blog</p>
                </div>


                <div className="flex flex-col gap-5">

                    {/* DIV 3 */}
                    <h1 className="text-white text-2xl">Popular Courses</h1>
                    <p className="text-gray-400 text-xl">Web Development</p>
                    <p className="text-gray-400 text-xl">Professional Graphic Design</p>
                    <p className="text-gray-400 text-xl">Digital Marketing</p>
                    <p className="text-gray-400 text-xl">Mern Stack Development</p>
                    <p className="text-gray-400 text-xl">Motion Graphics</p>
                    <p className="text-gray-400 text-xl">Professional 3D Animation</p>
                </div>

                <div className="flex flex-col gap-5">

                    {/* DIV 4 */}
                        <h1 className="text-white text-2xl">Other</h1>
                        <p className="text-gray-400 text-xl">About Us</p>
                        <p className="text-gray-400 text-xl">Our Facility</p>
                        <p className="text-gray-400 text-xl">Our Achievement</p>
                        <p className="text-gray-400 text-xl">Career Placement</p>
                        <p className="text-gray-400 text-xl">Freelancing</p>
                        <p className="text-gray-400 text-xl">Students Feedback</p>
</div>
               
                </div>
        </div>
    );
};

export default Footer1;