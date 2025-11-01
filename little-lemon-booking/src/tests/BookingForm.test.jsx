import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import BookingForm from "../components/BookingForm";

describe("BookingForm", () => {
  test("renders the BookingForm heading", () => {
    render(<BookingForm availableTimes={["17:00", "18:00"]} />);
    const heading = screen.getByText("Book Now");
    expect(heading).toBeInTheDocument();
  });

  test("validates form submission", () => {
    const mockSubmit = jest.fn();
    render(<BookingForm availableTimes={["17:00", "18:00"]} onSubmit={mockSubmit} />);

    // Fill out form fields
    const dateInput = screen.getByLabelText(/choose date/i);
    const timeSelect = screen.getByLabelText(/choose time/i);
    const guestsInput = screen.getByLabelText(/number of guests/i);
    const occasionSelect = screen.getByLabelText(/occasion/i);
    const submitButton = screen.getByRole("button", { name: /make your reservation/i });

    fireEvent.change(dateInput, { target: { value: "2025-11-01" } });
    fireEvent.change(timeSelect, { target: { value: "18:00" } });
    fireEvent.change(guestsInput, { target: { value: "2" } });
    fireEvent.change(occasionSelect, { target: { value: "Birthday" } });

    fireEvent.click(submitButton);

    expect(mockSubmit).toHaveBeenCalled();
  });
});

