import { useEffect, useState, useRef } from "react";
import "./App.css";


import banner from "./assets/images/section.jpeg";
import menu from "./assets/images/messi-logo-inter.png";
import logo from "./assets/images/biglogo.png";
import messi from "./assets/images/messifont.png";
import pic from "./assets/images/logo.png";
import iphone from "./assets/images/iphone logo.png";
import barca from "./assets/images/barca.png";
import mls from "./assets/images/mls.png";
import lafc from "./assets/images/LAFC logo.png";
import photo from "./assets/images/Messi-INTER-silueta.png";
import goal from "./assets/images/team.jpeg";
import pic1 from "./assets/images/imessi.jpeg";
import pic2 from "./assets/images/pic2.jpeg";
import pic3 from "./assets/images/pic3.jpeg";
import sweat from "./assets/images/sweat.png";
import pant from "./assets/images/pant.png";
import tshirt from "./assets/images/tshirt.png";
import frenchpant from "./assets/images/frenchpant.png";
import whiteshirt from "./assets/images/whiteshirtmessi.png";
import messiside from "./assets/images/messisideshot.jpeg";
import croppedlogo from "./assets/images/croppedmessilogo.png";
import full from "./assets/images/photo (2).png";
import mas from "./assets/images/mas.jpg";
import blue from "./assets/images/bluephoto.jpg";
import phot from "./assets/images/10logo.png";
import para from "./assets/images/para.png";
import phot1 from "./assets/images/messi1.jpg";
import phot2 from "./assets/images/messi2.jpg";
import phot3 from "./assets/images/messi3.jpg";
import phot4 from "./assets/images/messi4.jpg";
import phot5 from "./assets/images/messi5.jpg";
import phot6 from "./assets/images/messi6.jpg";
import phot7 from "./assets/images/messi7.jpg";
import phot8 from "./assets/images/messi8.jpg";
import phot9 from "./assets/images/messi9.jpg";
import phot10 from "./assets/images/messi10.jpg";
import phot11 from "./assets/images/messi11.jpg";
import phot12 from "./assets/images/messi12.jpg";
import adidas from "./assets/images/adidas.png";
import bitget from "./assets/images/bitget.png";
import lays from "./assets/images/lays.png";
import efootball from "./assets/images/efootball.png";
import mass from "./assets/images/mass.png";
import ultra from "./assets/images/ultra.png";
import mastercard from "./assets/images/mastercard.png";
import mlss from "./assets/images/mlss.png";
import nothing from "./assets/images/nothing.png";
import pes from "./assets/images/pes.png";
import rock from "./assets/images/rock.png";
import du from "./assets/images/du.png";
import facebook from "./assets/images/facebook.png";
import instagram from "./assets/images/instagram.png";
import youtube from "./assets/images/youtube.png";

function Home() {
  const [time, setTime] = useState("");
  const [showAll, setShowAll] = useState(false);
  

  useEffect(() => {
    const interval = setInterval(() => {
      const now = new Date();

      let hours = now.getHours();
      const minutes = now.getMinutes();
      const seconds = now.getSeconds();

      const ampm = hours >= 12 ? "PM" : "AM";

      // Convert 24hr to 12hr format
      hours = hours % 12;
      hours = hours ? hours : 12; // if 0 make it 12

      const formattedTime =
        `${String(hours).padStart(2, "0")}:` +
        `${String(minutes).padStart(2, "0")}:` +
        `${String(seconds).padStart(2, "0")} ${ampm}`;

      setTime(formattedTime);
    }, 1000);

    return () => clearInterval(interval);
  }, []);
  const sectionRef = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
        }
      },
      { threshold: 0.2 },
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);
  const statsRef = useRef(null);
  const [statsVisible, setStatsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStatsVisible(true);
        }
      },
      { threshold: 0.3 },
    );

    if (statsRef.current) {
      observer.observe(statsRef.current);
    }

    return () => observer.disconnect();
  }, []);
  const [goals, setGoals] = useState(0);
  const [assists, setAssists] = useState(0);
  const [matches, setMatches] = useState(0);
  const [titles, setTitles] = useState(0);

  useEffect(() => {
    if (statsVisible) {
      animateValue(setGoals, 77);
      animateValue(setAssists, 44);
      animateValue(setMatches, 88);
      animateValue(setTitles, 40);
    }
  }, [statsVisible]);

  const animateValue = (setter, target) => {
    let start = 0;
    const duration = 1500;
    const increment = target / (duration / 20);

    const counter = setInterval(() => {
      start += increment;
      if (start >= target) {
        setter(target);
        clearInterval(counter);
      } else {
        setter(Math.floor(start));
      }
    }, 16);
  };
