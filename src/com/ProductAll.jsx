import { useState } from "react";

// Import Swiper styles
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import { Autoplay, Pagination, Navigation } from "swiper/modules";

import data from "../data";
import Card from "../com/Card";

function ProductsAll() {
  const [list, setList] = useState("전체");

  let items = [];
  if (list == "전체") {
    items = data;
  } else {
    items = data.filter((pro) => {
      // console.log(pro);
      return pro.category == list;
    });
  }

  return (
    <>
      <div className="visual">
        <Swiper
          spaceBetween={30}
          centeredSlides={true}
          autoplay={{
            delay: 2500,
            disableOnInteraction: false,
          }}
          pagination={{
            clickable: true,
          }}
          navigation={true}
          modules={[Autoplay, Pagination, Navigation]}
          className="mySwiper"
        >
          <SwiperSlide className="bg1"></SwiperSlide>
          <SwiperSlide className="bg4"></SwiperSlide>
          <SwiperSlide className="bg3"></SwiperSlide>
          <SwiperSlide className="bg2"></SwiperSlide>
        </Swiper>
      </div>
      <div className="contents-bg">
        <h3>전체 상품</h3>
        <ul className="contents">
          {items.map((item) => {
            return <Card item={item} />;
          })}
        </ul>
      </div>
    </>
  );
}
export default ProductsAll;
