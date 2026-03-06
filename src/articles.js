export const articles = [
  {
    id: 1,
    title: "An Introduction to Abstract Data Types in JavaScript",
    date: " Oct 09 2019",
    content:
      "An Abstract Data Type (ADT), as the name suggests, is an abstract understanding of a data structure. An ADT is defined through its behavior and characteristics, particularly in terms of what data can be stored into it, the operations that can be performed on this data, and the behavior of these operations. For example, stacks and queues can be internally implemented using linked-lists made up of nodes or arrays. However, the primary function of a stack is to be a last in, first out (LIFO) data structure and the primary function of a queue is to be a first in, first out (FIFO) data structure. The behavior, from the point of the user, remains intact, regardless of the internal implementation either using linked-lists or arrays. If the user was interacting with a stack, the user will simply worry about pushing data onto the stack or popping data off the stack. The user won't need to have the knowledge of how that stack is working internally.",
    source:
      "https://www.codecademy.com/article/introduction-to-adts-in-javascript",
  },
  {
    id: 2,
    title: "Arrays",
    date: "Aug 9 2010",
    content:
      "Arrays — lists of numbers, strings, booleans, or any other data type.\n Array access — each item in the array can be accessed by its numeric index.\n JavaScript arrays are zero-indexed. This means that the first item in an array is at position 0.",
    source: "https://www.codecademy.com/article/Arrays",
  },
  {
    id: 3,
    title: "Creating a React App",
    date: " Oct 19 2016",
    content:
      "React is a powerful JavaScript library developed by Meta (formerly Facebook) for building dynamic user interfaces. Its component-based architecture and efficient rendering have fueled widespread adoption among developers, ranking it as the second most loved web framework in the 2024 StackOverflow developer survey. This article will walk you through setting up your first React app and assumes you are familiar with text editors and command line navigation.",
    source: "https://www.codecademy.com/article/how-to-create-a-react-app",
  },
];
