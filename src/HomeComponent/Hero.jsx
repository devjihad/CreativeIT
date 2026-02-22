import { FaBookmark } from "react-icons/fa";
import ReactPlayer from "react-player";
import img from '../assets/banner1742028562.jpg'
import img2 from '../assets/iso.png'
import Hero2 from "./Hero2";

const Hero = () => {
    return (
        <div className="bg-pink-50 px-10  font-serif h-[680px]">

            <h1 className="flex gap-2 items-center text-xl  font-semibold py-5"><FaBookmark className="text-red-600"/>Unleash Your Potetial</h1>     
            <div className=" flex gap-5 px-10">
            <div className="w-2/5">
                
                <h1 className="text-5xl font-bold">Become an IT Pro & Rule the <span className="text-red-700">Digital World</span></h1>
                <h1 className="py-5">With a vision to turn manpower into assets, Creative IT <br />Institute is ready to enhance your learning experience with  <br />skilled mentors and an updated curriculum. Pick your <br /> desired course from more than 45 trendy options.</h1>

                <div className="flex gap-5">
                    <div>
                    <button className='bg-red-600 px-5 py-2 rounded-xl text-white border-2 border-red-600 hover:bg-transparent hover:text-black'> Browse Course</button>
                    </div>
                    <button className='bg-red-600 px-5 py-2 rounded-xl text-white border-2 border-red-600 hover:bg-transparent hover:text-black'> Join free Semenir</button>
                </div>

            </div>

            <div className="py-5">
           <ReactPlayer
           className="  "
           url={"https://www.youtube.com/watch?v=TD_N2VR3P1s"}
           controls={true}
           playing={true}
           light={<img src={img} alt='Thumbnail' className="rounded-2xl"/>}
            
           />
           
            </div>
        </div>

        <div className="flex gap-3 py-3 pl-10">
            <img src={img2} alt="" />
            <h1 className="text-xl font-medium">One of the best ISO certified IT <br />
            Training Institutes in Bangladesh</h1>
        </div>
        <Hero2></Hero2>
       
        </div>
    );
};

export default Hero;