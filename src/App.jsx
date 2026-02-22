import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router-dom";
import Maiin from "./Main/Maiin";
import Home from "./HomeComponent/Home";
import About from "./AboutComponent/About";
import Success from "./HomeComponent/Course/CourseFundaments";
import Freelancing from "./FreelancingComponent/Freelancing";
import Contact from "./ContactComponent/Contact";
import DiscountForm from "./Others/DiscountForm";
import CourseDetails from "./HomeComponent/Course/CourseDetails";
import Successstory from "./HomeComponent/SuccessStory/Successstory";

const App = () => {
  const router =createBrowserRouter([
    {
      path:'/',
      element:<Maiin/>,
      children:[
        {
          path:'/',
          element:<Home/>
        },
        {
          path:"/about",
          element:<About/>
        },
        {
          path:"/success",
          element:<Successstory/>
        },
        {
          path:"/frelancing",
          element:<Freelancing/>
        },
        {
          path:"/contact",
          element:<Contact/>

        },
        {
          path:'/discount',
          element:<DiscountForm/>
        },
        {
          path: '/:id',
          loader:({params})=>fetch(`http://localhost:5000/demo/${params.id}`),
          element:<CourseDetails/>
        }
      ]
    }
  ])
  return (
    <div className="bg-white text-black ">
    <RouterProvider router={router}></RouterProvider>
    </div>
  );
};

export default App;