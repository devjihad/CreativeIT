import React from 'react';
import Hero from './Hero';
import Review from './Review';
import Success from './SuccessStory/Successstory';
import Facility from './Facility';
import Course from './Course/Course';
import Successstory from './SuccessStory/Successstory';

const Home = () => {
    return (
        <div>
            <Hero/>
            <Course/>
            <Review/>
            <Successstory/>
            <Facility/>
        </div>
    );
};

export default Home;