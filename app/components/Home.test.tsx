import "@testing-library/jest-dom";
import { render, screen } from "@testing-library/react";
import Home from "./Home";

beforeAll(() => {
  console.log("before all");
});

beforeEach(() => {
  console.log("test");
});
function sum(num1: number, num2: number) {
  return num1 + num2;
}

test("add 2 + 3 = 5", () => {
  expect(sum(2, 6)).toBe(8);
  expect(sum(4, 2)).not.toBe(8);
});

async function getResponse() {
  setTimeout(() => {}, 1000);
  return { value: "hello world" };
}

test("async funciton ", async () => {
  const res = await getResponse();
  expect(res).toEqual({ value: "hello world" });
});

describe("component testing", () => {
  beforeEach(() => render(<Home />));
  it("rendering home components", () => {
    const text = screen.getByText(/home/i);
    expect(text).toBeInTheDocument();
  });
  it("rendering home component again", () => {
    const text = screen.getByRole("heading", { level: 1 });
    expect(text).toBeInTheDocument();
  });
  it("rendering description", () => {
    const text = screen.getByTestId("desc");
    expect(text.textContent).toMatch("description");
  });
});
