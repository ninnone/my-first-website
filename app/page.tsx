import Card from "@/components/card";
import React from "react";

const Page = () => {
  return (
    <main className="flex flex-col w-full items-center align-top gap-20  mt-[164px]">
      <div className="flex flex-col gap-36 container">
        <section className="flex flex-col gap-20">
          <header className="flex flex-col gap-10 max-w-[844px] w-full">
            <div className="w-full">
              <h1>Landing page title</h1>
              <p>
                Subheading that sets up context,shares more info about the
                website or,generally gets people psyched to keep scrolling
              </p>
            </div>
            <button className="flex items-center px-8 py-5  bg-black text-white rounded-lg w-fit">
              Button
            </button>
          </header>
          <img
            src="images/Hero image.png"
            alt="passion fruit"
            className="w-full object-cover rounded-lg"
          />
        </section>
        <section className="flex flex-col gap-12">
          <h1>Section heading</h1>
          <div className="flex flex-col md:flex-row gap-8 w-full">
            <div className="flex  flex-col gap-6 w-full">
              <img
                src="images/Image1.png"
                alt="firstimage"
                className="object-cover w-full h-96 rounded-lg"
              />
              <div className="flex flex-col">
                <h6>Subheading</h6>
                <p>Body text for whatsoever we would like to add as text</p>
              </div>
            </div>
            <div className="flex  flex-col gap-6 w-full">
              <img
                src="images/Image2.png"
                alt="Secondimage"
                className="object-cover w-full h-96 rounded-lg"
              />
              <div>
                <h6>Subheading</h6>
                <p>Body text for whatsoever we would like to add as text</p>
              </div>
            </div>
            <div className="flex flex-col gap-6 w-full">
              <img
                src="images/Image3.png"
                alt="thirdimage"
                className="object-cover w-full h-96 rounded-lg"
              />
              <div>
                <h6>Subheading</h6>
                <p>Body text for whatsoever we would like to add as text</p>
              </div>
            </div>
          </div>
        </section>
      </div>
      <section className="flex  flex-col md:flex-row w-full    gap-6 md:gap-3 justify-center container ">
        <div className="flex flex-col gap-12  w-full md:justify-start  ">
          <h1>Section heading</h1>
          <div className="flex flex-col gap-12 max-w-[516px]">
            <div>
              <h4>subheading</h4>
              <p>
                Body text for whatever you'd like to expand on the main point.
              </p>
            </div>
            <div>
              <h4>subheading</h4>
              <p>
                Body text for whatever you'd like to say,Add main takeaway
                points,quotes,anecdotes
              </p>
            </div>
            <div>
              <h4>subheading</h4>
              <p>
                Body text for whatever you'd like to Add more to the main
                point,It provides details,explanations, and context.
              </p>
            </div>
          </div>
          <div className="flex gap-1">
            <button className="flex justify-center px-6 py-3  bg-black text-white rounded-lg w-fit">
              Button
            </button>
            <button className=" flex justify-center px-6 py-3  text-black bg-[#E8E8E8] rounded-lg w-fit">
              Secondary button
            </button>
          </div>
        </div>
        <img
          src="images/image4.png"
          alt="fourth-image"
          className="w-fit object-cover max-width-[704px] h-fit rounded-lg"
        />
      </section>
      <div className="flex flex-col gap-44 w-full items-center container">
        <section className="flex flex-col gap-5 w-full">
          <h1>Section heading </h1>
          <div className="flex gap-7">
            <div className="flex flex-col gap-2 w-full ">
              <img
                src="images/Image5.png"
                alt="fifthimage"
                className=" object-cover w-full  max-w-[624.5px] h-fit rounded-lg"
              />
              <div>
                <h6>Subheading</h6>
                <p>Body text for whatsoever we would like to add as text</p>
              </div>
            </div>
            <div className="flex flex-col gap-2 w-full">
              <img
                src="images/Image6.png"
                alt="sixthimage"
                className="object-cover w-full max-w-[624.5px] h-fit rounded-lg"
              />
              <div>
                <h6>Subheading</h6>
                <p>Body text for whatsoever we would like to add as text</p>
              </div>
            </div>
          </div>
        </section>
        <section className="flex flex-col gap-4 w-full">
          <h1>Section heading </h1>
          <div className="flex flex-col md:flex-row gap-8   w-fit md:w-full">
            {[
              {
                img: "images/Avatar1.png",
                title: `"A terrific piece of praise"`,
                name: "Name",
                desc: "Some desc first",
              },
              {
                img: "images/Avatar2.png",
                title: `"A terrific piece of praise"`,
                name: "Name",
                desc: "Some desc middle",
              },
              {
                img: "images/Avatar3.png",
                title: `"A terrific piece of praise"`,
                name: "Name",
                desc: "Some desc last",
              },
            ].map((item, i) => {
              console.log(item, i);
              return <Card value={item} key={i} />;
            })}
            {/*               <div className="flex flex-col gap-4 w-full rounded-lg border-[1px] border-gray-200 p-8">
                <h6>A fantastic bit of feedback</h6>
                <div className=" flex gap-2">
                  <img src="images/Avatar2.png" alt="SecondAvatar" />
                  <div>
                    <p>
                      <b>Name</b>
                    </p>
                    <p>Description</p>
                  </div>
                </div>
              </div>
              <div className="flex flex-col gap-4 w-full rounded-lg border-[1px] border-gray-200 p-8">
                <h6>A genuinely glowing review</h6>
                <div className=" flex gap-2">
                  <img src="images/Avatar3.png" alt="thirdAvatar" />
                  <div>
                    <p>
                      <b>Name</b>
                    </p>
                    <p>Description</p>
                  </div>
                </div>
              </div> */}
          </div>
        </section>
      </div>
      <section className="w-full p-20 flex md:justify-between bg-[#f3f3f3]">
        <h1>Section heading</h1>
        <div className="flex gap-1 ">
          <button className="flex justify-center items-center px-6 py-3  bg-black text-white rounded-lg w-fit">
            Button
          </button>
          <button className=" flex justify-center items-center px-6 py-3  text-black bg-[#E8E8E8] rounded-lg w-fit">
            Secondary button
          </button>
        </div>
      </section>
    </main>
  );
};

export default Page;
