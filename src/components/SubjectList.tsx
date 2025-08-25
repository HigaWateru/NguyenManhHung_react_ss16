import React from "react"
const subjects: string[] = ["Toán", "Văn", "Anh", "Hoá", "Sinh"]

const SubjectList: React.FC = () => {
  return (
    <>
    <h1>Danh sách môn học</h1>
    <ul style={{listStyleType: 'none'}}>
      {subjects.map((sub, index) => <li key={index} style={{
        width: '400px',
        textAlign: 'center',
        padding: "15px",
        marginBottom: "10px",
        borderRadius: "10px",
        backgroundColor: "#e0f7fa"
      }}>{sub}</li>)}
    </ul>
    </>
  )
}

export default SubjectList
