import yellow from "../assets/yellow.svg";

function ProgressBar({ current, total, mode }) {
  return (
    <div className="progress-section">
      <div className="progress-title">
        <div className="progress-heading">
          <img src={yellow} alt="" className="title-flower" />
          <span className="label-text">
            {mode === "review" ? "복습 문장" : "오늘의 문장"}
          </span>
        </div>

        <div className="progress-count">
          {current} / {total}
        </div>
      </div>
    </div>
  );
}

export default ProgressBar;
