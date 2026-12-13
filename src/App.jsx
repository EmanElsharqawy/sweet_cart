
import React, { useEffect, useState } from "react";
import data from "../data.json";
import { MdCancel } from "react-icons/md";

import {
  Container,
  Row,
  Col,
  Card,
  Button,
} from "react-bootstrap";

import "./App.css";

function App() {
  // Get cart from Local Storage
  const [cart, setCart] = useState(() => {
    try {
      const savedCart = localStorage.getItem("cart");
      return savedCart ? JSON.parse(savedCart) : [];
    } catch {
      return [];
    }
  });

  // Save cart whenever it changes
  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  // Add product to cart
  function addToCart(product) {
    const existingProduct = cart.find(
      (item) => item.name === product.name
    );

    if (existingProduct) {
      setCart(
        cart.map((item) =>
          item.name === product.name
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      );
    } else {
      setCart([
        ...cart,
        {
          name: product.name,
          price: product.price,
          quantity: 1,
        },
      ]);
    }
  }

  // Remove product from cart
  function removeFromCart(productName) {
    setCart(
      cart.filter((item) => item.name !== productName)
    );
  }

  // Calculate total quantity
  const totalQuantity = cart.reduce(
    (total, item) => total + item.quantity,
    0
  );

  // Calculate total price
  const totalPrice = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  return (
    <Container fluid className="py-5 px-lg-5">
      <Row className="g-4">

        {/* Products Section */}
        <Col lg={8}>
          <h1 className="fw-bold mb-4">Desserts</h1>

          <Row className="g-4">
            {data.map((product) => (
              <Col lg={4} md={6} xs={12} key={product.name}>
                <Card className="border-0 product-card">
                  <div className="image-container">
                    <Card.Img
                      src={product.image.desktop}
                      alt={product.name}
                      className="product-img"
                    />

                    <Button
                      variant="light"
                      className="add-btn rounded-pill"
                      onClick={() => addToCart(product)}
                    >
                      <span className="me-2">+</span>
                      Add to Cart
                    </Button>
                  </div>

                  <Card.Body className="px-0 pt-4">
                    <p className="category mb-1">
                      {product.category}
                    </p>

                    <h6 className="product-name fw-bold">
                      {product.name}
                    </h6>

                    <p className="price fw-bold mb-0">
                      ${product.price.toFixed(2)}
                    </p>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
        </Col>

        {/* Cart Section */}
        <Col lg={4}>
          <div className="cart-box bg-white p-4 rounded-3">

            <h3 className="cart-title fw-bold mb-4">
              Your Cart ({totalQuantity})
            </h3>

            {cart.length === 0 ? (
              <div className="text-center py-4">
                <img
                  src="/assets/images/illustration-empty-cart.svg"
                  alt="Empty cart"
                  className="empty-cart-img mb-3"
                />

                <p className="text-secondary fw-semibold">
                  Your added items will appear here
                </p>
              </div>
            ) : (
              <>
                {/* Cart Items */}
                {cart.map((item) => (
                  <div
                    key={item.name}
                    className="border-bottom py-3"
                  >
                    <div className="d-flex justify-content-between align-items-center">
                      <h6 className="fw-bold mb-2">
                        {item.name}
                      </h6>

                      <Button
                        variant=""
                        className=" fg-black p-0"
                        onClick={() => removeFromCart(item.name)}
                        aria-label={`Remove ${item.name} from cart`}
                      >
                        <MdCancel />
                      </Button>
                    </div>

                    <p className="mb-0">
                      <span className="text-danger fw-bold">
                        {item.quantity}x
                      </span>

                      <span className="text-secondary ms-3">
                        ${item.price.toFixed(2)}
                      </span>

                      <span className="fw-bold ms-3">
                        ${(item.price * item.quantity).toFixed(2)}
                      </span>
                    </p>
                  </div>
                ))}

                {/* Order Total */}
                <div className="d-flex justify-content-between align-items-center mt-4">
                  <span>Order Total</span>

                  <h4 className="fw-bold mb-0">
                    ${totalPrice.toFixed(2)}
                  </h4>
                </div>

                <Button
                  variant="danger"
                  className="w-100 rounded-pill mt-4"
                >
                  Confirm Order
                </Button>
              </>
            )}
          </div>
        </Col>

      </Row>
    </Container>
  );
}

export default App;
