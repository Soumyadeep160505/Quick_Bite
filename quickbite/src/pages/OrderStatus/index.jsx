import React from "react";

const OrderStatus = () => {
  const steps = [
    { id: 1, label: "Order Placed", icon: "📝", completed: true },
    { id: 2, label: "Restaurant Preparing", icon: "👨‍🍳", completed: true },
    { id: 3, label: "Out for Delivery", icon: "🚴‍♂️", completed: false },
    { id: 4, label: "Delivered", icon: "✅", completed: false },
  ];

  return (
    <div className="qb-page" style={{ paddingTop: 20 }}>

      {/* Title */}
      <h1
        style={{
          fontSize: "28px",
          fontWeight: "900",
          marginBottom: "25px",
          color: "#ff2b2b",
        }}
      >
        Order Status
      </h1>

      {/* Main Card */}
      <div
        style={{
          background: "#ffffff",
          padding: "22px",
          borderRadius: "16px",
          border: "1px solid #f5cccc",
          boxShadow: "0 6px 18px rgba(255, 90, 90, 0.18)",
        }}
      >
        {/* ETA */}
        <div
          style={{
            textAlign: "center",
            marginBottom: "25px",
          }}
        >
          <h2 style={{ fontSize: "22px", fontWeight: "800" }}>
            Estimated Delivery
          </h2>
          <p
            style={{
              fontSize: "18px",
              marginTop: "5px",
              fontWeight: "700",
              color: "#ff3b3b",
            }}
          >
            25–30 minutes
          </p>
        </div>

        {/* Steps Timeline */}
        <div style={{ marginTop: "10px" }}>
          {steps.map((step, index) => (
            <div
              key={step.id}
              style={{
                display: "flex",
                alignItems: "center",
                marginBottom: "20px",
                opacity: step.completed ? 1 : 0.6,
                animation: "fadeUp 0.4s ease forwards",
                animationDelay: `${index * 120}ms`,
              }}
            >
              {/* Icon */}
              <div
                style={{
                  fontSize: "26px",
                  marginRight: "14px",
                  width: "40px",
                  height: "40px",
                  borderRadius: "12px",
                  background: step.completed
                    ? "#ffe0e0"
                    : "#fff3f3",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                {step.icon}
              </div>

              {/* Label */}
              <span
                style={{
                  fontSize: "16px",
                  fontWeight: step.completed ? "800" : "600",
                }}
              >
                {step.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default OrderStatus;
