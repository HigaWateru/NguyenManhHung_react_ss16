import React from "react"
interface State {
    isDarkMode: boolean
}

class ThemeSwitcher extends React.Component<{}, State> {
    constructor(props: {}) {
        super(props)
        this.state = {
            isDarkMode: false,
        }
    }
    componentDidUpdate(_: {}, prevState: State): void {
        if(prevState.isDarkMode !== this.state.isDarkMode) {
            document.body.style.color = this.state.isDarkMode ? "white" : "black"
            document.body.style.backgroundColor = this.state.isDarkMode ? "#333" : "white"
        }
    }
    render(): React.ReactNode {
        return (
            <div>
                <h2>{!this.state.isDarkMode ? "\u2600 Chế độ sáng đang bật" : "\u2601 Chế độ tối đang bật"}</h2>
                <button onClick={() => this.setState({isDarkMode: !this.state.isDarkMode})}>Chuyển theme</button>
            </div>
        )
    }
}
export default ThemeSwitcher