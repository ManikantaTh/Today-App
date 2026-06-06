function ProgressCard({ progress }) {
  return (
    <div className="card">
      <h3>Today's Progress</h3>

      <div className="progress-circle">
        {progress}%
      </div>

      <p>
        Keep going, every step counts.
      </p>
    </div>
  );
}

export default ProgressCard;