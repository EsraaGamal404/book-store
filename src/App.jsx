import React from "react";
import Hero from "./Components/Hero.jsx";
import Navbar from "./Components/Navbar/Navbar.jsx";
import Services from "./Components/Services.jsx";
import Banner from "./Components/Banner.jsx";
import AppStore from "./Components/AppStore.jsx";
import Testimonial from "./Components/Testimonial.jsx";
import Footer from "./Components/Footer.jsx";
import AOS from "aos";
import "aos/dist/aos.css";
import OrderPopup from "./Components/OrderPopup.jsx";
import Books from "./Components/Books.jsx";

const App = () => {
  const [orderPopup, setOrderPopup] = React.useState(false);
const [ordersCount, setOrdersCount] = React.useState(0);

  const handleOrderPopup = () => {
    setOrderPopup(!orderPopup);
  };

  React.useEffect(() => {
    AOS.init({
      offset: 100,
      duration: 800,
      easing: "ease-in-sine",
      delay: 100,
    });
    AOS.refresh();
  }, []);

  return (
    <div className="bg-white dark:bg-gray-900 dark:text-white duration-200">
      <Navbar ordersCount={ordersCount} />
      <Hero handleOrderPopup={handleOrderPopup} />
      <Services handleOrderPopup={handleOrderPopup} />
      <Banner />
      <AppStore />
      <Books />
      <Testimonial />
      <Footer />
      <OrderPopup
  orderPopup={orderPopup}
  setOrderPopup={setOrderPopup}
  setOrdersCount={setOrdersCount}
/>

    </div>
  );
};

export default App;