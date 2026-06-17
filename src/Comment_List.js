import React from "react";
import Comment from "./Comment";
class Comment_List extends React.Component {
  render() {
    return (
      <div>
        {this.props.messages.map((comment, index) => (
          <Comment
            key={index}
            message={comment}
            onDelete={() => this.props.onDelete(index)}
          />
        ))}
      </div>
    );
  }
}
export default Comment_List;
