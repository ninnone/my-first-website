const About = () => {
  return (
    <main className=" max-w-[1281px] container mt-[164px] flex flex-col gap-8 lg:gap-0">
      <div className="flex flex-col lg:flex-row w-full gap-20 lg:gap-40 text-justify mx-auto">
        <section className=" max-w-[624px] flex flex-col gap-6">
          <h1>About</h1>
          <p className="text-gray-300 text-lg">
            Subheading for description or instructions
          </p>
          <div>
            <p>
              Body text for your whole article or post. We’ll put in some lorem
              ipsum to show how a filled-out page might look:
            </p>
            <p>
              Excepteur efficient emerging, minim veniam anim aute carefully
              curated Ginza conversation exquisite perfect nostrud nisi
              intricate Content. Qui international first-class nulla ut.
              Punctual adipisicing, essential lovely queen tempor eiusmod irure.
              Exclusive izakaya charming Scandinavian impeccable aute quality of
              life soft power pariatur Melbourne occaecat discerning. Qui
              wardrobe aliquip, et Porter destination Toto remarkable officia
              Helsinki excepteur Basset hound. Zürich sleepy perfect
              consectetur.
            </p>
          </div>
          <p> </p>
        </section>
        <img
          src="images/aboutimage.png"
          alt="The image"
          className=" max-w-[508px] h-fit w-full object-cover"
        />
      </div>
      <div className="w-[626px]">
        <div className="flex flex-col gap-8">
          <h4>Contact me</h4>
          <form className="flex flex-col gap-6">
            <div className="flex flex-col md:flex-row gap-6 md:gap-8 w-full md:items-center">
              <div className="flex flex-col gap-2">
                <p>First name</p>
                <input
                  type="text"
                  name="name"
                  required
                  className=" px-3 border border-gray-300  flex items-center rounded-lg w-[295px] h-[48px]"
                  placeholder="Jane"
                />
              </div>
              <div className="flex flex-col gap-2">
                <p>Last name</p>
                <input
                  type="text"
                  name="name"
                  required
                  className=" px-3 border border-gray-300  flex items-center rounded-lg w-[295px] h-[48px]"
                  placeholder="Smitherton"
                />
              </div>
            </div>
            <div className="flex flex-col gap-2">
              <p>Email address</p>
              <input
                type="email"
                name="name"
                required
                className=" px-4 py-3 border border-gray-300 h-[48px] w-[626px] flex items-center rounded-lg"
                placeholder="your  email"
              />
            </div>
            <div className="flex flex-col gap-2">
              <p>Your message</p>
              <textarea
                name="comments"
                placeholder="Enter your question or message"
                className="w-[626px] h-[194px]  border border-gray-300 flex items-center"
              ></textarea>
            </div>
            <button className="w-[626px] h-[62px]  bg-black align-middle text-white rounded-lg">
              Submit
            </button>
          </form>
        </div>
      </div>
    </main>
  );
};
export default About;
