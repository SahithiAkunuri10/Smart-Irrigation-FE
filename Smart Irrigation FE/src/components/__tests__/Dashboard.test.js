import React from "react";
import { render, screen, fireEvent, waitFor, act } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import Dashboard from "../Dashboard"; // Adjust the path if needed
import axios from "axios";
import CONFIG from "../../config";
import { ThemeProvider } from "../ThemeContext";
import { ToastContainer } from "react-toastify";
import MockAdapter from "axios-mock-adapter";
 
const mock = new MockAdapter(axios);
 
describe("Dashboard Component", () => {
  beforeEach(() => {
    localStorage.setItem("token", "fake-token"); // Mock authentication
    mock.reset();
  });
 
  afterEach(() => {
    localStorage.removeItem("token");
  });
 
  test("Redirects to login if no token is present", async () => {
    localStorage.removeItem("token"); // Simulate no user authentication
 
    render(
      <MemoryRouter>
        <ThemeProvider>
          <Dashboard />
        </ThemeProvider>
      </MemoryRouter>
    );
 
    await waitFor(() => {
      expect(window.location.pathname).toBe("/login");
    });
  });
 
  test("Renders Dashboard correctly", async () => {
    mock.onGet(CONFIG.SENSOR_DATA).reply(200, [{ temperature: 25, humidity: 60 }]);
    mock.onGet(CONFIG.WATER_RESERVOIR).reply(200, { currentLevel: 50 });
 
    render(
      <MemoryRouter>
        <ThemeProvider>
          <Dashboard />
          <ToastContainer />
        </ThemeProvider>
      </MemoryRouter>
    );
 
    expect(screen.getByText("Smart Irrigation")).toBeInTheDocument();
    await waitFor(() => expect(screen.getByText("Temperature is above the normal level")).toBeTruthy());
  });
 
  test("Triggers irrigation successfully", async () => {
    mock.onGet(CONFIG.IRRIGATION_TRIGGER).reply(200, "Triggering irrigation for 15 minutes");
 
    render(
      <MemoryRouter>
        <ThemeProvider>
          <Dashboard />
          <ToastContainer />
        </ThemeProvider>
      </MemoryRouter>
    );
 
    await act(async () => {
      await waitFor(() => expect(screen.getByText("Triggering irrigation for 15 minutes")).toBeTruthy());
    });
  });
 
  test("Handles notification toggle", async () => {
    render(
      <MemoryRouter>
        <ThemeProvider>
          <Dashboard />
        </ThemeProvider>
      </MemoryRouter>
    );
 
    const bellIcon = screen.getByRole("button", { name: /notifications/i });
fireEvent.click(bellIcon);
 
    await waitFor(() => {
      expect(screen.getByText("No new alerts")).toBeInTheDocument();
    });
  });
});