const [scrollY, setScrollY] = useState(0);

useEffect(() => {
  const handleScroll = () => {
    requestAnimationFrame(() => {
      setScrollY(window.scrollY);
    });
  };

  window.addEventListener("scroll", handleScroll);

  return () => window.removeEventListener("scroll", handleScroll);
}, []);

  return (
    <>
      <div
        style={{ backgroundImage: `url(${banner})` }}
        className="relative h-screen w-full bg-center bg-cover overflow-hidden  bg-animate"
      >
        <div className="absolute inset-0 bg-black/30"></div>

        <div className="absolute  top-0 left-0 w-full flex justify-between items-start px-8 py-6 text-white z-10 ">
          <div className="flex items-center gap-2 text-lg font-semibold animate-menu ">
            <img
              src={menu}
              alt="menu icon"
              className="w-6 h-5 animate-smallogo"
            />
            <span>MENU</span>
          </div>
          <div className="flex flex-col items-end gap-6">
            <div className="flex gap-4 text-lg font-medium animate-span  ">
              <span className="opacity-70">CAT</span>
              <span className="font-bold">ENG</span>
              <span className="opacity-70">ESP</span>
            </div>
   
            <img
              src={logo}
              alt="big logo"
              className="w-34 h-49 object-contain opacity-50 animate-logo "
            />
          </div>
        </div>
        <div className="absolute bottom-10 right-4 sm:right-8 md:right-16  text-white z-10 text-right ">
          <p className="tracking-[0.7em] text-4xl mb-2 animate-lionel">
            LIONEL
          </p>
          <img
            src={messi}
            alt="messi font"
            className="w-36 md:w-40 lg:w-95 animate-messi "
          />
        </div>
      </div>
      <div className="w-full bg-[#1a1618] text-white py-6 px-8">
        <div className="flex flex-wrap items-center justify-center gap-8">
          <h2 className="text-pink-400 font-bold font-italic tracking-widest text-4xl">
            <em>
              {" "}
              NEXT <span className="text-white">MATCH</span> {time}
            </em>
          </h2>
        </div>
      </div>
      <div className="w-full min-h-screen bg-[#bfc7ce] flex items-center relative overflow-hidden">
        <div className="w-full min-h-screen bg-[#bfc7ce] flex flex-col lg:flex-row items-center relative overflow-hidden px-4 sm:px-8">
          <img
            src={photo}
            alt="Messi"
              style={{
    transform: `translateY(${scrollY * 0.15}px)`
  }}
            className="relative lg:absolute lg:-left-8 bottom-0 h-[300px] sm:h-[400px] md:h-[500px] lg:h-[783px] object-contain object-contain transition-transform duration-75"
          />

         <div
  style={{
    transform: `translateY(${scrollY * 0.1}px)`
  }}
  className="relative lg:absolute lg:left-10 lg:top-1/2 text-center lg:text-left mt-10 lg:mt-0 translate-y-1/2 transition-transform duration-75"
>
            <h1 className="text-5xl  bg-white w-120 items-center font-light text-[#E284A5] tracking-wider">
              WELCOME TO THE
            </h1>

            <div className="bg-[#E284A5]  mt-1 px-24 py-4 w-fit">
              <h2 className="text-4xl font-bold text-[#221F20] tracking-wide">
                LEO MESSI WEBSITE
              </h2>
            </div>
          </div>
        </div>

        <div className="w-full lg:w-1/2 flex flex-col lg:flex-row justify-center mt-10 lg:mt-0  items-end gap-4 pr-42">
          <div
            className="w-full sm:w-[320px] bg-[#4a4749] text-center text-white relative   hover:bg-black 
                transition-all duration-500 ease-in-out 
               cursor-pointer  "
          >
            <div
              className="absolute -top-10 left-1/2 -translate-x-1/2 
                  bg-pink-400 text-black w-24 h-[95px]
                  flex flex-col items-center justify-center 
                  rounded-sm shadow-md"
            >
              <h1 className="text-4xl font-bold">07</h1>
              <p className="text-sm tracking-widest font-semibold text-white">
                FEB
              </p>
            </div>

            <p className="text-pink-400 mt-13 font-semibold uppercase">
              Finished
            </p>

            <h2 className="text-[#E284A5] text-3xl mt-4 font-semibold">
              Friendly match
            </h2>

            <p className="text-white mt-2 text-2xl">Friendly match</p>

            <div className="mt-6 flex flex-col items-center relative">
              <img src={barca} alt="Barcelona" className="w-10 h-10" />
              <h3 className="text-3xl font-bold mt-2 mr-28">
                Barcelona <br /> Guayaquil
              </h3>
              <div
                className="absolute right-0 top-[52px] bg-white text-[#211f20] 
                    w-6 h-9 flex items-center justify-center 
                    font-bold rounded-sm"
              >
                2
              </div>
            </div>

            <p className="text-xl font-semibold my-4">-</p>

            <div className="flex flex-col items-center relative">
              <h3 className="text-3xl font-bold mt-2">Inter Miami</h3>
              <img
                src="https://upload.wikimedia.org/wikipedia/en/5/5c/Inter_Miami_CF_logo.svg"
                alt="Inter Miami"
                className="w-10 h-10 mt-3"
              />

              <div
                className="absolute right-5 top-2 bg-white text-[#211f20] 
                    w-6 h-9 flex items-center justify-center 
                    font-bold rounded-sm"
              >
                2
              </div>
            </div>
            <div className="mt-6 flex justify-center">
              <div
                className="bg-white text-black rounded-full 
                    flex items-center  shadow-md mx-8 my-2 py-1 h-9 gap-1
                      transition-all duration-500 ease-in-out
                hover:scale-130 hover:shadow-x1
                cursor-pointer"
              >
                <img src={iphone} alt="Apple TV" className="w-10 h-10 ml-9" />
                <span className="font-bold">TV</span>
                <span className="border-l border-gray-400 h-5"></span>
                <img src={mls} alt="mls log" className="w-6 h-5" />
                <span className="text-sm font-semibold mr-12">Season Pass</span>
              </div>
            </div>
          </div>

          <div
            className="w-full sm:w-[320px] bg-[#4a4749] text-center text-white relative scale-100 
                 hover:bg-black 
                transition-all duration-500 ease-in-out 
               cursor-pointer"
          >
            <div
              className="absolute -top-5 left-1/2 -translate-x-1/2 
                      bg-pink-400 text-black w-24 h-23
                      flex flex-col items-center justify-center 
                      rounded-sm shadow-md"
            >
              <h1 className="text-4xl font-bold ">13</h1>
              <p className="text-sm tracking-widest font-semibold text-white">
                FEB
              </p>
            </div>

            <p className="text-pink-400 mt-17 font-semibold">
              20:00 <span className="text-sm">GMT -5</span>
            </p>

            <h2 className="text-[#E284A5] text-3xl mt-6 font-semibold">
              Friendly match
            </h2>

            <p className="text-white mt-2 text-2xl">Friendly match</p>

            <div className="mt-6 flex flex-col items-center">
              <img
                src="https://upload.wikimedia.org/wikipedia/en/5/5c/Inter_Miami_CF_logo.svg"
                alt="Inter Miami"
                className="w-14 h-14"
              />
              <h3 className="text-3xl font-bold mt-3">Inter Miami</h3>
            </div>

            <p className="text-2xl font-semibold mt-4">VS</p>

            <div className="mt-4 flex flex-col ">
              <h3 className="text-3xl font-bold mt--5 ">
                Independiente <br /> del Valle
              </h3>
              <img src={pic} alt="Independiente" className="w-21 h-21 ml-20" />
              <div
                className="bg-white text-black rounded-full mx-9 my-2 py-1 h-12 flex justify-center items-center gap-1 
                 transition-all duration-500 ease-in-out
                hover:scale-140 hover:shadow-x1
                cursor-pointer"
              >
                <img src={iphone} alt="" className="w-10 h-10 ml-9" />
                <span className="font-bold "> TV</span>
                <span className="border-l border-gray-400 h-5 "></span>
                <img src={mls} alt="mls log" className="w-6 h-5" />
                <span className="text-sm font-semibold mr-12">
                  {" "}
                  Season Pass
                </span>
              </div>
            </div>
          </div>
          <div
            className="w-full sm:w-[320px] bg-[#4a4749] text-center text-white relative  hover:bg-black 
                transition-all duration-300 ease-in-out 
               cursor-pointer  "
          >
            <div
              className="absolute -top-10 left-1/2 -translate-x-1/2 
                  bg-pink-400 text-black w-24 h-23
                  flex flex-col items-center justify-center 
                  rounded-sm shadow-md"
            >
              <h1 className="text-4xl font-bold">21</h1>
              <p className="text-sm tracking-widest font-semibold text-white">
                FEB
              </p>
            </div>

            <p className="text-pink-400 mt-12 font-semibold uppercase">
              20:30 <span className="text-sm">GMT -5</span>
            </p>

            <h2 className="text-[#E284A5] text-3xl mt-4 font-semibold">
              Matchday 1
            </h2>

            <p className="text-white mt-2 text-lg">MLS</p>

            <div className="mt-6 flex flex-col items-center relative">
              <img src={lafc} alt="lafc" className="w-10 h-10" />
              <h3 className="text-3xl font-bold mt-2 ">LAFC</h3>
              <p className="text-1xl font-semibold mt-4">VS</p>
            </div>
            <p className="text-xl font-semibold my-4"></p>
            <div className="flex flex-col items-center relative">
              <h3 className="text-3xl font-bold mt-2">Inter Miami</h3>
              <img
                src="https://upload.wikimedia.org/wikipedia/en/5/5c/Inter_Miami_CF_logo.svg"
                alt="Inter Miami"
                className="w-10 h-10 mt-3"
              />
            </div>
            <div className="mt-6 flex justify-center">
              <div
                className="bg-white text-black rounded-full 
                    flex items-center  shadow-md mx-8 my-2 py-1 h-9 gap-1
                         transition-all duration-300 ease-in-out
                hover:scale-125 hover:shadow-x1
                cursor-pointer"
              >
                <img src={iphone} alt="Apple TV" className="w-10 h-10 ml-9" />
                <span className="font-bold">TV</span>
                <span className="border-l border-gray-400 h-5"></span>
                <img src={mls} alt="mls log" className="w-6 h-5" />
                <span className="text-sm font-semibold mr-22">Season Pass</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div
        id="newsSection"
        ref={sectionRef}
        className="w-full py-20 px-16 relative overflow-hidden"
      >
        <div
          className={`absolute top-0 left-0 h-full bg-black transition-all duration-1500 ease-out
    ${visible ? "w-[70%]" : "w-0"} z-0`}
        ></div>

        <div className="relative z-10">
          <h2 className="text-[#E284A5] text-3xl font-extrabold">NEWS</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="col-span-1 relative overflow-hidden">
              <img
                src={goal}
                alt="news"
                className="w-full h-[410px] object-cover"
              />

              <div className="absolute inset-0 p-8 flex flex-col justify-center">
                <div
                  className={`bg-white h-90 p-6 transition-all duration-2000 ease-in-out
  ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
                >
                  <h2 className="text-3xl font-bold text-[#E284A5] leading-snug">
                    GOAL AND ASSIST FROM LEO AGAINST BARCELONA DE GUAYAQUIL
                  </h2>

                  <p className="text-m text-[#E284A5] mt-4">
                    Leo scored and provided an assist in Inter Miami’s 2-2
                    draw...
                  </p>
                </div>
              </div>
            </div>

            <div className="col-span-2 space-y-8">
              <div className="flex overflow-hidden group">
                <img src={pic1} alt="" className="w-[35%] h-49 object-cover" />

                <div className="w-1/2 p-8 flex items-center">
                  <h3 className="text-2xl font-bold text-[#E284A5]">
                    LEO VISITS ECUADOR IN INTER MIAMI’S THIRD PRESEASON
                  </h3>
                </div>
              </div>

              <div className="flex bg-white overflow-hidden group">
                <div className="w-1/2 p-8 flex items-center">
                  <h3 className="text-2xl font-bold text-[#E284A5]">
                    LEO CLAIMS THE WIN IN THE ‘MATCH OF HISTORY’
                  </h3>
                </div>

                <img src={pic2} alt="" className="w-[35%] h-49 object-cover" />
              </div>
            </div>

            <div className="relative group overflow-hidden bg-white">
              <img src={pic3} alt="" className="w-[53%] h-48 object-cover" />

              <div className="p-6">
                <h3 className="text-xl font-bold text-[#E284A5]">
                  LEO LANDS IN COLOMBIA FOR A FRIENDLY
                </h3>
              </div>
            </div>

            <div className="relative group overflow-hidden text-white">
              <img src={goal} alt="" className="w-full h-48 object-cover" />

              <div className="absolute inset-0 p-6 flex flex-col justify-center">
                <h3 className="text-xl font-bold">
                  LEO KICKS OFF THE 2026 SEASON AGAINST ALIANZA LIMA
                </h3>
              </div>
            </div>
          </div>

          <div className="flex justify-end mt-6">
            <button className="bg-[#E284A5] text-white px-6 py-2 rounded-md">
              More news
            </button>
          </div>
        </div>
      </div>

      <div className="flex h-[330px] w-full overflow-hidden mt-7 ">
        <div className="relative w-[44%]  ">
          <video autoPlay loop muted playsInline>
            <source
              src="/src/assets/images/Messi_Green_23_Messicom_T.mp4
          "
              className='"absolute w-full  object-center  "'
              type="video/mp4"
            />
          </video>

          <div className="absolute  bg-black"></div>

          <div className="relative z-10 flex flex-col items-center  h-full text-white"></div>
        </div>

        <div className="w-3/4  bg-blue-400  relative p-10">
          <h1 className="text-2xl font-bold text-center text-gray-900 mb-10">
            The Messi Store
          </h1>

          <div className="flex justify-center items-center -mt-5 ">
            <div className="flex ">
              <img
                src={sweat}
                alt="shirt"
                className="h-45  transition-all duration-500 ease-in-out
                hover:scale-140 hover:shadow-x1
                cursor-pointer "
              />
              <img
                src={pant}
                alt="pants"
                className="h-45  transition-all duration-500 ease-in-out
                hover:scale-140 hover:shadow-x1
                cursor-pointer"
              />
              <img
                src={tshirt}
                alt="tshirt"
                className="h-45  transition-all duration-500 ease-in-out
                hover:scale-140 hover:shadow-x1
                cursor-pointer"
              />
              <img
                src={frenchpant}
                alt="joggers"
                className="h-45  transition-all duration-500 ease-in-out
                hover:scale-140 hover:shadow-x1
                cursor-pointer"
              />
            </div>
            <div className="">
              <img
                src={whiteshirt}
                alt="whiteshirt"
                className=" ml-31 h-72 -mt-12  animate-[fadeIn_5s_ease-in-out_1]   "
              />
            </div>
          </div>
        </div>
      </div>
      <div className="w-full bg-gray-100 py-20 px-10">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <div className="text-center md:text-center">
            <h2 className="text-3xl font-semibold tracking-wide text-gray-800 ">
              THE MESSI BRAND
            </h2>

            <div className="w-16 h-1 bg-[#9abcd7] mx-auto md:mx-65 my-4"></div>

            <p className="text-gray-600 leading-7 text-m">
              The Messi Brand. Our chief brand goal is to extend the core of
              Leo’s values, vision, and sportsmanship from the pitch to the
              apparel. The Messi Brand is a direct reflection of the qualities
              Leo Messi demonstrates on and off the pitch: we specialize in
              creating innovative, premium lifestyle clothing with high quality
              and precision detail in every stitch. We strive for excellence,
              precision, and humility in everything we do.
            </p>

            <a
              href="https://www.themessistore.com"
              target="_blank"
              rel="noopener noreferrer"
              className=" bg-pink-300 mt-6 text-white px-5 py-2 rounded-md inline-block 
           transition-all duration-300 ease-in-out
                hover:scale-110 hover:shadow-x1
                cursor-pointer"
            >
              www.themessistore.com
            </a>
          </div>
          <div>
            <video
              src="/src/assets/images/The-Messi-Collection-by-The-Messi-Store.mp4"
              controls
              className="w-full h-auto rounded-lg shadow-lg"
            ></video>
          </div>
        </div>
      </div>
      <div
        className="h-[800px] bg-cover bg-center text-white relative"
        style={{ backgroundImage: `url(${messiside})` }}
      >
        <div className="absolute inset-0 bg-black/40"></div>

        <div className="relative z-10 px-10 py-8">
          <div className="flex  items-center gap-15 ">
            <h1 className="text-4xl font-bold text-[#E284A5] tracking-wider">
              MESSI STATS
            </h1>

            <div className="space-x-6 text-lg font-semibold ">
              <span className="hover:text-pink-400 cursor-pointer">BAR</span>
              <span className="hover:text-pink-400 cursor-pointer">ARG</span>
              <span className="hover:text-pink-400 cursor-pointer">PSG</span>
              <span className="bg-pink-500 px-3 py-1 rounded-md">MIAMI</span>
              <span className="hover:text-pink-400 cursor-pointer">TOTAL</span>
            </div>
          </div>
          <div
            className={`w-24 h-24 mt-20 transition-all duration-1000 ease-out
  ${statsVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-20"}`}
          >
            <img src={croppedlogo} alt="" />
          </div>

          <div className="absolute right-10 top-40 w-[55%] " ref={statsRef}>
            <h1
              className={`text-[104px] font-extrabold stroke-text absolute right-16 -top-40 tracking-[5px]
  transition-all duration-1000 ease-out delay-200
  ${statsVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-20"}`}
            >
              TOTAL
            </h1>

            <div className="absolute inset-0  "></div>

            <div className="relative z-10 flex flex-col justify-center h-full px-12 text-white space-y-8 mt-6">
              <div>
                <div className="flex justify-between text-m font-semibold mb-2">
                  <span>GOALS</span>
                  <span>{goals}</span>
                </div>
                <div className="w-full h-3 bg-black/40 rounded overflow-hidden">
                  <div
                    className="h-3 bg-pink-500 transition-all duration-1000 ease-out"
                    style={{
                      width: statsVisible ? "77%" : "0%",
                    }}
                  ></div>
                </div>
              </div>

              <div>
                <div className="flex justify-between text-m font-semibold mb-2">
                  <span>ASSISTS</span>
                  <span>{assists}</span>
                </div>
                <div className="w-full h-3 bg-black/40 rounded">
                  <div
                    className="h-3 bg-pink-500 transition-all duration-1000 ease-out"
                    style={{
                      width: statsVisible ? "44%" : "0%",
                    }}
                  ></div>
                </div>
              </div>

              <div>
                <div className="flex justify-between text-m font-semibold mb-2">
                  <span>MATCHES</span>
                  <span>{matches}</span>
                </div>
                <div className="w-full h-3 bg-black/40 rounded">
                  <div
                    className="h-3 bg-pink-500 transition-all duration-1000 ease-out"
                    style={{
                      width: statsVisible ? "88%" : "0%",
                    }}
                  ></div>
                </div>
              </div>

              <div>
                <div className="flex justify-between text-m font-semibold mb-2">
                  <span>TITLES</span>
                  <span>{titles}</span>
                </div>
                <div className="w-full h-3 bg-black/40 rounded">
                  <div
                    className="h-3 bg-pink-500 transition-all duration-1000 ease-out"
                    style={{
                      width: statsVisible ? "40%" : "0%",
                    }}
                  ></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="w-full h-screen mt-10">
        <img src={full} alt="" />
      </div>
      <div className="relative h-screen w-full overflow-hidden">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute top-6 left-0 w-full h-full object-cover -z-10 "
        >
          <source
            src="src/assets/images/messivideoanimate.mp4"
            type="video/mp4"
          />
        </video>
      </div>
      <div className="w-full h-[405px] mt-10 ">
        <img src={mas} alt="" />
      </div>
      <div className="w-full  mt-8 relative scroll-reveal">
        <img
          src={blue}
          alt="background"
          className="h-[700px] w-full object-cover object-left "
        />
        <img
          src={phot}
          alt="profile "
          className="absolute -top-4 -left-2 w-[536px] h-[236px] object-cover
          animate-image "
        />
        <img
          src={para}
          alt="paragraph"
          className="absolute top-56 -left-2 object-cover
          animate-image "
        />
        <div className="absolute top-5 left-6 min-h-screen flex items-center justify-center">
          <div className="bg-gray-200 rounded-xl px-0 py-6 flex items-center gap-6 shadow-lg">
            <div>
              <h2 className="font-semibold text-[#3f3f3f] ml-3">
                Buenos Aires
              </h2>
              <p className="font-semibold text-[#3f3f3f] ml-3">Argentina</p>
            </div>
            <div className="w-[2px] h-12 text-[#3f3f3f] border-2"></div>
            <div>
              <h2 className="font-semibold text-gray-800">Costanera Sur</h2>
              <p className="text-gray-500">Soon as possible</p>
            </div>
            <div className="w-[2px] h-12 text-[#3f3f3f] border-2"></div>
            <div className="w-16"></div>
          </div>
        </div>
      </div>
      <div className="w-full  px-10 py-10">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-4xl font-bold text-pink-400">PHOTOS</h2>

          <button
            onClick={() => setShowAll(!showAll)}
            className="bg-pink-400 text-white px-5 py-2 rounded-full hover:bg-pink-500 transition"
          >
            {showAll ? "Show less" : "Show more"}
          </button>
        </div>

        <div className="w-full grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
          <img
            src={phot1}
            className="h-[290px] object-cover rounded-xl shadow-md"
          />
          <img
            src={phot2}
            className="h-[290px] object-cover rounded-xl shadow-md"
          />
          <img
            src={phot3}
            className="h-[290px] object-cover rounded-xl shadow-md"
          />
          <img
            src={phot4}
            className="h-[290px] object-cover rounded-xl shadow-md"
          />

          {showAll && (
            <>
              <img
                src={phot5}
                className="h-[290px] object-cover rounded-xl shadow-md"
              />
              <img
                src={phot6}
                className="h-[290px] object-cover rounded-xl shadow-md"
              />
              <img
                src={phot7}
                className="h-[290px] object-cover rounded-xl shadow-md"
              />
              <img
                src={phot8}
                className="h-[290px] object-cover rounded-xl shadow-md"
              />
              <img
                src={phot9}
                className="h-[290px] object-cover rounded-xl shadow-md"
              />
              <img
                src={phot10}
                className="h-[290px] object-cover rounded-xl shadow-md"
              />
              <img
                src={phot11}
                className="h-[290px] object-cover rounded-xl shadow-md"
              />
              <img
                src={phot12}
                className="h-[290px] object-cover rounded-xl shadow-md"
              />
            </>
          )}
        </div>
      </div>

      <div className="bg-pink-400 py-10 mt-10 px-10">
        <div className="flex items-center gap-8">
          <img src={logo} alt="Messi Logo" className="h-20 object-contain" />

          <div className=" h-[140px] bg-[#221F20] border-2 "></div>

          <div className="flex-1 mr-[57]">
            <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-7  items-center">
              <img src={adidas} className="h-8 mx-auto" />
              <img src={bitget} className="h-8 mx-auto" />
              <img src={lays} className="h-8 mx-auto" />
              <img src={efootball} className="h-8 mx-auto" />
              <img src={mass} className="h-8 mx-auto" />
              <img src={ultra} className="h-8 mx-auto" />
              <img src={mastercard} className="h-8 mx-auto" />
            </div>

            <div className="grid grid-cols-5  items-center mt-6 max-w-4xl mx-auto">
              <img src={mlss} className="h-8 mx-auto" />
              <img src={nothing} className="h-8 mx-auto" />
              <img src={pes} className="h-8 mx-auto" />
              <img src={rock} className="h-8 mx-auto" />
              <img src={du} className="h-8 mx-auto" />
            </div>
          </div>
          <div className="hidden md:block border-2 h-36 bg-black"></div>

          <div className="flex gap-4">
            <div className="bg-white p-3 rounded-full w-11 h-11">
              <img src={facebook} alt="facebook" />
            </div>
            <div className="bg-white p-3 rounded-full w-11 h-11">
              {" "}
              <img src={instagram} alt="facebook" />
            </div>
            <div className="bg-white p-3 rounded-full w-11 h-11">
              <img src={youtube} alt="facebook" />
            </div>
          </div>
        </div>
      </div>
      <footer className="bg-black text-white text-center text-sm py-6 px-4">
        <p className="mb-2">
          Copyright © 2026 · messi.com Leo Messi Management S.L.U. |
          <span>Términos Y Condiciones</span> |
          <span>Políticas de privacidad</span> |
          <span>Políticas de cookies</span> |<span>info@messi.com</span>
        </p>

        <p className="text-xs  max-w-7xl mx-auto leading-relaxed">
          Esta web pertenece a Leo Messi Management S.L.U., compañía española
          con código de Identificación Fiscal (C.I.F) B-65073694, inscrita en el
          Registro Mercantil de Barcelona en el Tomo 41.224, Folio 191, Sección
          8, Hoja 383226, Inscripción 1/A1.
        </p>
      </footer>
    </>
  );
}
export default Home;
