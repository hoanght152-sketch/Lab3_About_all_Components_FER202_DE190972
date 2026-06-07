import React, { Component } from 'react';

class Result extends Component {
  render() {
    // Nhận điểm số và hàm chơi lại từ props của component cha truyền xuống
    const { score, onReset } = this.props;

    return (
      <div>
        <h1>Quiz Ended</h1>
        <h2>Your Score: {score}</h2>
        {/* Tính năng Replay theo yêu cầu đề bài */}
        <button onClick={onReset}>Play Again</button>
      </div>
    );
  }
}

export default Result;