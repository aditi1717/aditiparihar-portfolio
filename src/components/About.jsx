import aditipic from "../assets/aditi.jpeg";

// for typing effect
import { ReactTyped } from "react-typed";

// for image tilt
import Tilt from "react-parallax-tilt";

export default function About() {
  return (
    <section id="about" className="w-full relative mt-25 sm:mt-40 flex max-w-[900px] px-6 mx-auto  flex-col items-center gap-8 md:flex-row md:gap-4">
      {/* for bulb like effect */}
      <div
        className=" absolute top-4 bg-transparent left-22 lg:left-14 rounded-full"
        style={{
          boxShadow: " 0px 0px 160px 44px rgb(130, 69, 236)",
        }}
      >
        {" "}
      </div>
      <Tilt
        glareEnable={false}
        tiltMaxAngleX={15}
        tiltMaxAngleY={15}
        scale={1.05}
        transitionSpeed={1000}
        className="relative z-10 max-w-[450px] overflow-hidden rounded-full border-4 border-[#8245ec] md:hidden  "
      >
        <img
          className="aspect-square w-full object-cover"
          src={aditipic}
          alt="no photo"
        />
      </Tilt>
      <div className="xs:space-y-6 flex-1 space-y-4 text-center md:text-left w-full break-words">
        <h1 className="xs:text-3xl xs:leading-14 text-2xl leading-9 font-bold text-white md:text-4xl">
          Hi,I am <br />
          <span className="xs:text-4xl text-2xl font-bold md:text-[42px] lg:text-5xl">
            Aditi Parihar
          </span>
        </h1>

        <h2 className="xs:text-xl text-lg font-bold text-white md:text-2xl text-center md:text-left">
          I'm into <br />
          <ReactTyped
            className="text-[#8245ec]"
            strings={["Frontend Development", "Backened Development"]}
            typeSpeed={40}
            backSpeed={50}

            loop
          >
          </ReactTyped>
        </h2>
        <p className="text-sm xs:text-base leading-7 text-gray-400  md:text-[17px] lg:text-lg w-full">
          I'm a MERN Stack Developer with 1+ year of experience building and maintaining full-stack web applications. I work with React.js, Node.js, Express.js, and MongoDB to develop responsive user interfaces, REST APIs, and scalable backend functionality. I enjoy solving problems and turning ideas into practical web solutions.
        </p>
        <div
          className="mt-4 md:mt-6 xs:text-[14px] inline-block rounded-full bg-[#8245ec] px-4 py-2 text-center text-xs font-semibold md:text-base"
          style={{ boxShadow: " 0px 0px 40px 0px rgb(130, 69, 236)" }}
        >
          <a className="text-white" href="https://drive.google.com/file/d/1vkyi0-JmkYv_NV5Xpqnw4Zf1fALfPtw6/view" target="_blank" rel="noopener noreferrer">
            DOWNLOAD CV
          </a>
        </div>
      </div>
      <Tilt
        glareEnable={false}
        tiltMaxAngleX={15}
        tiltMaxAngleY={15}
        scale={1.05}
        transitionSpeed={1000}
        className="relative z-10 hidden flex-1 overflow-hidden rounded-[30%] border-4 border-[#8245ec] md:block"
      >
        <img className="" src={aditipic} alt="no photo" />
      </Tilt>
    </section>
  );
}
