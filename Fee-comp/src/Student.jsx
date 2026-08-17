import React from 'react';
const Student = () =>{
    const Students = [
        {id: 1, name:"Aman", marks:85, course:"BCA", attendance:92},
        {id: 2, name:"Riya", marks:45, course:"BCA", attendance:78},
        {id: 3, name:"Karan", marks:72, course:"BBA", attendance:55},
        {id: 4, name:"Neha", marks:30, course:"BCA", attendance:95},
        {id: 5, name:"Arjun", marks:92, course:"BBA", attendance:40},
        {id: 6, name:"Sonia", marks:55, course:"BCA", attendance:65},
    ];

    const finalStatus = (marks, attendance) =>{
        if(marks<50){
            return "Fail";
        }
        else if(marks>50 && attendance>60){
            return "Pass";
        }
        else if(marks>50 && attendance<60){
            return "Attendance Shortage";
        }
        return "Fail";
    };
    return (
        <div style={{ padding: "20px"}}>
      <h2>Student Result Table</h2>
      <table border="1" cellPadding="10" cellSpacing="0" style={{ width: "100%", borderCollapse: "collapse" }}>
        <thead>
          <tr>
            <th>Name</th>
            <th>Course</th>
            <th>Marks</th>
            <th>Attendance</th>
            <th>Final Status</th>
          </tr>
        </thead>
        <tbody>
          {Students.map((student) => (
            <tr key={student.id}>
              <td>{student.name}</td>
              <td>{student.course}</td>
              <td>{student.marks}</td>
              <td>{student.attendance}%</td>
              <td>{finalStatus(student.marks, student.attendance)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Student;
