import React from "react";

class Comments_Dialog extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      comment: "",
    };
  }

  onAddComment = () => {
    const { comment } = this.state;
    if (comment) {
      this.props.onAddComment(comment);
      this.setState({ comment: "" });
    }
  };
  render() {
    return (
      <div>
        <h2>Comments</h2>
        <input
          type="text"
          placeholder="Enter your comment here"
          value={this.state.comment}
          onChange={(e) => this.setState({ comment: e.target.value })}
        />
        <button onClick={this.onAddComment}>Add Comment</button>
      </div>
    );
  }
}
export default Comments_Dialog;
