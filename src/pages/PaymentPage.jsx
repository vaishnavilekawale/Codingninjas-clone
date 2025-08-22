import React, { useState } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";

const PaymentPage = () => {
  const navigate = useNavigate();
  const { state } = useLocation();
  const { courseTitle } = useParams();

  const course = state || { title: decodeURIComponent(courseTitle), price: "N/A" };

  const [selectedMethod, setSelectedMethod] = useState("card");

  const paymentMethods = [
    { id: "card", label: "Credit / Debit Card" },
    { id: "upi", label: "UPI / Google Pay / PhonePe" },
    { id: "netbanking", label: "Net Banking" },
  ];

  const renderPaymentForm = () => {
    switch (selectedMethod) {
      case "card":
        return (
          <div className="space-y-3">
            <input type="text" placeholder="Card Number" className="input-field" />
            <div className="flex gap-3">
              <input type="text" placeholder="MM/YY" className="input-field" />
              <input type="text" placeholder="CVV" className="input-field" />
            </div>
            <input type="text" placeholder="Name on Card" className="input-field" />
          </div>
        );
      case "upi":
        return (
          <div className="space-y-3">
            <input type="text" placeholder="Enter UPI ID (e.g., yourname@upi)" className="input-field" />
            <p className="text-sm text-gray-500">We will request payment to this UPI ID.</p>
          </div>
        );
      case "netbanking":
        return (
          <div className="space-y-3">
            <select className="input-field">
              <option>Select Your Bank</option>
              <option>State Bank of India</option>
              <option>HDFC Bank</option>
              <option>ICICI Bank</option>
              <option>Axis Bank</option>
              <option>Kotak Mahindra Bank</option>
            </select>
            <p className="text-sm text-gray-500">You will be redirected to your bank's secure login page.</p>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="bg-gray-100 min-h-screen flex items-center justify-center p-6">
      <div className="bg-white p-8 rounded-2xl shadow-lg max-w-md w-full">
        <h2 className="text-3xl font-bold mb-2 text-center">{course.title}</h2>
        <p className="text-lg text-gray-600 mb-6 text-center">Price: {course.price}</p>

        <h3 className="text-xl font-semibold mb-3">Select Payment Method</h3>
        <div className="flex flex-col gap-3 mb-6">
          {paymentMethods.map((method) => (
            <button
              key={method.id}
              onClick={() => setSelectedMethod(method.id)}
              className={`py-2 px-4 rounded-full border transition-colors duration-200 ${
                selectedMethod === method.id
                  ? "bg-orange-500 text-white border-orange-500"
                  : "bg-white text-gray-800 border-gray-300 hover:bg-gray-100"
              }`}
            >
              {method.label}
            </button>
          ))}
        </div>

        {/* Payment Details Form */}
        {renderPaymentForm()}

        {/* Action Buttons */}
        <div className="mt-6 flex flex-col gap-3">
          <button
            onClick={() => alert(`Processing payment for ${course.title} via ${selectedMethod}`)}
            className="bg-green-500 hover:bg-green-600 text-white font-bold py-2 px-6 rounded-full transition-colors duration-200"
          >
            Proceed to Pay
          </button>
          <button
            onClick={() => navigate("/courses")}
            className="bg-gray-400 hover:bg-gray-500 text-white font-bold py-2 px-6 rounded-full transition-colors duration-200"
          >
            Back to Courses
          </button>
        </div>
      </div>

      {/* Tailwind custom style for inputs */}
      <style>{`
        .input-field {
          width: 100%;
          padding: 0.5rem 0.75rem;
          border: 1px solid #ccc;
          border-radius: 0.5rem;
          outline: none;
          transition: border-color 0.2s;
        }
        .input-field:focus {
          border-color: #f97316; /* orange-500 */
          box-shadow: 0 0 0 2px rgba(249, 115, 22, 0.3);
        }
      `}</style>
    </div>
  );
};

export default PaymentPage;
