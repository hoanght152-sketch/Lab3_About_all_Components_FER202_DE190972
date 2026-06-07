import React, { Component } from 'react';
import Question from './Question';
import Score from './Score';

class QuizApp extends Component {
  constructor(props) {
    super(props);
    // Khởi tạo state gốc theo đúng thiết kế cấu trúc hình ảnh [cite: 7]
    this.state = {
      questions: [
        {
          id: 1,
          question: "What is the capital of France?",
          options: ["Paris", "London", "Berlin", "Madrid"],
          answer: "Paris"
        },
        {
          id: 2,
          question: "What is the largest planet in our solar system?",
          options: ["Jupiter", "Saturn", "Mars", "Earth"],
          answer: "Jupiter"
        }
      ],
      currentQuestion: 0,
      score: 0,
      quizEnd: false
    };
  }

  // Phương thức xử lý việc click chọn đáp án và kiểm tra đúng/sai [cite: 8, 12, 17, 18]
  handleAnswerSelect = (selectedOption) => {
    const { questions, currentQuestion, score } = this.state;
    const currentQuiz = questions[currentQuestion];
    
    let updatedScore = score;

    // Nếu đáp án chọn trùng khớp với câu trả lời đúng, tăng điểm số [cite: 19]
    if (selectedOption === currentQuiz.answer) {
      updatedScore += 1;
    }

    const nextQuestion = currentQuestion + 1;
    
    // Kiểm tra xem đã hết danh sách câu hỏi chưa [cite: 20, 22]
    if (nextQuestion < questions.length) {
      this.setState({
        score: updatedScore,
        currentQuestion: nextQuestion // Chuyển sang câu tiếp theo [cite: 20]
      });
    } else {
      this.setState({
        score: updatedScore,
        quizEnd: true // Đánh dấu kết thúc bài quiz [cite: 22]
      });
    }
  };

  // Phương thức reset trò chơi về trạng thái ban đầu [cite: 16]
  handleResetQuiz = () => {
    this.setState({
      currentQuestion: 0,
      score: 0,
      quizEnd: false
    });
  };

  render() {
    const { questions, currentQuestion, score, quizEnd } = this.state;

    return (
      <div>
        {/* Điều kiện Render: Nếu quizEnd là true thì đổi sang màn hình Score [cite: 22, 23] */}
        {quizEnd ? (
          <Score 
            score={score} 
            onReset={this.handleResetQuiz} 
          />
        ) : (
          <Question
            questionData={questions[currentQuestion]}
            currentQuestionIndex={currentQuestion}
            onAnswerSelect={this.handleAnswerSelect}
          />
        )}
      </div>
    );
  }
}

export default QuizApp;