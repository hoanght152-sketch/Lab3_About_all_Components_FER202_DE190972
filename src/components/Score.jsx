import React, { Component } from 'react';

class Score extends Component {
  render() {
    // Nhận điểm số từ props truyền vào [cite: 15, 23]
    const { score, onReset } = this.props;

    return (
      <div>
        <h1>Quiz Ended</h1>
        <h2>Your Score: {score}</h2>
        {/* Nút hỗ trợ tính năng chơi lại [cite: 16] */}
        <button onClick={onReset}>Play Again</button>
      </div>
    );
  }
}

export default Score;