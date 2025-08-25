import React, { Component, ChangeEvent } from "react"

interface UserFormState {
    name: string
    email: string
    age: number
    errorMsg?: string
}

const users: UserFormState[] = []

class UserForm extends Component<{}, UserFormState> {
    constructor(props: {}) {
        super(props)
        this.state = {
        name: "",
        email: "",
        age: 0,
        errorMsg: ""
        }
    }

    handleChange = (event: ChangeEvent<HTMLInputElement>) => {
        const { name, value } = event.target
        this.setState({
            ...this.state,
            [name]: name === "age" ? Number(value) : value
        } as Pick<UserFormState, keyof UserFormState>)
    }

    handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault()
        if (this.validateForm()) {
            const newUser: UserFormState = {
                name: this.state.name,
                email: this.state.email,
                age: this.state.age
            }
            users.push(newUser)
            console.log("Danh sách người dùng:", users)
            this.setState({
                name: "",
                email: "",
                age: 0,
                errorMsg: ""
            })
        }
    }

    validateForm = (): boolean => {
        const { name, email, age } = this.state
        let isValid = true
        if (!name) {
        this.setState({ errorMsg: "Tên không được để trống." })
        isValid = false
        } else if (!email || !email.includes("@")) {
        this.setState({ errorMsg: "Email không hợp lệ." })
        isValid = false
        } else if (age <= 0) {
        this.setState({ errorMsg: "Tuổi phải lớn hơn 0." })
        isValid = false
        } else this.setState({ errorMsg: "" })
        return isValid
    }

    render() {
        return (
            <>
            <form onSubmit={this.handleSubmit} style={{
                display: "flex",
                flexDirection: "column",
                gap: "12px",
                width: "400px",
                margin: "0 auto",
                textAlign: "center",
            }}>
                <h2>&#128203; Nhập thông tin người dùng</h2>
                <input type="text" name="name" placeholder="Họ và tên" value={this.state.name} onChange={this.handleChange}/>
                <input type="email" name="email" placeholder="Email" value={this.state.email} onChange={this.handleChange}/>
                <input type="number" name="age" placeholder="Tuổi" value={this.state.age} onChange={this.handleChange}/>
                <div style={{
                    width: "100%",
                    display: "flex",
                    justifyContent: "space-between"
                }}>
                    <button type="submit">Gửi</button>
                    <button type="button" onClick={() => this.setState({ name: "", email: "", age: 0, errorMsg: "" })}>Xoá tất cả</button>
                </div>
                {this.state.errorMsg && (<p style={{
                    color: "red",
                    fontSize: "12px"
                }}>{this.state.errorMsg}</p>)}
            </form>
            {users.length > 0 && (
                <div style={{textAlign: "center"}}>
                    <h2>&#9989; Thông tin đã nhập</h2>
                    <ul style={{
                            listStyleType: 'none', 
                            padding: 0,
                            maxWidth: '400px',
                        }}>
                        {users.map((user, index) => (
                            <li key={index} style={{
                                backgroundColor: "#e3f2fd",
                                width: "400px",
                                padding: "10px",
                                marginBottom: "10px",
                                borderRadius: "10px",
                                borderLeft: "3px solid #4c94dc"
                            }}>
                                <p>Họ tên: {user.name}</p>
                                <p>Email: {user.email}</p>
                                <p>Tuổi: {user.age}</p>
                            </li>
                        ))}
                    </ul>
                </div>
            )}
            </>
        )
    }
}
export default UserForm
