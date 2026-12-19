import { render, screen } from "@testing-library/react";
import { MemoryRouter, Routes, Route } from "react-router-dom";
import AppProvider from "../frontend/src/context/AppContext";
import { PrivatePages } from "../frontend/src/App";

test("signed-out visitors cannot open the dashboard", async () => {
  render(<MemoryRouter initialEntries={["/dashboard"]}>
    <AppProvider>
      <Routes>
        <Route path="/dashboard" element={<PrivatePages />} />
        <Route path="/login" element={<p>Sign in first</p>} />
      </Routes>
    </AppProvider>
  </MemoryRouter>);
  expect(await screen.findByText("Sign in first")).toBeTruthy();
});
