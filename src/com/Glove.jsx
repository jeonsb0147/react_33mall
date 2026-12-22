import data from "../data";
import Card from "../com/Card";

// Import Swiper styles
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import { Autoplay, Pagination, Navigation } from "swiper/modules";

function Glove() {
  const result = data.filter((item) => {
    return item.list == "c";
  });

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
          <SwiperSlide className="g_bg1"></SwiperSlide>
          <SwiperSlide className="g_bg2"></SwiperSlide>
          <SwiperSlide className="g_bg3"></SwiperSlide>
        </Swiper>
      </div>
      <h3>글러브</h3>
      <ul className="contents">
        {result.map((item) => {
          return <Card item={item} />;
        })}
      </ul>
    </>
  );
}
export default Glove;
