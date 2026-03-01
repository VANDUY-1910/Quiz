import React from "react";

function Results({ score, totalQuestionNum, restarQuiz }) {
  return (
    <>
      <h2>Kết quả</h2>
      <p className="result">
        Bạn trả lời đúng {score}/{totalQuestionNum} câu
      </p>
      <div className="resultButtonsContainer">
        <button className="result-button">Xem lại</button>
        <button className="result-button" onClick={restarQuiz}>
          Làm lại
        </button>
      </div>
    </>
  );
}

export default Results;
