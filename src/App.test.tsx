import { render, screen } from "@testing-library/react";
import RequestList from "./App";

describe("RequestList (sample check)", () => {
  it("shows the initial total of approved requests", () => {
    render(<RequestList />);
    expect(screen.getByText("Total Approved: 2")).toBeInTheDocument();
  });
});
