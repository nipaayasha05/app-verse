import React from "react";
import { Swiper } from "swiper/react";
import { Autoplay, Navigation, Pagination } from "swiper/modules";
import { SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";

const Slider = () => {
  return (
    <div className="   ">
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
        className="mySwiper min-h-[70vh]"
      >
        <SwiperSlide>
          <img
            className=" mx-auto w-11/12 h-[70vh]  "
            src={`https://media.istockphoto.com/id/1183626105/vector/creative-vector-illustration-for-medical-record.jpg?s=612x612&w=0&k=20&c=K0zKotj5sodwVIvhGIc_vLunxnVyE0Z_lWg1jjs_TW4=`}
            alt=""
          />
        </SwiperSlide>
        <SwiperSlide>
          <img
            className=" mx-auto w-11/12 h-[70vh]  "
            src={`https://img.freepik.com/free-vector/medical-booking-app-interface-template_23-2148571660.jpg?t=st=1746571613~exp=1746575213~hmac=38c369cfd006672d3d6917e84d6515c79871a438395cbc542e3a9721c0374b7b&w=996`}
            alt=""
          />
        </SwiperSlide>
        <SwiperSlide>
          <img
            className=" mx-auto  w-11/12 h-[70vh]  "
            src={`https://img.freepik.com/free-vector/charity-app-concept_23-2148629239.jpg?t=st=1746571321~exp=1746574921~hmac=33c86319d5aa2c7c94429e3f0d6dfe431fc341aa562159bcda069f25e1fbf43e&w=996`}
            alt=""
          />
        </SwiperSlide>
        <SwiperSlide>
          <img
            className=" mx-auto w-11/12  h-[70vh] "
            src={`https://img.freepik.com/free-vector/goals-habits-tracking-app_23-2148655479.jpg?t=st=1746571264~exp=1746574864~hmac=da031ed185c0ab71cb6cc1445a6610cef50b57ec1f0716724ce04c7e2ad3b522&w=996`}
            alt=""
          />
        </SwiperSlide>
      </Swiper>
    </div>
  );
};

export default Slider;
