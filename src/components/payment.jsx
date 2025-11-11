import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { useNavigate } from 'react-router-dom';


import "../stylingPart/payment.css"
import { useSelector } from "react-redux";

const PaymentMethod = () => {

  const navigate = useNavigate();
  const handlePaymentSuccess = () => {
    // do any logic you want before navigation
  
    navigate("/success"); // <-- your route path
  };
  
  const [openDropdown, setOpenDropdown] = useState(null);
  const [selectedUPI, setSelectedUPI] = useState("GooglePay");
  const [selectedBank, setSelectedBank] = useState("Other Bank");
  const [upiID, setUpiID] = useState("");
  const [cardDetails, setCardDetails] = useState({
    cardNumber: "",
    nameOnCard: "",
    expiryDate: "",
    cvv: "",
  });

  const toggleDropdown = (index) => {
    setOpenDropdown(openDropdown === index ? null : index);
  };

  const handleCardInputChange = (e) => {
    setCardDetails({ ...cardDetails, [e.target.name]: e.target.value });
  };

  const totalAmount = useSelector((state) => state.totalAmount);


  const paymentMethods = [
    { name: "UPI", details: "Pay by GooglePay, PhonePe, Paytm", icon: "bi bi-credit-card" },
    { name: "Credit / Debit Card", details: "Visa, Mastercard, Rupay & more", icon: "bi bi-credit-card-2-front" },
    { name: "Cash on Delivery", details: "Pay at your doorstep", icon: "bi bi-cash" },
    { name: "Net Banking", details: "Pay through your favourite bank", icon: "bi bi-bank" },
    { name: "EMI", details: "Easy Monthly Installments", icon: "bi bi-wallet2" },
    { name: "Gift Card", details: "Use your gift card balance", icon: "bi bi-gift" },
  ];

  const netBankingOptions = ["HDFC", "SBI", "ICICI", "AXIS", "KOTAK", "Other Bank"];
  

  return (
    <div className="container mt-4">
      <h5>Select a payment method</h5>
      <div className="payment-box">
        <div className="alert alert-light border" role="alert">
          <i className="bi bi-tag"></i> Save more with 7 offers
        </div>

        {paymentMethods.map((method, index) => (
          <div key={index} className="card mb-2">
            <div className="card-header d-flex justify-content-between" onClick={() => toggleDropdown(index)}>
              <span>
                <i className={method.icon}></i> <strong>{method.name}</strong>
              </span>
              <i className="bi bi-chevron-down"></i>
            </div>
            {openDropdown === index && (
              <div className="card-body">
                {method.name === "UPI" ? (
                  <>
                    <p>{method.details}</p>
                    <div className="form-check">
                      <input
                        className="form-check-input"
                        type="radio"
                        name="upiOption"
                        id="googlepay"
                        checked={selectedUPI === "GooglePay"}
                        onChange={() => setSelectedUPI("GooglePay")}
                      />
                      <label className="form-check-label" htmlFor="googlepay">
                        GooglePay
                      </label>
                    </div>
                    <div className="form-check">
                      <input
                        className="form-check-input"
                        type="radio"
                        name="upiOption"
                        id="phonepe"
                        checked={selectedUPI === "PhonePe"}
                        onChange={() => setSelectedUPI("PhonePe")}
                      />
                      <label className="form-check-label" htmlFor="phonepe">
                        PhonePe
                      </label>
                    </div>
                    <div className="form-check">
                      <input
                        className="form-check-input"
                        type="radio"
                        name="upiOption"
                        id="paytm"
                        checked={selectedUPI === "Paytm"}
                        onChange={() => setSelectedUPI("Paytm")}
                      />
                      <label className="form-check-label" htmlFor="paytm">
                        Paytm
                      </label>
                    </div>
                  </>
                ) : method.name === "Credit / Debit Card" ? (
                  <>
                    <p>{method.details}</p>
                    <div className="form-group">
                      <label>Card Number</label>
                      <input
                        type="text"
                        className="form-control"
                        name="cardNumber"
                        placeholder="XXXX XXXX XXXX XXXX"
                        value={cardDetails.cardNumber}
                        onChange={handleCardInputChange}
                      />
                    </div>
                    <div className="form-group mt-2">
                      <label>Name on Card</label>
                      <input
                        type="text"
                        className="form-control"
                        name="nameOnCard"
                        placeholder="Cardholder's Name"
                        value={cardDetails.nameOnCard}
                        onChange={handleCardInputChange}
                      />
                    </div>
                    <div className="row mt-2">
                      <div className="col-md-6">
                        <label>Expiry Date</label>
                        <input
                          type="text"
                          className="form-control"
                          name="expiryDate"
                          placeholder="MM/YY"
                          value={cardDetails.expiryDate}
                          onChange={handleCardInputChange}
                        />
                      </div>
                      <div className="col-md-6">
                        <label>CVV</label>
                        <input
                          type="password"
                          className="form-control"
                          name="cvv"
                          placeholder="CVV"
                          value={cardDetails.cvv}
                          onChange={handleCardInputChange}
                        />
                      </div>
                    </div>
                  </>
                ) : method.name === "Net Banking" ? (
                  <>
                    <p>{method.details}</p>
                    {netBankingOptions.map((bank, i) => (
                      <div className="form-check" key={i}>
                        <input
                          className="form-check-input"
                          type="radio"
                          name="netBankingOption"
                          id={bank}
                          checked={selectedBank === bank}
                          onChange={() => setSelectedBank(bank)}
                        />
                        <label className="form-check-label" htmlFor={bank}>
                          {bank}
                        </label>
                      </div>
                    ))}
                  </>
                ) : (
                  <p>{method.details}</p>
                )}
              </div>
            )}
          </div>
        ))}

        <button onClick={handlePaymentSuccess} className="btn btn-primary w-100 mt-3"   >Pay ₹{totalAmount}</button>
      </div>
      <br /> <br />
          <button onClick={() => navigate("/home")} className="home-button">
    🏠 Go to Home
  </button> <br /> <br />
  <button onClick={() => navigate(-1)} className="recent-button">
  To Recent Page📄
  </button>
    </div>
  );
};

export default PaymentMethod;


