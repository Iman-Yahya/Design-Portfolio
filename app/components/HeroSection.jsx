import React from "react";
import Image from "next/image";
import Link from "next/link";

const HeroSection = () => {
  return (
    <section className="lg:py-16">
      <div className="grid grid-cols-1 sm:grid-cols-12 items-center">
        <div className="col-span-7 text-center sm:text-left">
          <h1 className="text-white mb-4 text-3xl sm:text-5xl lg:text-5xl font-bold leading-tight">
            Hello, I'm Iman Yahya
          </h1>
          <h3 className="text-white mb-4 text-2xl sm:text-4xl lg:text-3xl font-bold">
            UI/UX Designer
          </h3>
          <p className="text-[#ADB7BE] text-base sm:text-lg lg:text-xl mb-6">
            Crafting clean, interactive, and memorable interfaces.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <Link
              href="https://www.behance.net/imanyahya"
              className="px-6 py-3 rounded-full bg-gradient-to-br from-pink-500 to-purple-500 text-white font-semibold hover:opacity-90 transition"
            >
              Hire Me
            </Link>

            <Link
              href="/"
              className="px-6 py-3 rounded-full bg-gradient-to-br from-cyan-500 to-blue-500 text-white font-semibold hover:opacity-90 transition"
            >
              Download CV
            </Link>
          </div>
        </div>

        <div className="col-span-5 flex justify-center sm:justify-end mt-6 sm:mt-0">
          <Image
            src="/Images/me.png"
            width={300}
            height={300}
            alt="Profile picture"
            className="rounded-full border-4 border-pink-500"
          />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
