import React from "react"
interface ClickCounterState {
    count: number
}

class ClickCounter extends React.Component<{}, ClickCounterState> {
    constructor(props: {}) {
        super(props)
        this.state = {
            count: 0
        }
    }
    render() {
        return (
            <div>
                <p>Clicked {this.state.count} times</p>
                <button onClick={() => this.setState({count: this.state.count + 1})}>Click me</button>
            </div>
        )
    }
}
export default ClickCounter
