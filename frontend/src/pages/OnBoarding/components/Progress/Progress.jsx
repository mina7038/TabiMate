import "./Progress.css";

function Progress({ step }) {
  return (
    <div className="progress">

      {[0, 1, 2, 3].map((index) => (

        <span
          key={index}
          className={
            index <= step
              ? "progress-item active"
              : "progress-item"
          }
        />

      ))}

    </div>
  );
}

export default Progress;