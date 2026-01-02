import React from "react";
import { render, screen } from "@testing-library/react";
import App from "./App";
import { BrowserRouter } from "react-router-dom";
import "@testing-library/jest-dom/extend-expect";
 
test("renders the app without crashing", () => {
  render(
    <BrowserRouter>
      <App />
    </BrowserRouter>
  );
  expect(screen.getByText(/dashboard/i)).toBeInTheDocument();
});