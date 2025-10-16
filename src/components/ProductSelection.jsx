import React, { useState } from "react";
import "./ProductSelection.css";

import conference from "../images/conference.jpg";
import auditorium from "../images/auditorium.png";
import presentation from "../images/presentation.jpg";
import largeMeeting from "../images/largeMeeting.avif";
import smallMeeting from "../images/smallMeeting.jpg";

import projectors from "../images/projectors.jpg";
import speaker from "../images/speakers.jpeg";
import microphone from "../images/microphone.jpg";
import whiteboard from "../images/whiteboards.jpg";
import signage from "../images/signage.webp";

function ProductSelection() {
  const rooms = [
    { id: 2, name: "Conference Room", capacity: 15, price: 1500, image: conference },
    { id: 1, name: "Auditorium Hall", capacity: 200, price: 5500, image: auditorium },
    { id: 3, name: "Presentation Room", capacity: 50, price: 3500, image: presentation },
    { id: 4, name: "Large Meeting Room", capacity: 10, price: 1000,  image: largeMeeting },
    { id: 5, name: "Small Meeting Room", capacity: 5, price: 800, image: smallMeeting },
  ];

  const addons = [
    { id: 1, name: "Projectors", price: 200, image: projectors },
    { id: 2, name: "Speaker", price: 35, image: speaker },
    { id: 3, name: "Microphones", price: 45, image: microphone },
    { id: 4, name: "Whiteboards", price: 80, image: whiteboard },
    { id: 5, name: "Signage", price: 80, image: signage },
  ];

  const meals = [
    { id: 1, name: "Breakfast", price: 50 },
    { id: 2, name: "Lunch", price: 60 },
    { id: 3, name: "High Tea", price: 25 },
    { id: 4, name: "Dinner", price: 70 },
  ];

  const [roomCounts, setRoomCounts] = useState(Array(rooms.length).fill(0));
  const [addonCounts, setAddonCounts] = useState(Array(addons.length).fill(0));
  const [mealCounts, setMealCounts] = useState(Array(meals.length).fill(0));
  const [showDetails, setShowDetails] = useState(false);

  const handleIncrement = (index, type) => {
    if (type === "room") {
      const updated = [...roomCounts];
      updated[index]++;
      setRoomCounts(updated);
    } else if (type === "addon") {
      const updated = [...addonCounts];
      updated[index]++;
      setAddonCounts(updated);
    }
  };

  const handleDecrement = (index, type) => {
    if (type === "room") {
      const updated = [...roomCounts];
      if (updated[index] > 0) updated[index]--;
      setRoomCounts(updated);
    } else if (type === "addon") {
      const updated = [...addonCounts];
      if (updated[index] > 0) updated[index]--;
      setAddonCounts(updated);
    }
  };
  const handleMealChange = (index, value) => {
    const updated = [...mealCounts];
    updated[index] = parseInt(value) || 0;
    setMealCounts(updated);
  };

  const totalRoomCost = roomCounts.reduce(
    (sum, qty, i) => sum + qty * rooms[i].price,
    0
  );
  const totalAddonCost = addonCounts.reduce(
    (sum, qty, i) => sum + qty * addons[i].price,
    0
  );
  const totalMealCost = mealCounts.reduce(
    (sum, qty, i) => sum + qty * meals[i].price,
    0
  );
  const totalCost = totalRoomCost + totalAddonCost + totalMealCost;

  const combinedSelections = [
    ...rooms.map((r, i) => ({
      name: r.name,
      qty: roomCounts[i],
      price: r.price,
      total: roomCounts[i] * r.price,
    })),
    ...addons.map((a, i) => ({
      name: a.name,
      qty: addonCounts[i],
      price: a.price,
      total: addonCounts[i] * a.price,
    })),
    ...meals.map((m, i) => ({
      name: m.name,
      qty: mealCounts[i],
      price: m.price,
      total: mealCounts[i] * m.price,
    })),
  ].filter((item) => item.qty > 0);
  return (
    <div className="product-selection">
      <header className="navbar">
        <h1 className="navbar-title">Conference Expense Planner</h1>
        <nav>
          <button>Venue</button>
          <button>Add-ons</button>
          <button>Meals</button>
        </nav>
        <button className="details-btn" onClick={() => setShowDetails(true)}>
            Show Details
          </button>
      </header>

      <main className="content">
        <section className="section" id="venue">
          <h2 className="section-title">Venue Room Selection</h2>
          <div className="card-container">
            {rooms.map((room, i) => (
              <div key={room.id} className="card">
                <img src={room.image} alt={room.name} className="card-img" />
                <h3>{room.name}</h3>
                <p>Capacity: {room.capacity}</p>
                <p>Price: ${room.price.toLocaleString()}</p>
                <div className="counter">
                  <button onClick={() => handleDecrement(i, "room")}>-</button>
                  <span>{roomCounts[i]}</span>
                  <button onClick={() => handleIncrement(i, "room")}>+</button>
                </div>
              </div>
            ))}
          </div>
          <div className="total">
            <p>Total Cost: ${totalRoomCost.toLocaleString()}</p>
          </div>
        </section>
        <section className="section">
          <h2 className="section-title">Add-ons Selection</h2>
          <div className="card-container">
            {addons.map((item, i) => (
              <div key={item.id} className="card">
                <img src={item.image} alt={item.name} className="card-img" />
                <h3>{item.name}</h3>
                <p>Price: ${item.price}</p>
                <div className="counter">
                  <button onClick={() => handleDecrement(i, "addon")}>-</button>
                  <span>{addonCounts[i]}</span>
                  <button onClick={() => handleIncrement(i, "addon")}>+</button>
                </div>
              </div>
            ))}
          </div>
          <div className="total">
            <p>Total Cost: ${totalAddonCost.toLocaleString()}</p>
          </div>
        </section>
        <section className="section">
          <h2 className="section-title">Meals Selection</h2>
          <div className="meals-container">
            {meals.map((meal, i) => (
              <div key={meal.id} className="meal-card">
                <h3>{meal.name}</h3>
                <p>Price: ${meal.price}</p>
                <div className="meal-input">
                  <label>Number of people:</label>
                  <input
                    type="number"
                    min="0"
                    value={mealCounts[i]}
                    onChange={(e) => handleMealChange(i, e.target.value)}
                  />
                </div>
              </div>
            ))}
          </div>
          <div className="total">
            <p>Total Cost: ${totalMealCost.toLocaleString()}</p>
          </div>
        </section>
      </main>
      {showDetails && (
        <div className="modal-overlay">
          <div className="modal-content">
            <h2>Event Summary</h2>
            {combinedSelections.length > 0 ? (
              <table className="details-table">
                <thead>
                  <tr>
                    <th>Item</th>
                    <th>Qty</th>
                    <th>Price</th>
                    <th>Subtotal</th>
                  </tr>
                </thead>
                <tbody>
                  {combinedSelections.map((item, i) => (
                    <tr key={i}>
                      <td>{item.name}</td>
                      <td>{item.qty}</td>
                      <td>${item.price}</td>
                      <td>${item.total.toLocaleString()}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            ) : (
              <p>No items selected yet.</p>
            )}
            <h3>Total: ${totalCost.toLocaleString()}</h3>
            <button onClick={() => setShowDetails(false)}>Close</button>
          </div>
        </div>
      )}
    </div>
  );
}

export default ProductSelection;
