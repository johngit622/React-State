import React, { Component } from "react";

class App extends Component {
  constructor(props) {
    super(props);

    // ✅ State
    this.state = {
      Person: {
        fullName: "John Doe",
        bio: "I am a React developer in training.",
        imgSrc: "https://via.placeholder.com/200",
        profession: "Software Developer",
      },
      shows: false,
      time: 0,
    };
  }

  // ✅ Lifecycle methods
  componentDidMount() {
    this.interval = setInterval(() => {
      this.setState((prevState) => ({
        time: prevState.time + 1,
      }));
    }, 1000);
  }

  componentWillUnmount() {
    clearInterval(this.interval);
  }

  // ✅ Toggle method
  toggleShow = () => {
    this.setState({ shows: !this.state.shows });
  };

  render() {
    return (
      <div style={{ textAlign: "center", padding: "40px" }}>
        <button onClick={this.toggleShow}>
          {this.state.shows ? "Hide Profile" : "Show Profile"}
        </button>

        {this.state.shows && (
          <div style={{ marginTop: "20px" }}>
            <img src={this.state.Person.imgSrc} alt="profile" width="200" />
            <h2>{this.state.Person.fullName}</h2>
            <p>{this.state.Person.bio}</p>
            <p>
              <strong>Profession:</strong> {this.state.Person.profession}
            </p>
          </div>
        )}

        <p style={{ marginTop: "20px" }}>
          ⏱ Time since component mounted: {this.state.time} seconds
        </p>
      </div>
    );
  }
}

export default App;
