function WelcomeScreen({
  setScreen,
}) {
  return (
    <div className="container">
      <div className="logo">T</div>

      <h1>Today</h1>

      <p className="tagline">
        Small Steps for Yourself
      </p>

      <button
        className="start-btn"
        onClick={() =>
          setScreen("name")
        }
      >
        Get Started
      </button>
    </div>
  );
}

export default WelcomeScreen;