function NameScreen({
  name,
  setName,
  setScreen,
}) {
  return (
    <div className="container">
      <h2>
        What should we call you?
      </h2>

      <input
        className="name-input"
        type="text"
        value={name}
        onChange={(e) =>
          setName(e.target.value)
        }
      />

      <button
        className="start-btn"
        disabled={!name.trim()}
        onClick={() =>
          setScreen("home")
        }
      >
        Continue
      </button>
    </div>
  );
}

export default NameScreen;