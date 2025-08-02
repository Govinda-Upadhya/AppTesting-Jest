import "@testing-library/jest-dom";
import { render, screen } from "@testing-library/react";

import Notesinput from "./notesinput";

describe("testing the notesinput components", () => {
  beforeEach(() => {
    render(<Notesinput />);
  });
  it('title "Notes App" is present or not.', () => {
    const text = screen.getByText(/Notes App/i);
    console.log(text);
    expect(text).toBeInTheDocument();
  });
});
