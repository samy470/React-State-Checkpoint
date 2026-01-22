import React, { Component } from 'react';
import './App.css';

class App extends Component {
  constructor(props) {
    super(props);
    
    this.state = {
      Person: {
        fullName: "Bruce Wayne",
        bio: "Billionaire philanthropist by day, vigilante crime fighter by night. After witnessing his parents' murder as a child, Bruce Wayne dedicated his life to combating crime in Gotham City. Master detective, martial artist, and tactical genius who operates under the persona of Batman.",
        imgSrc: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTbHp_q-zxnvdvl7yZuY8J_6S_9LjTT5vI_TQ&s",
        profession: "Vigilante Crime Fighter & CEO of Wayne Enterprises"
      },
      shows: false,
      mountTime: new Date(),
      timeSinceMount: 0
    };
  }

  toggleShow = () => {
    this.setState(prevState => ({
      shows: !prevState.shows
    }));
  };

  componentDidMount() {
    this.interval = setInterval(() => {
      const now = new Date();
      const secondsSinceMount = Math.floor((now - this.state.mountTime) / 1000);
      this.setState({
        timeSinceMount: secondsSinceMount
      });
    }, 1000);
  }

  componentWillUnmount() {
    clearInterval(this.interval);
  }

  render() {
    const { Person, shows, timeSinceMount } = this.state;

    return (
      <div className="App">
        <header className="App-header">
          <h1 className="app-title">The Batman Profile</h1>
          
          <button 
            onClick={this.toggleShow}
            className={`toggle-btn ${shows ? 'hide' : 'show'}`}
          >
            {shows ? 'Hide Profile' : 'Show Profile'}
          </button>

          <div className="timer-container">
            <h3 className="timer-title">Time Since Mount</h3>
            <p className="timer-display">{timeSinceMount} seconds</p>
            <small className="mount-time">
              Component mounted at: {this.state.mountTime.toLocaleTimeString()}
            </small>
          </div>

          {shows && (
            <div className="profile-card">
              <img 
                src={Person.imgSrc} 
                alt={Person.fullName}
                className="profile-image"
              />
              
              <h2 className="profile-name">{Person.fullName}</h2>
              
              <h3 className="profile-profession">{Person.profession}</h3>
              
              <div className="bio-container">
                <h4 className="bio-title">Biography:</h4>
                <p className="bio-text">{Person.bio}</p>
              </div>
              
              <div className="info-container">
                <h4 className="info-title">Profile Information:</h4>
                <p className="info-item">
                  <strong>Full Name:</strong> {Person.fullName}
                </p>
                <p className="info-item">
                  <strong>Profession:</strong> {Person.profession}
                </p>
              </div>
            </div>
          )}
        </header>
      </div>
    );
  }
}

export default App;