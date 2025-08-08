const Product = () => {
  return (
    <main className=" mt-[164px] flex flex-col gap-10 md:gap-20">
      <div className="flex flex-col md:flex-row  gap-25">
        <img
          src="images/product1.png"
          alt="first-product"
          className="max-w-[625px] h-fit object-cover rounded-lg"
        />
        <div className="flex flex-col gap-3 max-w-[515px] w-full h-fit">
          <h4>Product name</h4>
          <p className="text-gray-300 text-lg">Subheading</p>
          <p>
            <b>$10.99</b>
          </p>
          <p className="text-gray-300 text-lg">
            Body text for describing what this product is and why this product
            is simply a must-buy.
          </p>
          <button className="bg-black w-[515px] h-[52px] align-middle text-white rounded-lg">
            Add to start
          </button>
          <p className="text-gray-300 text-lg">
            Text box for additional details or fine print
          </p>
        </div>
      </div>
      <div className="flex flex-col gap-8 max-w-[1281px] h-fit items-center ">
        <h4>Related products</h4>
        <div className="grid grid-cols-1 grid-rows-9 md:grid-cols-3 md:grid-rows-2 gap-5">
          <div className=" flex flex-col md:col-span-1 gap-5">
            <img
              src="images/product2.png"
              alt="second-product"
              className="object-cover rounded-lg max-w-[404px] h-[238px]"
            />
            <div className="flex flex-col gap-2">
              <p className="text-lg">
                <b>Product</b>
              </p>
              <p className="text-gray-300">Description of first Product</p>
              <p>
                <b>$10.99</b>
              </p>
            </div>
          </div>
          <div className="md:col-start-2 md:col-end-3  flex flex-col md:col-span-1 gap-5">
            <img
              src="images/product3.png"
              alt="third-product"
              className="object-cover rounded-lg max-w-[404px] h-[238px]"
            />
            <div className="flex flex-col gap-2">
              <p className="text-lg">
                <b>Product</b>
              </p>
              <p className="text-gray-300">Description of first Product</p>
              <p>
                <b>$10.99</b>
              </p>
            </div>
          </div>
          <div className=" flex flex-col md:col-span-1 gap-5 ">
            <img
              src="images/product4.png"
              alt="fourth-product"
              className="object-cover rounded-lg max-w-[404px] h-[238px]"
            />
            <div className="flex flex-col gap-2">
              <p className="text-lg">
                <b>Product</b>
              </p>
              <p className="text-gray-300">Description of first Product</p>
              <p>
                <b>$10.99</b>
              </p>
            </div>
          </div>
          <div className="flex flex-col md:col-span-1 gap-5">
            <img
              src="images/product5.png"
              alt="second-product"
              className="object-cover rounded-lg max-w-[404px] h-[238px]"
            />
            <div className="flex flex-col gap-2">
              <p className="text-lg">
                <b>Product</b>
              </p>
              <p className="text-gray-300">Description of first Product</p>
              <p>
                <b>$10.99</b>
              </p>
            </div>
          </div>
          <div className="flex flex-col md:col-span-1 gap-5">
            <img
              src="images/product6.png"
              alt="third-product"
              className="object-cover rounded-lg max-w-[404px] h-[238px]"
            />
            <div className="flex flex-col gap-2">
              <p className="text-lg">
                <b>Product</b>
              </p>
              <p className="text-gray-300">Description of first Product</p>
              <p>
                <b>$10.99</b>
              </p>
            </div>
          </div>
          <div className="flex flex-col md:col-span-1 gap-5 ">
            <img
              src="images/product7.png"
              alt="fourth-product"
              className="object-cover rounded-lg max-w-[404px] h-[238px]"
            />
            <div className="flex flex-col gap-2">
              <p className="text-lg">
                <b>Product</b>
              </p>
              <p className="text-gray-300">Description of first Product</p>
              <p>
                <b>$10.99</b>
              </p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};
export default Product;
