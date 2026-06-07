import React, { Component } from 'react';

class Question extends Component {
  render() {
    const { questionData, currentQuestionIndex, onAnswerSelect } = this.props;

    return (
      <div>
        <h2>Question {currentQuestionIndex + 1}</h2>
        <h1>{questionData.question}</h1>
        
        <div>
          {questionData.options.map((option, index) => (
            <button 
              key={index} 
              onClick={() => onAnswerSelect(option)}
              style={{ display: 'block', margin: '5px 0' }}
            >
              {option}
            </button>
          ))}
        </div>
      </div>
    );
  }
}

export default Question;