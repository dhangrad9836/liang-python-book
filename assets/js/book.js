/* The book outline. Used for navigation, the home table of contents and progress. */
window.BOOK = {
  title: "Python, Step by Step",
  subtitle: "An Introduction to Programming",
  chapters: [
    {
      id: "ch01",
      no: 1,
      file: "ch01-introduction.html",
      title: "Introduction to Computers, Programs, and Python",
      blurb: "How a computer runs a program, what Python is, and how to write, run and debug your first program.",
      topics: ["Hardware", "Interpreters", "Hello world", "Syntax errors"],
      minutes: 35
    },
    {
      id: "ch02",
      no: 2,
      file: "ch02-elementary-programming.html",
      title: "Elementary Programming",
      blurb: "Variables, assignment, input and output, arithmetic operators, and two case studies that compute real results.",
      topics: ["Variables", "input()", "Operators", "Case study"],
      minutes: 55
    },
    {
      id: "ch03",
      no: 3,
      file: "ch03-selections.html",
      title: "Selections",
      blurb: "Make decisions with if, elif and logical operators, then trace a program that finds leap years.",
      topics: ["Booleans", "if / elif", "Logic", "Tracing"],
      minutes: 55
    },
    {
      id: "ch04",
      no: 4,
      file: "ch04-mathematical-functions.html",
      title: "Mathematical Functions, Strings, and Objects",
      blurb: "Use the math module, work with strings and their methods, treat values as objects, and format output neatly.",
      topics: ["math", "Strings", "Methods", "f-strings"],
      minutes: 50
    },
    {
      id: "ch05",
      no: 5,
      file: "ch05-loops.html",
      title: "Loops",
      blurb: "Repeat work with while and for, nest loops, stop them with break, and simulate pi with random numbers.",
      topics: ["while", "for", "range()", "Simulation"],
      minutes: 60
    },
    {
      id: "ch06",
      no: 6,
      file: "ch06-functions.html",
      title: "Functions",
      blurb: "Break a program into small parts with functions, then use stepwise refinement to build a calendar printer.",
      topics: ["def", "Parameters", "Scope", "Refinement"],
      minutes: 60
    },
    {
      id: "ch07",
      no: 7,
      file: "ch07-lists.html",
      title: "Lists",
      blurb: "Store many values in one name, walk through lists, sort them, and build a letter-frequency counter.",
      topics: ["Indexing", "Slicing", "Sorting", "Frequency"],
      minutes: 60
    },
    {
      id: "ch08",
      no: 8,
      file: "ch08-multidimensional-lists.html",
      title: "Multidimensional Lists",
      blurb: "Work with tables of values: create two-dimensional lists, walk rows and columns, and grade a class test.",
      topics: ["2D lists", "Nested loops", "Rows", "Tables"],
      minutes: 55
    },
    {
      id: "ch09",
      no: 9,
      file: "ch09-objects-and-classes.html",
      title: "Objects and Classes",
      blurb: "Build your own types with classes, objects, attributes, methods and constructors.",
      topics: ["class", "Objects", "__init__", "Methods"],
      minutes: 55
    },
    {
      id: "ch10",
      no: 10,
      file: "ch10-tkinter-basics.html",
      title: "Basic GUI Programming Using Tkinter",
      blurb: "Make a window with Tkinter: labels, buttons, entries, events, and the pack and grid layouts.",
      topics: ["Tkinter", "Widgets", "Events", "Layout"],
      minutes: 55
    },
    {
      id: "ch11",
      no: 11,
      file: "ch11-tkinter-advanced.html",
      title: "Advanced GUI Programming Using Tkinter",
      blurb: "Draw on a canvas, animate shapes, add menus and dialogs, and organise a larger window.",
      topics: ["Canvas", "Animation", "Menus", "Dialogs"],
      minutes: 55
    },
    {
      id: "ch12",
      no: 12,
      file: "ch12-inheritance.html",
      title: "Inheritance and Polymorphism",
      blurb: "Reuse a class through inheritance, override methods, and let one call work for many types.",
      topics: ["Inheritance", "super()", "Overriding", "Polymorphism"],
      minutes: 50
    },
    {
      id: "ch13",
      no: 13,
      file: "ch13-files-exceptions.html",
      title: "Files and Exception Handling",
      blurb: "Read and write text files safely, then handle errors with try, except and finally.",
      topics: ["Files", "with", "try / except", "Raising"],
      minutes: 55
    },
    {
      id: "ch14",
      no: 14,
      file: "ch14-tuples-sets-dictionaries.html",
      title: "Tuples, Sets, and Dictionaries",
      blurb: "Store fixed records in tuples, unique values in sets, and key-value pairs in dictionaries.",
      topics: ["Tuples", "Sets", "Dictionaries", "Counting"],
      minutes: 55
    },
    {
      id: "ch15",
      no: 15,
      file: "ch15-recursion.html",
      title: "Recursion",
      blurb: "Solve a problem by solving a smaller copy of it: factorials, Fibonacci, Hanoi and recursive search.",
      topics: ["Base case", "Recursion", "Hanoi", "Trace"],
      minutes: 55
    },
    {
      id: "ch16",
      no: 16,
      file: "ch16-efficient-algorithms.html",
      title: "Developing Efficient Algorithms",
      blurb: "Measure algorithms and compare growth rates. See why a better method beats faster hardware.",
      topics: ["Big O", "Timing", "Growth", "Sieve"],
      minutes: 55
    },
    {
      id: "ch17",
      no: 17,
      file: "ch17-sorting.html",
      title: "Sorting",
      blurb: "Sort with bubble, insertion, selection, merge and quick sort, and compare what each one costs.",
      topics: ["Bubble", "Merge", "Quick", "Cost"],
      minutes: 55
    },
    {
      id: "ch18",
      no: 18,
      file: "ch18-linked-lists-stacks-queues.html",
      title: "Linked Lists, Stacks, Queues, and Priority Queues",
      blurb: "Build a linked list, then use stacks, queues and heaps for the jobs they do best.",
      topics: ["Nodes", "Stack", "Queue", "Heap"],
      minutes: 60
    },
    {
      id: "ch19",
      no: 19,
      file: "ch19-binary-search-trees.html",
      title: "Binary Search Trees",
      blurb: "Store keys in a binary search tree, then visit them in order, in preorder and in postorder.",
      topics: ["BST", "Insert", "Traversal", "Height"],
      minutes: 55
    },
    {
      id: "ch20",
      no: 20,
      file: "ch20-avl-trees.html",
      title: "AVL Trees",
      blurb: "Keep a search tree balanced with rotations, so its height stays close to the logarithm of its size.",
      topics: ["Balance", "Rotations", "AVL", "Height"],
      minutes: 60
    },
    {
      id: "ch21",
      no: 21,
      file: "ch21-hashing.html",
      title: "Hashing",
      blurb: "Map keys to positions with a hash function, then resolve collisions with chaining.",
      topics: ["Hash", "Buckets", "Chaining", "Load factor"],
      minutes: 55
    },
    {
      id: "ch22",
      no: 22,
      file: "ch22-graphs.html",
      title: "Graphs and Applications",
      blurb: "Model connections with graphs, then search them with breadth-first and depth-first search.",
      topics: ["Graphs", "BFS", "DFS", "Components"],
      minutes: 60
    },
    {
      id: "ch23",
      no: 23,
      file: "ch23-weighted-graphs.html",
      title: "Weighted Graphs and Applications",
      blurb: "Add weights to edges, find shortest paths with Dijkstra, and build a minimum spanning tree.",
      topics: ["Weights", "Dijkstra", "Prim", "Paths"],
      minutes: 60
    }
  ]
};
