const root = ReactDOM.createRoot(document.getElementById("root"));
const heading = React.createElement("h1", {}, "Hello Dilip Kumavat");

const parent = React.createElement(
  "div",
  { id: "parent" },
  React.createElement("div", { id: "child" }, [
    React.createElement("h1", { id: "headingOne" }, "This is H1 Tag"),
    React.createElement("h2", { id: "headingTwo" }, "This is H2 Tag"),
    heading
  ]),
);
root.render(parent);
