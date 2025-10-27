import './Hello.css';

function Hello() {
  let hi="hello-container";
  let pa="This is a simple hello page — styled neatly and ready to expand!";
  return (
    <div className={hi}>
      <h1 className="hello-title">Welcome to My React App 👋</h1>
      <p className="hello-text">
        {pa}
      </p>
      <button className="hello-button">Say Hello</button>
    </div>
  );
}

export default Hello;
