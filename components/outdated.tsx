import Image from "next/image";

export default function Home() {
  return (
    <main className="flex flex-col gap-25 items-center container">
      <nav className="flex justify-between mt-1 ">
        <p>Site name</p>
        <div className="flex gap-5">
          <p>page</p>
          <p>page</p>
          <p>page</p>
          <button className="text-white bg-black rounded-sm"> Button</button>
        </div>
      </nav>
      <div>
        <div>
          <div className="flex flex-col gap-10 max-w-full">
            <div>
              <div className="flex flex-col gap-40">
                <section className="flex flex-col gap-3">
                  <div className="flex flex-col  gap-10 align-left w-full max-w-[844px]">
                    <div className="flex flex-col gap-6">
                      <h1>Landing page title</h1>
                      <p>
                        Subheading that sets up context,shares more info about
                        the website or,generally gets people psyched to keep
                        scrolling
                      </p>
                    </div>
                    <button className="text-white bg-black px-8 py-5 rounded-lg w-fit">
                      Button
                    </button>
                  </div>
                  <img src="images/Hero image.png" alt="passion fruit" />
                </section>
                <section className="flex flex-col gap-12 align-left">
                  <h1>Section heading</h1>
                  <div className="flex gap-2 w-full">
                    <div className="w-full space-y-6">
                      <img
                        src="images/Image1.png"
                        alt="firstimage"
                        className=" object-cover h-80 w-full rounded-lg"
                      />
                      <div className=" space-y-1">
                        <h6>Subheading</h6>
                        <p>
                          Body text for whatsoever we would like to add as text
                        </p>
                      </div>
                    </div>
                    <div className="w-full space-y-6">
                      <img
                        src="images/Image2.png"
                        alt="firstimage"
                        className="object-cover h-80 w-full rounded-lg"
                      />
                      <div className=" space-y-1">
                        <h6>Subheading</h6>
                        <p>
                          Body text for whatsoever we would like to add as text
                        </p>
                      </div>
                    </div>
                    <div className="w-full space-y-6">
                      <img
                        src="images/Image3.png"
                        alt="firstimage"
                        className="object-cover h-80 w-full rounded-lg"
                      />
                      <div className=" space-y-1">
                        <h6>Subheading</h6>
                        <p>
                          Body text for whatsoever we would like to add as text
                        </p>
                      </div>
                    </div>
                  </div>
                </section>
              </div>
            </div>
          </div>
          <div className="flex gap-3">
            <section className="w-[704px] h-[704px]">
              <h1>Section heading</h1>
              <div className="flex flex-col gap-2">
                <div>
                  <h3>subheading</h3>
                  <p>
                    Body text for whatever you'd like to expand on the main
                    point.
                  </p>
                </div>
                <div>
                  <h3>subheading</h3>
                  <p>
                    Body text for whatever you'd like to say,Add main takeaway
                    points,quotes,anecdotes
                  </p>
                </div>
                <div>
                  <h3>subheading</h3>
                  <p>
                    Body text for whatever you'd like to Add more to the main
                    point,It provides details,explanations, and context.
                  </p>
                </div>
              </div>
              <div className="flex gap-2">
                <button className="text-white bg-black"> Button</button>
                <button className="text-white bg-gray-400">
                  Secondary button
                </button>
              </div>
            </section>
            <img src="images/image4.png" alt="fourth-image" className="" />
          </div>
          <div>
            <section className="flex flex-col gap-4">
              <h1>Section heading</h1>
              <div className="flex gap-2">
                <div className="w-[300px]">
                  <img
                    src="images/Image5.png"
                    alt="firstimage"
                    className="w-2xs"
                  />
                  <h6>Subheading</h6>
                  <p>Body text for whatsoever we would like to add as text</p>
                </div>
                <div className="w-[300px]">
                  <img
                    src="images/Image6.png"
                    alt="firstimage"
                    className="w-2xs"
                  />
                  <h6>Subheading</h6>
                  <p>Body text for whatsoever we would like to add as text</p>
                </div>
              </div>
            </section>
            <section className="flex flex-col gap-10">
              <h1>Section heading </h1>
              <div className="flex">
                <div className="w-[200px]">
                  <h6>"A terrific piece of praise"</h6>
                  <div>
                    <img
                      src="images/Avatar1.png"
                      alt="FirstAvatar"
                      className="rounded-full"
                    />
                    <div>
                      <p>
                        <b>Name</b>
                      </p>
                      <p>Description</p>
                    </div>
                  </div>
                </div>
                <div className="w-[200px]">
                  <h6>"A fantastic bit of feedback"</h6>
                  <div>
                    <img
                      src="images/Avatar2.png"
                      alt="FirstAvatar"
                      className="rounded-full"
                    />
                    <div>
                      <p>
                        <b>Name</b>
                      </p>
                      <p>Description</p>
                    </div>
                  </div>
                </div>
                <div className="w-[200px]">
                  <h6>"A genuinely growing review"</h6>
                  <div>
                    <img
                      src="images/Avatar3.png"
                      alt="FirstAvatar"
                      className="rounded-full"
                    />
                    <div>
                      <p>
                        <b>Name</b>
                      </p>
                      <p>Description</p>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          </div>
        </div>
        <section className="flex gap-20 bg-[#F7FBFC]  h-[100px] items-center">
          <h1>Section heading</h1>
          <div className="flex gap-3 ">
            <button className="text-white bg-black rounded-sm h-[35px]">
              Button
            </button>
            <button className="text-white bg-[#DFE0E1] rounded-sm h-[35px]">
              Secondary button
            </button>
          </div>
        </section>
      </div>
      <footer className="flex gap-55">
        <div className="flex flex-col gap-20">
          <p>Site name</p>
          <div className="flex gap-2">
            <img src="images/Icon.png" alt="first-icon" className="w-6 h-6" />
            <img src="images/Icon2.png" alt="second-icon" className="w-6 h-6" />
            <img src="images/Icon3.png" alt="third-icon" className="w-6 h-6" />
            <img src="images/Icon4.png" alt="fourth-icon" className="w-6 h-6" />
          </div>
        </div>
        <div className="flex gap-10">
          <div className="flex flex-col gap-2">
            <p>
              <b>Topic</b>
            </p>
            <p>page</p>
            <p>page</p>
            <p>page</p>
          </div>
          <div className="flex flex-col gap-2">
            <p>
              <b>Topic</b>
            </p>
            <p>page</p>
            <p>page</p>
            <p>page</p>
          </div>
          <div className="flex flex-col gap-2">
            <p>
              <b>Topic</b>
            </p>
            <p>page</p>
            <p>page</p>
            <p>page</p>
          </div>
        </div>
      </footer>
    </main>
  );
}
