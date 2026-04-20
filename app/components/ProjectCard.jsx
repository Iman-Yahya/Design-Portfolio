import React from "react";
import Link from "next/link";

const ProjectCard = ({ imgUrl, title, description, previewUrl }) => {
  return (
    <div className="overflow-hidden rounded-xl border border-[#33353F] flex flex-col h-full">
      <div className="h-52 md:h-64 overflow-hidden">
        <img
          src={imgUrl}
          alt=""
          className="w-full h-full object-cover object-top"
        />
      </div>

      <div className="text-white bg-[#181818] py-6 px-4 flex-grow">
        <h5 className="text-md mb-2 text-purple-300">
          <Link
            href={previewUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:underline"
          >
            {title}
          </Link>
        </h5>
        <p className="text-[#ADB7BE] text-sm">{description}</p>
      </div>
    </div>
  );
};

export default ProjectCard;