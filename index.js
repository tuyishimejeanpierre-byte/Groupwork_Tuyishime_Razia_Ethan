// an array of objects
const students = [
  { name: "Alice", marks: 80 },
  { name: "Bob", marks: 45 },
  { name: "Charlie", marks: 60 }
];

//array for storing results
 let passedStudents = [];
  let failedStudents = [];

  //handles the built report
  let report = "";
  
  //holds the totalScore
   let totalScore = 0


   //overall function for the whole process
  function processStudentData(students){
    console.log(students)
    
    //loops through each student
    for (let i = 0; i < students.length; i++){
        let student = students[i]

        //adds up to get totalScore
        calculateTotalScore(student);

        //ranks the student basing on the marks
        gradingStudent(student);
        
    }

    // calculates the overall average of all students
    calculateAverage(students);
  }
  function calculateTotalScore(student){
   
    totalScore += student.marks
    
  }
    

  // determines if the student has passed or failed
  function gradingStudent(student){

    //checks if student passed
    if(student.marks >= 50){
         passedStudents.push(student.name)
    }else{
        return failedStudents.push(student.name)
    }

    //adding up the result on the report
     report += student.name + " scored " + student.marks + "\n";
    
}

//calculates the average overall of all students perfomance
function calculateAverage(student){
    let average = totalScore/students.length
    report += "\nAverage Score: " + average + "\n";
  report += "Passed: " + passedStudents.join(", ") + "\n";
  report += "Failed: " + failedStudents.join(", ") + "\n";

  console.log(report);

  return {
    average: average,
    passed: passedStudents,
    failed: failedStudents,
    report: report
  };
}

// runs the process
processStudentData(students);
