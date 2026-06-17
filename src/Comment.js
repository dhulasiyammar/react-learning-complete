import React from "react";
class Comment extends React.Component {
  render() {
    return (
      <div>
        <table>
          <tbody>
            <tr>
              <td>Message:</td>
              <td>{this.props.message}</td>
              <td>
                <button onClick={this.props.onDelete}>Delete</button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    );
  }
}
export default Comment;
