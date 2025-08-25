import React from "react"
interface Status {
    isLoggedIn: boolean
}
const box = {
    textAlign: 'center',
    padding: '20px',
    borderRadius: '10px',
    backgroundColor: '#e0f7fa',
}
class LoginStatus extends React.Component<{}, Status> {
    constructor(props: {}) {
        super(props)
        this.state = {
            isLoggedIn: false
        }
    }
    handleLogin = () => {
        this.setState({ isLoggedIn: true })
    }
    handleLogout = () => {
        this.setState({ isLoggedIn: false })
    }
    render() {
        return (
            <div>
                {this.state.isLoggedIn ? (
                    <div style={box}>
                        <h2>Xin chào, User!</h2>
                        <button onClick={this.handleLogout}>Đăng xuất</button>
                    </div>
                ) : (
                    <div style={box}>
                        <h2>Vui lòng đăng nhập để tiếp tục.</h2>
                        <button onClick={this.handleLogin}>Đăng nhập</button>
                    </div>
                )}
            </div>
        )
    }
}
export default LoginStatus