import Layout from "../../components/layout/Layout";
import Herosection from "../../components/herosection/Herosection"
import Category from "../../components/./category/Category"
import HomePageProductCard from "../../components/homePageProductCard/HomePageProductCard";
import Track from "../../components/track/Track";
import Testimonial from "../../components/testimonial/Testimonial";
import Loader from "../../components/loader/Loader";
import { useContext } from "react";
import myContext from "../../context/myContext";



const HomePage = () => {
  const { loading, getAllProduct } = useContext(myContext);

    return(
        <Layout>
            <Herosection/>
            <Category/>
            <HomePageProductCard/>
           <Track/>
           <Testimonial/>
         {loading && getAllProduct.length === 0 && <Loader/>}
            </Layout>

    );
};
export default HomePage;        