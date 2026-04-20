import {Component} from 'react'
import './index.css'

class Speedometer extends Component {
  state ={speed : 0}
  accelerate = () => {
    this.setState (prevState => ({
      speed : prevState.speed <200 ? prevState.speed+10 : 200
      
    }))
  }

  applyBreak = () => {
    this.setState (prevState => ({
       speed : prevState.speed >0 ? prevState.speed-10 : 0
    }))
  }

  render() {
    const {speed}= this.state
    return (
      <div className="container">
        <h1 className="heading">SPEEDOMETER</h1>
        <img
          className="image"
          src="https://assets.ccbp.in/frontend/react-js/speedometer-img.png"
          alt="Speedometer"
        />
        <h1 className="title">Speed is {speed}mph</h1>
        <p className="des">Min limit is 0mph, Max limit is 200mph</p>
        <div>
          <button className="button acc-btn" onClick={this.accelerate}>Accelerate</button>
          <button className="button br-btn" onClick={this.applyBreak}>Apply Brake</button>
        </div>
      </div>
    )
  }
}

export default Speedometer
