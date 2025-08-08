const Article = () => {
  return (
    <main className="flex flex-col items-center align-top gap-25 container mt-[164px]">
      <div className="flex flex-col gap-20 ">
        <header>
          <h1>Article or post title</h1>
          <p>
            Subheading that sets up context, shares more info about the author,
            or generally gets people psyched to keep reading
          </p>
        </header>
        <div className="flex flex-col w-full gap-20">
          <img
            src="images/Hero Image.png "
            alt="firstImage"
            className="object-cover w-full"
          />
          <p className=" w-full max-w-[842px] h-fit align-middle mx-auto text-justify">
            Body text for your whole article or post. We’ll put in some lorem
            ipsum to show how a filled-out page might look: Excepteur efficient
            emerging, minim veniam anim aute carefully curated Ginza
            conversation exquisite perfect nostrud nisi intricate Content. Qui
            international first-class nulla ut. Punctual adipisicing, essential
            lovely queen tempor eiusmod irure. Exclusive izakaya charming
            Scandinavian impeccable aute quality of life soft power pariatur
            Melbourne occaecat discerning. Qui wardrobe aliquip, et Porter
            destination Toto remarkable officia Helsinki excepteur Basset hound.
            Zürich sleepy perfect consectetur. Exquisite sophisticated iconic
            cutting-edge laborum deserunt Addis Ababa esse bureaux cupidatat id
            minim. Sharp classic the best commodo nostrud delightful.
            Conversation aute Rochester id. Qui sunt remarkable deserunt
            intricate airport handsome K-pop excepteur classic esse Asia-Pacific
            laboris.
          </p>
        </div>
      </div>
      <div className="flex flex-col gap-20 w-full">
        <div className=" flex flex-col md:flex-row items-center gap-12 w-full">
          <img
            src="images/image3.png"
            alt="first-image"
            className=" max-w-[624px] h-[436px] rounded-lg object-cover w-full"
          />
          <img
            src="images/image2.png"
            alt="second-image"
            className="max-w-[624px] h-[436px] rounded-lg  object-cover w-full"
          />
        </div>
        <p className="w-full max-w-[842px] h-fit align-middle mx-auto text-justify">
          Excepteur efficient emerging, minim veniam anim cloying aute carefully
          curated gauche. Espresso exquisite perfect nostrud nisi intricate.
          Punctual adipisicing Borzoi, essential lovely tempor eiusmod irure.
          Exclusive izakaya charming Quezon City impeccable aute quality of life
          soft power pariatur occaecat discerning. Qui wardrobe aliquip, et
          Amadeus rock opera. Exquisite sophisticated iconic cutting-edge
          laborum deserunt esse bureaux cupidatat id minim. Sharp classic the
          best commodo nostrud delightful. Conversation aute wifey id. Qui sunt
          remarkable deserunt intricate airport excepteur classic esse riot
          girl.{" "}
        </p>
        <div></div>
      </div>
      <div className="flex flex-col  gap-12">
        <h3> Related articles or posts</h3>
        <div className="flex flex-col md:flex-row gap-8 w-full">
          <div>
            <img src="images/card.png" alt="first-card " />
            <div>
              <p>
                <b>Title</b>
              </p>
              <p>Author</p>
            </div>
          </div>
          <div>
            <img src="images/card2.png" alt="second-card " />
            <div>
              <p>
                <b>Title</b>
              </p>
              <p>Author</p>
            </div>
          </div>
          <div>
            <img src="images/card2.png" alt="third-card " />
            <div>
              <p>
                <b>Title</b>
              </p>
              <p>Author</p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};
export default Article;
