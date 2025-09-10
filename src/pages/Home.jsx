import React from 'react'

import HeroSlider from "../components/HeroSlider";
import CategoryCard from "../components/CategoryCard";
import  useApi  from '../Hooks/use-api';
import Breadcrumbs from '../components/BreadCrumbs';

const Home = () => {
   const { data = {} } = useApi("/item/testing?keywords=&role=0&skip=1&limit=10");
  const products = data?.dataList || [];
  console.log("Products:", products);
  return (
    <div>
      <Breadcrumbs />
      <HeroSlider />
      <section className="max-w-7xl mx-auto py-10 px-4 flex">
        {/* <h2 className="text-xl font-bold mb-4">Shop Here</h2> */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {products.map((cat) => (
            <CategoryCard key={cat.id} category={cat} 
                          // categoryName={cat.categoryName}
                          // image_url={cat.image_url}
                          // category_description={cat.category_description}
                          // buy_price={cat.buy_price}
                          // quantity={cat.quantity}
            
            
            />
          ))}
        </div>
      </section>
    </div>
  );
};

export default Home;

