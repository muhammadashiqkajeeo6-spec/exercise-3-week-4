// TODO: Create a global variable called globalCount
let globalCount = 0;
// TODO: Create a function that demonstrates local scope
function demonstrateLocalScope(){
let localCount = 10;
console.log("inside demonstrateLocalScope-localCount:",localCount);
console.log("Inside demonstrateLocalScope - globalCount:", globalCount);
}
// TODO: Create a function that tries to modify both variables
function modifyVariables() {
globalCount += 5;
console.log("Inside modifyVariables - updated globalCount:", globalCount);

try {
localCount += 5;
} catch (error) {
console.log("Cannot modify localCount outside its scope:", error.message);
}
}

// Run the scope demonstrations
demonstrateLocalScope();
modifyVariables();
console.log("Outside functions - globalCount is now:", globalCount);
// TODO: Create a Student constructor function
function Student(name, age, course){
  this.name = name;
  this.age = age;
  this.course = course;
  this.introduce = function(){
    return `Hi, im ${this.name}(${this.age}), studying ${this.course}.`;
  }
}

// TODO: Create several student instances
const student1 = new Student("ismaeel",24,"IT support");
const student2 = new Student("masala",32,"full stack development");
const student3 = new Student("matthew", 20, "UI/UX Design");
const student4 = new Student("abdul",80,"front-end web development");
const student5 = new Student("nadia",19,"call centre operator")
// TODO: Create an object literal with nested properties
const academyCourse = {
title: "Front-End Web Development",
module: 1,
instructor: {
name: "muhammadashiq kajee",
email: "muhammadashiqkajeeo6@gmail.com",
},
topics: {
week1: "html & css",
week2: "javascript basics",
week3: "scope and objects",
},
};

console.log("Course Title:", academyCourse.title);
console.log("Instructor Name:", academyCourse.instructor.name);
console.log("Week 1 Topic:", academyCourse.topics.week1);
console.log("Week 2 Topic:", academyCourse.topics.week2);
console.log("Week 3 Topic:", academyCourse.topics.week3);