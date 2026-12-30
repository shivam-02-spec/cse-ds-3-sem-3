const express = require('express');
const { graphqlHTTP } = require('express-graphql');
const { buildSchema } = require('graphql');

let students = [
  { id: '1', name: 'Shreyansh Maddheshiya', branch: 'CSE (Data Science)', semester: 3, cgpa: 8.5 },
  { id: '2', name: 'Aarav Sharma', branch: 'CSE', semester: 3, cgpa: 8.2 },
  { id: '3', name: 'Riya Verma', branch: 'IT', semester: 3, cgpa: 9.1 },
];
let nextId = 4;

const schema = buildSchema(`
  type Student {
    id: ID!
    name: String!
    branch: String!
    semester: Int!
    cgpa: Float
  }

  type Query {
    hello: String!
    students: [Student!]!
    student(id: ID!): Student
    studentsByBranch(branch: String!): [Student!]!
  }

  type Mutation {
    addStudent(name: String!, branch: String!, semester: Int!, cgpa: Float): Student!
    updateStudent(id: ID!, name: String, branch: String, semester: Int, cgpa: Float): Student
    deleteStudent(id: ID!): Boolean!
  }
`);

const root = {
  hello: () => 'Hello from GraphQL!',
  students: () => students,
  student: ({ id }) => students.find((student) => student.id === id) || null,
  studentsByBranch: ({ branch }) =>
    students.filter((student) => student.branch.toLowerCase() === branch.toLowerCase()),
  addStudent: ({ name, branch, semester, cgpa }) => {
    const student = { id: String(nextId++), name, branch, semester, cgpa };
    students.push(student);
    return student;
  },
  updateStudent: ({ id, ...changes }) => {
    const student = students.find((item) => item.id === id);
    if (!student) return null;

    Object.keys(changes).forEach((key) => {
      if (changes[key] !== undefined) student[key] = changes[key];
    });

    return student;
  },
  deleteStudent: ({ id }) => {
    const countBefore = students.length;
    students = students.filter((student) => student.id !== id);
    return students.length < countBefore;
  },
};

const app = express();

app.use(
  '/graphql',
  graphqlHTTP({
    schema,
    rootValue: root,
    graphiql: true,
  }),
);

const port = 4000;
app.listen(port, () => {
  console.log(`GraphQL API running at http://localhost:${port}/graphql`);
});
