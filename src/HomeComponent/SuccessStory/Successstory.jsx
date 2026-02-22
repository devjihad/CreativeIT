import React from 'react';
import ReactPlayer from 'react-player';
import baner from '../../assets/1ban.jpg'
import baner2 from '../../assets/banner2.jpg'
import baner3 from '../../assets/banner3.jpg'
import baner4 from '../../assets/banner4.jpg'


const Successstory = () => {
    return (
        <div className='font-serif mt-20 shadow-2xl m-5 rounded-2xl bg-slate-100 shadow-zinc-900'>
            <div className='text-center'>
                <h1 className='text-5xl font-bold my-5 pt-8'>Success Stories</h1>
                <p className='text-gray-600'>The presence of our students in the ever expanding IT industry motivates us, drives us to guide more <br /> people towards a sustainable future.</p>
            </div>

            <div className='grid grid-cols-2 px-10 my-10 pb-10'>
                <ReactPlayer 
                className='leading-9 h-[450px] w-[580px] '
                url={'https://www.youtube.com/watch?v=0VlxyVEJe-E'}
                height={'350px'}
                width={'550px'}
                controls={true}
                playing={true}
                light={<img src={baner} className='rounded-2xl'/>}
                />


                <ReactPlayer 
                // className='leading-9'
                url={'https://www.youtube.com/watch?v=7ekDnPo2H20'}
                controls={true}
                height={'350px'}
                width={'550px'}
                playing={true}
                light={<img src={baner2} className='rounded-2xl'/>}
                />


                <ReactPlayer 
                url={'https://www.youtube.com/watch?v=wzi_ZZm_p2o'}
                controls={true}
                playing={true}
                height={'350px'}
                width={'550px'}
                light={<img src={baner3} className='rounded-2xl'/>}
                />


                <ReactPlayer 
                url={'https://www.youtube.com/watch?v=AieDYWGMfw4'}
                controls={true}
                playing={true}
                height={'350px'}
                width={'550px'}
                light={<img src={baner4} className='rounded-2xl'/>}
                />
              
            </div>

          <div className='flex justify-center pb-10'>
          <button className='bg-red-600 px-8 py-4 rounded-xl text-white border-2 border-red-600 hover:bg-transparent hover:text-black'>See more</button>
          </div>
        </div>
    );
};

export default Successstory;