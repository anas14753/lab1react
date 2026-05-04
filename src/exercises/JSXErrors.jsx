export default function JSXErrors() {
  return (
    <div>
      <FixedComponent1 />
      <FixedComponent2 />
      <FixedComponent3 />
    </div>
  );
}

// ERROR 1 FIX: Wrapped in Fragment (<>...</>) because components must have one root.
function FixedComponent1() {
  return (
    <>
      <h1>Hello</h1>
      <p>This is fixed</p>
    </>
  );
}

// ERROR 2 FIX: Used ternary operator because `if` statements don't work inside JSX.
function FixedComponent2() {
  const isTrue = true;
  return (
    <div>
      <p>Result: {isTrue ? 'Yes' : 'No'}</p>
    </div>
  );
}

// ERROR 3 FIX: Used `className` instead of `class` and closed the `img` tag.
function FixedComponent3() {
  return (
    <div className="container">
      <img src="cat.jpg" alt="cat" />
      <p>A paragraph</p>
    </div>
  );
}