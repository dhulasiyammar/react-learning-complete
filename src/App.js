import React from "react";
import Comment_List from "./Comment_List";
import Comment from "./Comment";
import Comments_Dialog from "./Comments-Dialog";
class App extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      messages: ["This is the first comment", "This is the second comment"],
    };
  }

  handleDelete = (index) => {
    const newComments = [...this.state.messages];
    newComments.splice(index, 1);
    this.setState({ messages: newComments });
  };

  onAddComment = (comment) => {
    this.setState((prevState) => ({
      messages: [...prevState.messages, comment],
    }));
  };

  render() {
    return (
      <div className="App">
        <Comments_Dialog
          messages={this.state.messages}
          onAddComment={this.onAddComment}
        />
        <Comment_List
          messages={this.state.messages}
          onDelete={this.handleDelete}
        />
      </div>
    );
  }
}

export default App;
