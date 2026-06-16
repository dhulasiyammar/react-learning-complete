class NextState extends React.Component {
  static defaultProps = {
    count: 11,
  };

  constructor(props) {
    super(props);
    this.state = {
      count: props.count ?? 11,
    };
    console.log("constructor", this.state.count);
  }

  nextStateEx = () => {
    this.setState((nextState) => {
      if (nextState.count % 2 === 0) {
        return { count: nextState.count + 100 };
      } else {
        return { count: nextState.count - 100 };
      }
    });
  };

  render() {
    return (
      <div>
        <h1>Count:dddddd {this.props.count}</h1>
        <input
          type="number"
          value={this.state.count}
          onChange={(e) => this.setState({ count: Number(e.target.value) })}
        />
        <button onClick={this.nextStateEx}>verify Count</button>
      </div>
    );
  }
}

ReactDOM.createRoot(document.getElementById("root")).render(<NextState />);
