import React from "react";

interface cardProps {
  title: string;
  img: string;
  name: string;
  desc: string;
}

const Card = ({ value }: { value: cardProps }) => {
  return (
    <div className="flex flex-col gap-4 w-full rounded-lg border-[1px] border-gray-200 p-8">
      <h6>{value.title}</h6>
      <div className=" flex gap-2">
        <img src={value.img} alt="FirstAvatar" />
        <div>
          <p>
            <b>{value.name}</b>
          </p>
          <p>{value.desc}</p>
        </div>
      </div>
    </div>
  );
};

export default Card;
