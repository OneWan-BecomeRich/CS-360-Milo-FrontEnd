import { render, screen, waitFor } from "@testing-library/react";
import "@testing-library/jest-dom";
import userEvent from "@testing-library/user-event";
import { RegisterForm } from "@/app/register/form";

describe("RegisterForm Component", () => {
  it("renders the registration form fields and submit button", () => {
    render(<RegisterForm />);

    // Check if email and password input fields are present
    expect(screen.getByLabelText(/email/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/password/i)).toBeInTheDocument();

    // Check if the submit button is present
    expect(
      screen.getByRole("button", { name: /sign up/i })
    ).toBeInTheDocument();
  });

  it("requires email and password to be filled before submitting", async () => {
    render(<RegisterForm />);

    // Try to submit the form without filling it
    userEvent.click(screen.getByRole("button", { name: /sign up/i }));

    // Wait for the error messages to appear
    await waitFor(() => {
      expect(screen.getByText(/email is required/i)).toBeInTheDocument();
      expect(screen.getByText(/password is required/i)).toBeInTheDocument();
    });
  });
});
