import { assignments } from "./assignments.js";

import {
    getHighPriorityAssignment,
    getAssignmentsByCourse,
    getCompletedPercentage,
    searchAssignments
} from "./assignmentUtils.js";

// console.log("Pending assignments:");
// console.log(getPendingAssignments(assignments));

// console.log("Assignment titles:");
// console.log(getAssignmentTitles(assignments));

// console.log("Assignment with ID 2:");
// console.log(getAssignmentById(assignments, 2));

// console.log("Assignment statistics:");
// console.log(getStatistics(assignments));

console.log("High priority assignments:");
console.log(getHighPriorityAssignment(assignments));

console.log("Assignments by coursename:");
console.log(getAssignmentsByCourse(assignments, "Web Programming"));

console.log("Completed assignments:");
console.log(getCompletedPercentage(assignments));

console.log("Search assignments:");
console.log(searchAssignments(assignments, "database"));