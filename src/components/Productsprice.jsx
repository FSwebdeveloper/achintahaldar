import React from "react";
import { useParams } from "react-router-dom";
import products from "./products";

const Productsprice = () => {

  // URL থেকে ID নেওয়া
  const { id } = useParams();

  // ID দিয়ে exact product খোঁজা
  const product = products.find(
    (item) => item.id === Number(id)
  );

  // ==============================
  // WhatsApp Order Function
  // ==============================

  const handleWhatsAppOrder = () => {

    const phoneNumber = "9093931042";

    const message = `Hello FSWEBDEVELOPER, I want to order this product.

Product: ${product.title}

Description: ${product.description}

Price: ₹${product.price}

Please confirm availability.`;

    const whatsappURL =
      `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

    window.open(whatsappURL, "_blank");
  };


  // Product পাওয়া না গেলে
  if (!product) {
    return (
      <div className="destination-box-section">
        <h1>
          Product Not Found
        </h1>

        <p>
          এই product টি পাওয়া যায়নি।
        </p>
      </div>
    );
  }


  return (

    <>
  <title>{`${product.title} | Fswebdeveloper`}</title>

  <meta
    name="description"
    content={`${product.title}: ${product.description}. Price ₹${product.price}. Explore and order from Fswebdeveloper.`}
  />

  <link
    rel="canonical"
    href={`https://achintahaldar.onrender.com/product-details/${product.id}`}
  />

  {/* Product Details Content */}


    <div>

      <div className="Extra-support-poducts">
      </div>


      <div className="destination-box-section">


        {/* Page Heading */}

        <div className="Explore-section">

          <h5 className="destination-title">
            Product
          </h5>

          <h1 className="Explore-heading">
            {product.title}
          </h1>

        </div>


        {/* PRODUCT DETAILS */}

        <div className="andaman-section">


          {/* Product Image 1 */}

          <div className="andaman-sec-img">

            <img
              className="andaman-img"
              src={product.imgURL}
              alt={product.title}
            />

          </div>


          {/* Product Image 2 */}

          <div className="andaman-sec-img">

            <img
              className="andaman-img"
              src={product.imgURLB}
              alt={product.title}
            />

          </div>



          {/* Product Information */}

          <div className="package-detail">

            <div className="price-tag">

              <div className="price-tag-sec">


                {/* Product Name */}

                {/*
                <p className="get-quote-content-title price-basic">
                  {product.name}
                </p>
                */}


                {/* Product Title */}

                <p className="get-quote-content-title price-basic">
                  {product.title}
                </p>



                {/* Product Description */}

                <p className="get-quote-content">
                  {product.description}
                </p>



                {/* Product Price */}

                <div className="price-pax">

                  <p className="get-quote-content price-pax-sec">

                    ₹ {product.price}

                    <span className="Approx-price">
                      (Approx) <p className="note"> <span className="warning">ⓘ</span> Prices may change at any time.</p>
                    </span>
                    

                  </p>
                  
                </div>
                



                {/* WhatsApp Button */}

                <div
                  className="sign-destination-btn quote-btn"
                  onClick={handleWhatsAppOrder}
                >

                  <i class="fa-brands fa-whatsapp"></i>

                  Order on WhatsApp

                </div>


              </div>

            </div>

          </div>

        </div>

      </div>

    </div>
    </>
  );
};

export default Productsprice;