const Shop = () => {
  return (
    <main className="flex flex-col gap-30 container">
      <header className="flex flex-col items-center">
        <div className="w-full flex flex-col items-center justify-center gap-4 bg-[linear-gradient(rgba(255,255,255,0),#4a4a4aed),url('/images/Headerimage.png')] object-cover bg-no-repeat bg-center h-screen max-w-[1442px] w-full ">
          <h1>Shop title</h1>
          <p className="justify-center w-fit">
            Lorem ipsum dolor sit amet, consectetur adipisicing elit. Sunt
            eligendi autem, perferendis necess
          </p>
          <button className="flex justify-center items-center px-6 py-3  bg-black text-white rounded-lg w-fit">
            Button
          </button>
        </div>
      </header>
      <div className="flex flex-col gap-32 w-full items-center">
        <div className="flex flex-col md:flex-row gap-5 md-gap-0 justify-between w-full items-center">
          <img
            src="images/shop-image3.png"
            alt="second-image"
            className="w-1/2 max-w-[624px] h-fit object-cover rounded-lg"
          />
          <div className="w-full max-w-[516px] flex flex-col gap-6  items-center md:items-start">
            <h4>Heading</h4>
            <h6>
              A subheading for this section, as long or as short as you like
            </h6>
            <div className="flex gap-4 w-fit">
              <button className="flex justify-center items-center px-6 py-3  bg-black text-white rounded-lg w-fit">
                Button
              </button>
              <button className=" flex justify-center items-center px-6 py-3  text-black bg-[#E8E8E8] rounded-lg w-fit">
                Secondary button
              </button>
            </div>
          </div>
        </div>
        <div className="flex flex-col md:flex-row gap-5 md-gap-0 justify-between w-full items-center">
          <div className="flex flex-col gap-6 pt-2 w-full max-w-[516px] items-center md:items-start ">
            <h4>Heading</h4>
            <h6>
              A subheading for this section, as long or as short as you like
            </h6>
            <div className="flex gap-3 w-[396px] h-[60px]">
              <button className="flex justify-center items-center px-6 py-3  bg-black text-white rounded-lg w-[125px] h-[60px]">
                Button
              </button>
              <button className=" flex justify-center items-center px-6 py-3  text-black bg-[#E8E8E8] rounded-lg w-fit">
                Secondary button
              </button>
            </div>
          </div>
          <img
            src="images/shop-image2.png"
            alt="first-image"
            className="w-1/2 max-w-[624px] h-fit object-cover rounded-lg"
          />
        </div>
        <div className="flex flex-col gap-12 w-full">
          <h2>Section heading</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 grid-rows-3 md:grid-rows-2 w-full">
            <div className="md:col-span-2 row-span-2">
              <img src="images/shop-image4.png" alt="fourth-image" />
            </div>
            <div className="md:col-start-3  md:row-start-1 md:row-end-2">
              <img src="images/shop-image5.png" alt="fourth-image" />
              <p>
                <b>Featured product</b>
              </p>
              <p>Description of featured product</p>
              <p>
                <b>$10.99</b>
              </p>
            </div>
            <div className="md:col-start-3  md:row-start-2 md:row-end-3">
              <img src="images/shop-image6.png" alt="fourth-image" />
              <p>
                <b>Featured product</b>
              </p>
              <p>Description of featured product</p>
              <p>
                <b>$10.99</b>
              </p>
            </div>
          </div>
        </div>
        <div className="flex flex-col gap-12 w-full">
          <h2>Section heading</h2>
          <div className="grid grid-cols-2 grid-rows-2  gap-2">
            <div className="col-start-1 col-end-2 w-full">
              <img src="images/shop-icon1.png" alt="First-icon" />
              <h6>Subheading</h6>
              <p>
                Body text for whatever you’d like to claim. Add main takeaway
                points, quotes, anecdotes, or even a very very short story.
              </p>
            </div>
            <div className="w-full">
              <img src="images/shop-icon1.png" alt="First-icon" />
              <h6>Subheading</h6>
              <p>
                Body text for whatever you’d like to claim. Add main takeaway
                points, quotes, anecdotes, or even a very very short story.
              </p>
            </div>
            <div className="w-full">
              <img src="images/shop-icon2.png" alt="second-icon" />
              <h6>Subheading</h6>
              <p>
                Body text for whatever you’d like to claim. Add main takeaway
                points, quotes, anecdotes, or even a very very short story.
              </p>
            </div>
            <div className="w-full">
              <img src="images/shop-icon2.png" alt="second-icon" />
              <h6>Subheading</h6>
              <p>
                Body text for whatever you’d like to claim. Add main takeaway
                points, quotes, anecdotes, or even a very very short story.
              </p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};
export default Shop;
