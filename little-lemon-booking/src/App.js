import React from "react";
import BookingForm from "./components/BookingForm";

function App() {
  return (
    <div className="App">
      <h1>Little Lemon</h1>
      <BookingForm availableTimes={["17:00", "18:00", "19:00"]} />
    </div>
  );
}

export default App;
