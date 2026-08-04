/*
===============================================================================
                           COURSE DATA HIERARCHY
===============================================================================

                           courses[]
                               │
        ┌──────────────────────┴──────────────────────┐
        │                                             │
     Course A                                     Course B
        │                                             │
        ├── id, title, description                    ...
        ├── component
        ├── theme
        ├── trackedEvents (optional)
        └── modules[]
               │
     ┌─────────┼─────────┬─────────┬─────────┐
     │         │         │         │         │
    Page     Quiz      Video     Forum     Chat ...
     │         │
     │         ├── questions[]
     │         ├── trackedEvents
     │         └── eventContext
     │
     ├── content / src / href
     ├── description
     ├── component
     ├── eventContext
     └── trackedEvents

How to extend:
1. Add a new course object to `courses`.
2. Add any number of modules inside `modules`.
3. Each module should define:
   - unique `id`
   - `type`
   - `component`
   - `eventContext`
   - its own content (text, video, quiz, link, etc.)
4. If the module generates user interactions, define its
   `trackedEvents` so clickstream logs can be recorded consistently.

Helper functions:
- getCourse(courseId)   → returns a course
- getModule(courseId, moduleId) → returns a module from a course

This file acts as the single source of truth for all course content,
navigation, and interaction metadata used throughout the application.
===============================================================================
*/

export const courses = [
  {
    id: "et610",
    title: "ET 610-2024-1 Learning Analytics and Educational Data Mining",
    description:
      "A course on learning analytics and educational data mining, covering pre-assessment, discussion, collaborative writing, and reference material sharing.",
    component: "System", // matches "Course viewed" rows in the log
    theme: { key: "data", icon: "▤" },
    trackedEvents: {
      view: "Course viewed",
    },
    modules: [
      {
        id: "et610-announcements",
        title: "Announcements",
        type: "forum",
        component: "Forum",
        // context string as it appears in the log's "Event context" column
        eventContext: "Forum: Announcements",
        description:
          "Course-wide announcements posted by the instructor.",
        trackedEvents: {
          view: "Course module viewed",
          viewDiscussion: "Discussion viewed",
          post: "Post created",
          subscribe: "Discussion subscription created",
        },
        discussions: [],
      },
      {
        id: "et610-quiz-pretest",
        title: "Pre Test Quiz",
        type: "quiz",
        component: "Quiz",
        eventContext: "Quiz: Pre Test Quiz",
        description: "A pre-assessment quiz taken before the course begins.",
        trackedEvents: {
          view: "Course module viewed",
          start: "Quiz attempt started",
          autoSave: "Quiz attempt auto-saved",
          update: "Quiz attempt updated",
          submit: "Quiz attempt submitted",
          viewAttempt: "Quiz attempt viewed",
          viewSummary: "Quiz attempt summary viewed",
          review: "Quiz attempt reviewed",
        },
        questions: [
          {
            id: "q1",
            prompt: "What is learning analytics primarily concerned with?",
            options: [
              "Collecting and analyzing data about learners to improve learning",
              "Designing course logos",
              "Managing classroom furniture",
              "Scheduling exam halls",
            ],
            answerIndex: 0,
          },
          {
            id: "q2",
            prompt: "Educational data mining focuses on...",
            options: [
              "Extracting patterns from educational data",
              "Mining physical resources for schools",
              "Grading handwriting quality",
              "Building school buildings",
            ],
            answerIndex: 0,
          },
          {
            id: "q3",
            prompt: "A 'clickstream' in an LMS context refers to...",
            options: [
              "The recorded sequence of a learner's interactions with the platform",
              "A stream of water used to cool servers",
              "A live video broadcast of a lecture",
              "A list of course prerequisites",
            ],
            answerIndex: 0,
          },
        ],
      },
      {
        id: "et610-chat-intro",
        title: "Chat about what you want to learn in this course.",
        type: "chat",
        component: "Chat",
        eventContext:
          "Chat: Chat about what you want to learn in this course.",
        description:
          "A live chat room for learners to introduce their goals for the course.",
        trackedEvents: {
          view: "Course module viewed",
          message: "Message sent",
          viewSessions: "Sessions viewed",
        },
      },
      {
        id: "et610-forum-la-questions",
        title: "LA Questions",
        type: "forum",
        component: "Forum",
        eventContext: "Forum: LA Questions",
        description:
          "A discussion forum for questions about learning analytics topics.",
        trackedEvents: {
          view: "Course module viewed",
          viewDiscussion: "Discussion viewed",
          createDiscussion: "Discussion created",
          post: "Post created",
          postContent: "Some content has been posted.",
          subscribe: "Discussion subscription created",
          unsubscribe: "Discussion subscription deleted",
        },
        discussions: [],
      },
      {
        id: "et610-wiki-la-article",
        title: "Write a Wiki Article on Learning Analytics",
        type: "wiki",
        component: "Wiki",
        eventContext: "Wiki: Write a Wiki Article on Learning Analytics",
        description:
          "A collaborative wiki activity where learners write an article on learning analytics.",
        trackedEvents: {
          view: "Course module viewed",
          viewPage: "Wiki page viewed",
          createPage: "Wiki page created",
          updatePage: "Wiki page updated",
          viewComments: "Comments viewed",
          deleteLocks: "Wiki page locks deleted",
        },
      },
      {
        id: "et610-url-drive-link",
        title: "Google Drive Link",
        type: "url",
        component: "URL",
        eventContext: "URL: Google Drive Link",
        description: "A shared link to course reference material on Google Drive.",
        href: "", // fill in with the actual Google Drive URL
        trackedEvents: {
          view: "Course module viewed",
        },
      },
      {
        id: "et610-url-wa-group",
        title: "ET 610 WA group Link",
        type: "url",
        component: "URL",
        eventContext: "URL: ET 610 WA group Link",
        description: "A shared link to the course's WhatsApp group.",
        href: "", // fill in with the actual WhatsApp group URL
        trackedEvents: {
          view: "Course module viewed",
        },
      },
    ],
  },

  {
    id: "cs101",
    title: "CS101 Introduction to Programming",
    description:
      "A hands-on introduction to programming fundamentals: variables, control flow, functions, and how to think like a programmer.",
    component: "System",
    theme: { key: "cs", icon: "</>" },
    modules: [
      {
        id: "cs101-what-is-programming",
        title: "What is Programming?",
        type: "text",
        component: "Page",
        eventContext: "Page: What is Programming?",
        content:
          "Programming is the process of writing instructions that a computer can follow to perform a task. A program is really just a precise recipe: a sequence of steps written in a language the computer understands, executed one after another (with some steps repeated or skipped depending on conditions). Learning to program means learning to break a problem into small, unambiguous steps and to express those steps in a syntax the computer accepts. Every language you'll encounter — Python, JavaScript, C++ — shares this same core idea, even though the syntax differs.",
      },
      {
        id: "cs101-variables-data-types",
        title: "Variables and Data Types",
        type: "text",
        component: "Page",
        eventContext: "Page: Variables and Data Types",
        content:
          "A variable is a named location in memory that stores a value, and a data type describes what kind of value that is — for example an integer (whole number), a float (decimal number), a string (text), or a boolean (true/false). Declaring a variable reserves space for a value and gives it a name you can refer to later. Choosing the right data type matters: adding two numbers behaves very differently from concatenating two pieces of text, even though both might use a '+' symbol.",
      },
      {
        id: "cs101-first-program",
        title: "Writing Your First Program",
        type: "video",
        component: "Video",
        eventContext: "Video: Writing Your First Program",
        src: "https://youtu.be/-TkoO8Z07hI?si=gTJjCvJ808YZcS8h",
        description:
          "A short walkthrough of writing, running, and debugging a first 'Hello, World!' style program.",
      },
      {
        id: "cs101-quiz-basics",
        title: "Programming Basics Quiz",
        type: "quiz",
        component: "Quiz",
        eventContext: "Quiz: Programming Basics Quiz",
        questions: [
          {
            id: "q1",
            prompt: "What is a variable?",
            options: [
              "A named location in memory that stores a value",
              "A type of loop",
              "A syntax error",
              "A file extension",
            ],
            answerIndex: 0,
          },
          {
            id: "q2",
            prompt: "Which of these is typically a boolean value?",
            options: ["true", "3.14", "\"hello\"", "42"],
            answerIndex: 0,
          },
          {
            id: "q3",
            prompt: "What does concatenation mean when applied to strings?",
            options: [
              "Joining two strings end-to-end",
              "Dividing one string by another",
              "Deleting a string from memory",
              "Converting a string to a number",
            ],
            answerIndex: 0,
          },
          {
            id: "q4",
            prompt: "Which data type would best store the value 3.14159?",
            options: ["Float", "Boolean", "String", "Integer"],
            answerIndex: 0,
          },
          {
            id: "q5",
            prompt: "A program is best described as...",
            options: [
              "A sequence of instructions a computer follows",
              "A physical circuit board",
              "A type of database",
              "A web browser",
            ],
            answerIndex: 0,
          },
        ],
      },
      {
        id: "cs101-control-flow",
        title: "Control Flow: Loops and Conditionals",
        type: "text",
        component: "Page",
        eventContext: "Page: Control Flow: Loops and Conditionals",
        content:
          "Control flow determines the order in which a program's statements run. Conditionals (if/else) let a program choose between different paths depending on whether a condition is true or false. Loops (for/while) let a program repeat a block of steps, either a fixed number of times or until a condition changes. Together, conditionals and loops let a handful of lines of code express behavior that would otherwise take thousands of repeated instructions to write out by hand.",
      },
      {
        id: "cs101-quiz-control-flow",
        title: "Control Flow Quiz",
        type: "quiz",
        component: "Quiz",
        eventContext: "Quiz: Control Flow Quiz",
        questions: [
          {
            id: "q1",
            prompt: "What does an 'if' statement do?",
            options: [
              "Runs a block of code only when a condition is true",
              "Repeats a block of code forever",
              "Declares a new variable",
              "Imports a library",
            ],
            answerIndex: 0,
          },
          {
            id: "q2",
            prompt: "A 'for' loop is most useful when you...",
            options: [
              "Know in advance how many times to repeat something",
              "Never want to repeat anything",
              "Want to store a single value",
              "Want to define a function",
            ],
            answerIndex: 0,
          },
          {
            id: "q3",
            prompt: "What is a 'while' loop's defining feature?",
            options: [
              "It repeats as long as a condition remains true",
              "It only ever runs once",
              "It cannot contain conditionals",
              "It always runs exactly 10 times",
            ],
            answerIndex: 0,
          },
          {
            id: "q4",
            prompt: "What term describes the order code statements execute in?",
            options: ["Control flow", "Data type", "Variable scope", "Syntax highlighting"],
            answerIndex: 0,
          },
        ],
      },
    ],
  },

  {
    id: "ma105",
    title: "MA105 Introduction to Calculus",
    description:
      "Foundations of calculus: limits, derivatives, and integrals, with an emphasis on building intuition before formal rules.",
    component: "System",
    theme: { key: "math", icon: "∑" },
    modules: [
      {
        id: "ma105-limits-continuity",
        title: "Limits and Continuity",
        type: "text",
        component: "Page",
        eventContext: "Page: Limits and Continuity",
        content:
          "A limit describes the value a function approaches as its input gets closer and closer to some point, even if the function is never actually evaluated at that exact point. Limits let us make precise sense of ideas like 'instantaneous rate of change' and 'infinitely small steps.' A function is continuous at a point if its limit there equals its actual value at that point — intuitively, if you could draw the function's graph through that point without lifting your pen.",
      },
      {
        id: "ma105-derivatives-basics",
        title: "Derivatives: The Basics",
        type: "text",
        component: "Page",
        eventContext: "Page: Derivatives: The Basics",
        content:
          "The derivative of a function measures how fast its output changes as its input changes — its instantaneous rate of change, or geometrically, the slope of the tangent line at a point. Derivatives are computed as a limit of the average rate of change over a shrinking interval. Once you know a handful of rules (power rule, product rule, chain rule), you can differentiate most functions you'll encounter without going back to that limit definition every time.",
      },
      {
        id: "ma105-visualizing-derivative",
        title: "Visualizing the Derivative",
        type: "video",
        component: "Video",
        eventContext: "Video: Visualizing the Derivative",
        src: "https://youtu.be/CfW845LNObM?si=oYOrHRXmnq9uwUr7",
        description:
          "An animated look at tangent lines and how the derivative emerges as the limit of secant line slopes.",
      },
      {
        id: "ma105-quiz-limits-derivatives",
        title: "Limits and Derivatives Quiz",
        type: "quiz",
        component: "Quiz",
        eventContext: "Quiz: Limits and Derivatives Quiz",
        questions: [
          {
            id: "q1",
            prompt: "A limit describes...",
            options: [
              "The value a function approaches as the input nears a point",
              "The maximum value a function can ever take",
              "The area under a curve",
              "The slope of a horizontal line",
            ],
            answerIndex: 0,
          },
          {
            id: "q2",
            prompt: "Geometrically, a derivative at a point represents...",
            options: [
              "The slope of the tangent line at that point",
              "The total area under the curve",
              "The y-intercept of the function",
              "The distance from the origin",
            ],
            answerIndex: 0,
          },
          {
            id: "q3",
            prompt: "A function is continuous at a point if...",
            options: [
              "Its limit at that point equals its actual value there",
              "It has a derivative everywhere",
              "It is always increasing",
              "It never touches the x-axis",
            ],
            answerIndex: 0,
          },
          {
            id: "q4",
            prompt: "Which rule would you use to differentiate a product of two functions?",
            options: ["The product rule", "The area rule", "The limit rule", "The continuity rule"],
            answerIndex: 0,
          },
          {
            id: "q5",
            prompt: "The derivative is formally defined as the limit of...",
            options: [
              "The average rate of change over a shrinking interval",
              "The sum of all function values",
              "The largest value of the function",
              "The distance between two curves",
            ],
            answerIndex: 0,
          },
        ],
      },
      {
        id: "ma105-integrals-ftc",
        title: "Integrals and the Fundamental Theorem of Calculus",
        type: "text",
        component: "Page",
        eventContext: "Page: Integrals and the Fundamental Theorem of Calculus",
        content:
          "An integral accumulates quantities — most intuitively, it computes the area under a curve. The Fundamental Theorem of Calculus links integration and differentiation, showing that they are inverse operations: integrating a function's derivative recovers the function (up to a constant), and differentiating an accumulated integral recovers the original function. This theorem is why calculus courses spend so much time on both derivatives and integrals together rather than treating them as unrelated topics.",
      },
      {
        id: "ma105-quiz-integration",
        title: "Integration Quiz",
        type: "quiz",
        component: "Quiz",
        eventContext: "Quiz: Integration Quiz",
        questions: [
          {
            id: "q1",
            prompt: "An integral most intuitively computes...",
            options: ["The area under a curve", "The slope of a line", "A single point's value", "A limit at infinity"],
            answerIndex: 0,
          },
          {
            id: "q2",
            prompt: "The Fundamental Theorem of Calculus connects...",
            options: [
              "Differentiation and integration",
              "Addition and subtraction",
              "Limits and continuity only",
              "Vectors and matrices",
            ],
            answerIndex: 0,
          },
          {
            id: "q3",
            prompt: "Integrating the derivative of a function recovers...",
            options: [
              "The original function, up to a constant",
              "Zero, always",
              "The function's maximum value",
              "A completely unrelated function",
            ],
            answerIndex: 0,
          },
          {
            id: "q4",
            prompt: "A definite integral differs from an indefinite integral in that it...",
            options: [
              "Has specific bounds and evaluates to a number",
              "Has no bounds and evaluates to a function",
              "Cannot be computed",
              "Only applies to straight lines",
            ],
            answerIndex: 0,
          },
        ],
      },
    ],
  },

  {
    id: "ma110",
    title: "MA110 Introduction to Linear Algebra",
    description:
      "Vectors, matrices, and the operations that connect them — the mathematical backbone of graphics, machine learning, and engineering.",
    component: "System",
    theme: { key: "math", icon: "⋮⋮" },
    modules: [
      {
        id: "ma110-vectors-spaces",
        title: "Vectors and Vector Spaces",
        type: "text",
        component: "Page",
        eventContext: "Page: Vectors and Vector Spaces",
        content:
          "A vector is an ordered list of numbers that can represent a point, a direction, or a magnitude, depending on context. Vectors can be added together and scaled by numbers (scalars), and a vector space is any collection of objects that supports these two operations while obeying a small set of consistent rules. Thinking geometrically — vectors as arrows in space — helps build intuition before the algebra becomes abstract.",
      },
      {
        id: "ma110-matrices-operations",
        title: "Matrices and Matrix Operations",
        type: "text",
        component: "Page",
        eventContext: "Page: Matrices and Matrix Operations",
        content:
          "A matrix is a rectangular grid of numbers that can represent a system of equations, a transformation of space, or a table of data. Matrices can be added, scaled, and multiplied together, though matrix multiplication is not commutative — the order you multiply in matters. Multiplying a vector by a matrix transforms that vector, which is the idea behind rotations, scaling, and projections in computer graphics.",
      },
      {
        id: "ma110-matrix-multiplication-video",
        title: "Matrix Multiplication Explained",
        type: "video",
        component: "Video",
        eventContext: "Video: Matrix Multiplication Explained",
        src: "/videos/ma110-matrix-multiplication.mp4",
        description: "A step-by-step visual breakdown of how matrix multiplication combines rows and columns.",
      },
      {
        id: "ma110-quiz-vectors-matrices",
        title: "Vectors and Matrices Quiz",
        type: "quiz",
        component: "Quiz",
        eventContext: "Quiz: Vectors and Matrices Quiz",
        questions: [
          {
            id: "q1",
            prompt: "A vector can represent...",
            options: ["A point, direction, or magnitude", "Only a single number", "A type of loop", "A file format"],
            answerIndex: 0,
          },
          {
            id: "q2",
            prompt: "Is matrix multiplication commutative in general?",
            options: ["No, order matters", "Yes, always", "Only for square matrices", "Only for vectors"],
            answerIndex: 0,
          },
          {
            id: "q3",
            prompt: "Multiplying a vector by a matrix can be used to...",
            options: ["Transform the vector, e.g. rotate or scale it", "Delete the vector", "Convert it to a string", "Make it a scalar"],
            answerIndex: 0,
          },
          {
            id: "q4",
            prompt: "A vector space must support which two operations?",
            options: ["Addition and scalar multiplication", "Division and subtraction only", "Sorting and searching", "Printing and logging"],
            answerIndex: 0,
          },
          {
            id: "q5",
            prompt: "A matrix is best described as...",
            options: ["A rectangular grid of numbers", "A single row of text", "A type of derivative", "A geometric point"],
            answerIndex: 0,
          },
        ],
      },
      {
        id: "ma110-eigenvalues-eigenvectors",
        title: "Eigenvalues and Eigenvectors",
        type: "text",
        component: "Page",
        eventContext: "Page: Eigenvalues and Eigenvectors",
        content:
          "For a given matrix, an eigenvector is a special vector that only gets scaled — not redirected — when the matrix transforms it, and the eigenvalue is the factor by which it's scaled. Eigenvalues and eigenvectors reveal the 'natural directions' of a transformation and show up everywhere from stability analysis in engineering to ranking algorithms and dimensionality reduction in data science.",
      },
      {
        id: "ma110-quiz-eigenvalues",
        title: "Eigenvalues Quiz",
        type: "quiz",
        component: "Quiz",
        eventContext: "Quiz: Eigenvalues Quiz",
        questions: [
          {
            id: "q1",
            prompt: "An eigenvector of a matrix is a vector that...",
            options: [
              "Only gets scaled, not redirected, by the matrix",
              "Always becomes the zero vector",
              "Cannot be multiplied by the matrix",
              "Is always a unit vector",
            ],
            answerIndex: 0,
          },
          {
            id: "q2",
            prompt: "The eigenvalue is...",
            options: [
              "The factor by which the eigenvector is scaled",
              "The number of rows in the matrix",
              "The sum of all matrix entries",
              "Always equal to zero",
            ],
            answerIndex: 0,
          },
          {
            id: "q3",
            prompt: "Eigenvalues and eigenvectors are commonly used in...",
            options: [
              "Dimensionality reduction and stability analysis",
              "Sorting text alphabetically",
              "Formatting dates",
              "Compressing images only",
            ],
            answerIndex: 0,
          },
          {
            id: "q4",
            prompt: "What do eigenvectors reveal about a transformation?",
            options: [
              "Its 'natural directions' that remain unchanged in orientation",
              "Its color scheme",
              "Its file size",
              "Its author",
            ],
            answerIndex: 0,
          },
        ],
      },
    ],
  },

  {
    id: "ph110",
    title: "PH110 Introduction to Physics",
    description:
      "Mechanics from the ground up: motion, forces, and energy, grounded in everyday examples and problem solving.",
    component: "System",
    theme: { key: "physics", icon: "⚛" },
    modules: [
      {
        id: "ph110-kinematics",
        title: "Kinematics: Describing Motion",
        type: "text",
        component: "Page",
        eventContext: "Page: Kinematics: Describing Motion",
        content:
          "Kinematics describes how objects move — using quantities like position, velocity, and acceleration — without worrying about what causes that motion. Velocity is the rate of change of position, and acceleration is the rate of change of velocity. A handful of kinematic equations let you relate these quantities for motion with constant acceleration, such as an object falling under gravity.",
      },
      {
        id: "ph110-newtons-laws",
        title: "Newton's Laws of Motion",
        type: "text",
        component: "Page",
        eventContext: "Page: Newton's Laws of Motion",
        content:
          "Newton's three laws explain why objects move the way they do. The first law says an object stays at rest or in uniform motion unless acted on by a net force. The second law quantifies this: force equals mass times acceleration. The third law says every force has an equal and opposite reaction force. Together, these laws form the foundation of classical mechanics and let you predict motion from the forces acting on a system.",
      },
      {
        id: "ph110-free-body-diagrams",
        title: "Free Body Diagrams",
        type: "video",
        component: "Video",
        eventContext: "Video: Free Body Diagrams",
        src: "/videos/ph110-free-body-diagrams.mp4",
        description: "A walkthrough of drawing and interpreting free body diagrams to analyze forces on an object.",
      },
      {
        id: "ph110-quiz-mechanics",
        title: "Mechanics Quiz",
        type: "quiz",
        component: "Quiz",
        eventContext: "Quiz: Mechanics Quiz",
        questions: [
          {
            id: "q1",
            prompt: "Velocity is the rate of change of...",
            options: ["Position", "Force", "Mass", "Energy"],
            answerIndex: 0,
          },
          {
            id: "q2",
            prompt: "Newton's second law states that...",
            options: ["Force equals mass times acceleration", "Energy is always conserved", "Objects always move in circles", "Mass equals force divided by time"],
            answerIndex: 0,
          },
          {
            id: "q3",
            prompt: "Newton's first law is also known as the law of...",
            options: ["Inertia", "Gravity", "Conservation of energy", "Relativity"],
            answerIndex: 0,
          },
          {
            id: "q4",
            prompt: "Newton's third law says that every force has...",
            options: ["An equal and opposite reaction force", "No effect on other objects", "Twice the mass", "A fixed direction only"],
            answerIndex: 0,
          },
          {
            id: "q5",
            prompt: "Acceleration is the rate of change of...",
            options: ["Velocity", "Position", "Force", "Mass"],
            answerIndex: 0,
          },
        ],
      },
      {
        id: "ph110-energy-work",
        title: "Energy and Work",
        type: "text",
        component: "Page",
        eventContext: "Page: Energy and Work",
        content:
          "Work is done on an object when a force causes it to move through a distance, and it transfers energy to or from that object. Kinetic energy depends on an object's mass and speed, while potential energy depends on its position within a force field, like gravity. The work-energy theorem ties these together: the net work done on an object equals its change in kinetic energy, giving physicists a powerful shortcut for solving motion problems without tracking forces at every instant.",
      },
      {
        id: "ph110-quiz-energy",
        title: "Energy Quiz",
        type: "quiz",
        component: "Quiz",
        eventContext: "Quiz: Energy Quiz",
        questions: [
          {
            id: "q1",
            prompt: "Work is done on an object when...",
            options: [
              "A force causes it to move through a distance",
              "It stays perfectly still",
              "Its mass changes",
              "It changes color",
            ],
            answerIndex: 0,
          },
          {
            id: "q2",
            prompt: "Kinetic energy depends on an object's...",
            options: ["Mass and speed", "Color and shape", "Temperature only", "Age"],
            answerIndex: 0,
          },
          {
            id: "q3",
            prompt: "Potential energy due to gravity depends on...",
            options: ["An object's position/height in the field", "Its speed only", "Its electric charge", "Its temperature"],
            answerIndex: 0,
          },
          {
            id: "q4",
            prompt: "The work-energy theorem relates net work to...",
            options: ["Change in kinetic energy", "Change in mass", "Change in color", "Change in charge"],
            answerIndex: 0,
          },
        ],
      },
    ],
  },

  {
    id: "ch101",
    title: "CH101 Introduction to Chemistry",
    description:
      "The building blocks of matter: atoms, the periodic table, and how atoms combine to form the substances around us.",
    component: "System",
    theme: { key: "chem", icon: "⚗" },
    modules: [
      {
        id: "ch101-atoms-periodic-table",
        title: "Atoms and the Periodic Table",
        type: "text",
        component: "Page",
        eventContext: "Page: Atoms and the Periodic Table",
        content:
          "An atom is the smallest unit of an element that retains that element's chemical properties, made up of protons, neutrons, and electrons. The periodic table organizes all known elements by increasing atomic number and groups them by shared chemical behavior, so elements in the same column tend to react in similar ways. Reading the periodic table well lets you predict a lot about an element before ever running an experiment.",
      },
      {
        id: "ch101-chemical-bonding",
        title: "Chemical Bonding",
        type: "text",
        component: "Page",
        eventContext: "Page: Chemical Bonding",
        content:
          "Atoms bond together to become more stable, typically by sharing, gaining, or losing electrons. Covalent bonds form when atoms share electrons, while ionic bonds form when electrons transfer from one atom to another, creating oppositely charged ions that attract each other. The type of bond that forms shapes a compound's properties — melting point, conductivity, and solubility all trace back to how its atoms are bonded.",
      },
      {
        id: "ch101-balancing-equations-video",
        title: "Balancing Chemical Equations",
        type: "video",
        component: "Video",
        eventContext: "Video: Balancing Chemical Equations",
        src: "/videos/ch101-balancing-equations.mp4",
        description: "A guided example of balancing a chemical equation so atoms are conserved on both sides.",
      },
      {
        id: "ch101-quiz-atoms-bonding",
        title: "Atoms and Bonding Quiz",
        type: "quiz",
        component: "Quiz",
        eventContext: "Quiz: Atoms and Bonding Quiz",
        questions: [
          {
            id: "q1",
            prompt: "An atom is made up of...",
            options: ["Protons, neutrons, and electrons", "Only protons", "Only molecules", "Cells"],
            answerIndex: 0,
          },
          {
            id: "q2",
            prompt: "The periodic table organizes elements by...",
            options: ["Increasing atomic number and shared chemical behavior", "Alphabetical order only", "Color", "Discovery date only"],
            answerIndex: 0,
          },
          {
            id: "q3",
            prompt: "A covalent bond forms when atoms...",
            options: ["Share electrons", "Swap protons", "Repel each other permanently", "Merge nuclei"],
            answerIndex: 0,
          },
          {
            id: "q4",
            prompt: "An ionic bond forms when...",
            options: [
              "Electrons transfer from one atom to another, creating attracting ions",
              "Two atoms of the same element touch",
              "A molecule loses all its mass",
              "Two neutrons combine",
            ],
            answerIndex: 0,
          },
          {
            id: "q5",
            prompt: "Balancing a chemical equation ensures that...",
            options: [
              "The number of atoms of each element is equal on both sides",
              "The equation looks symmetrical",
              "Only reactants are shown",
              "The reaction speeds up",
            ],
            answerIndex: 0,
          },
        ],
      },
    ],
  },

  {
    id: "en101",
    title: "EN101 Academic Writing and Composition",
    description:
      "Core skills for clear academic writing: structuring arguments, building strong thesis statements, and revising with purpose.",
    component: "System",
    theme: { key: "humanities", icon: "✎" },
    modules: [
      {
        id: "en101-writing-process",
        title: "The Writing Process",
        type: "text",
        component: "Page",
        eventContext: "Page: The Writing Process",
        content:
          "Good writing rarely happens in one pass. The writing process typically moves through prewriting (brainstorming and outlining), drafting (getting ideas onto the page without over-editing), revising (reworking structure and argument), and editing (polishing grammar and word choice). Treating these as separate stages — rather than trying to write a perfect sentence the first time — makes writing faster and less stressful.",
      },
      {
        id: "en101-thesis-argumentation",
        title: "Thesis Statements and Argumentation",
        type: "text",
        component: "Page",
        eventContext: "Page: Thesis Statements and Argumentation",
        content:
          "A thesis statement is a single, specific sentence that states the main claim your writing will support. A strong thesis is arguable — someone could reasonably disagree with it — rather than a plain statement of fact. Good argumentation then backs that claim with evidence and reasoning, anticipates counterarguments, and explains why the evidence actually supports the conclusion rather than simply listing it.",
      },
      {
        id: "en101-structuring-essay-video",
        title: "Structuring an Essay",
        type: "video",
        component: "Video",
        eventContext: "Video: Structuring an Essay",
        src: "https://youtu.be/liyFKUFCQno?si=GpZTnEmqo0jS9FrO",
        description: "A walkthrough of organizing an essay into an introduction, body paragraphs, and conclusion that build a clear argument.",
      },
      {
        id: "en101-quiz-writing-fundamentals",
        title: "Writing Fundamentals Quiz",
        type: "quiz",
        component: "Quiz",
        eventContext: "Quiz: Writing Fundamentals Quiz",
        questions: [
          {
            id: "q1",
            prompt: "Which stage of the writing process focuses on brainstorming and outlining?",
            options: ["Prewriting", "Editing", "Publishing", "Proofreading"],
            answerIndex: 0,
          },
          {
            id: "q2",
            prompt: "A strong thesis statement should be...",
            options: ["Specific and arguable", "As vague as possible", "A simple fact no one disagrees with", "Longer than a full paragraph"],
            answerIndex: 0,
          },
          {
            id: "q3",
            prompt: "Anticipating counterarguments in an essay helps to...",
            options: [
              "Strengthen the argument by addressing objections",
              "Confuse the reader intentionally",
              "Avoid having a thesis at all",
              "Make the essay shorter",
            ],
            answerIndex: 0,
          },
          {
            id: "q4",
            prompt: "What is the purpose of the revising stage?",
            options: [
              "Reworking structure and argument, not just fixing typos",
              "Only checking spelling",
              "Choosing a font",
              "Submitting the final draft",
            ],
            answerIndex: 0,
          },
        ],
      },
    ],
  },
    {
    id: "bb101",
    title: "BB101 Introduction to Biology",
    description:
      "A first look at life science: the cell as the basic unit of life, how genetic information is stored and passed on, and the big ideas that tie biology together.",
    component: "System",
    theme: { key: "bio", icon: "🧬" },
    modules: [
      {
        id: "bb101-cell-basics",
        title: "The Cell: Life's Basic Unit",
        type: "text",
        component: "Page",
        eventContext: "Page: The Cell: Life's Basic Unit",
        content:
          "Every living thing is made of one or more cells, and the cell is the smallest unit that can carry out all the processes of life on its own — taking in energy, growing, responding to its environment, and reproducing. Cells come in two broad types: prokaryotic cells (like bacteria), which lack a nucleus, and eukaryotic cells (like those in plants, animals, and fungi), which organize their DNA inside a membrane-bound nucleus and contain other specialized compartments called organelles.",
      },
      {
        id: "bb101-cell-organelles",
        title: "Organelles and Their Jobs",
        type: "text",
        component: "Page",
        eventContext: "Page: Organelles and Their Jobs",
        content:
          "Inside a eukaryotic cell, organelles divide up the work the way departments divide up a company. Mitochondria convert nutrients into usable energy. The nucleus stores and protects DNA. Ribosomes build proteins from genetic instructions. The endoplasmic reticulum and Golgi apparatus process and ship those proteins where they need to go. Understanding what each organelle does makes it much easier to reason about how a cell survives, grows, and responds to change.",
      },
      {
        id: "bb101-dna-genetics-video",
        title: "DNA and Genetics Explained",
        type: "video",
        component: "Video",
        eventContext: "Video: DNA and Genetics Explained",
        src: "/videos/bb101-dna-genetics.mp4",
        description:
          "A visual introduction to how DNA encodes genetic information and how that information is passed from parent to offspring.",
      },
      {
        id: "bb101-quiz-cells-genetics",
        title: "Cells and Genetics Quiz",
        type: "quiz",
        component: "Quiz",
        eventContext: "Quiz: Cells and Genetics Quiz",
        questions: [
          {
            id: "q1",
            prompt: "What is the basic unit of life?",
            options: ["The cell", "The organ", "The atom", "The tissue"],
            answerIndex: 0,
          },
          {
            id: "q2",
            prompt: "What distinguishes a eukaryotic cell from a prokaryotic cell?",
            options: [
              "A eukaryotic cell has a membrane-bound nucleus",
              "A eukaryotic cell has no DNA",
              "A prokaryotic cell is always larger",
              "Only eukaryotic cells can reproduce",
            ],
            answerIndex: 0,
          },
          {
            id: "q3",
            prompt: "Which organelle is responsible for converting nutrients into usable energy?",
            options: ["Mitochondria", "Nucleus", "Ribosome", "Golgi apparatus"],
            answerIndex: 0,
          },
          {
            id: "q4",
            prompt: "Where is a cell's genetic information stored in a eukaryotic cell?",
            options: ["The nucleus", "The cell wall", "The cytoplasm only", "The ribosome"],
            answerIndex: 0,
          },
          {
            id: "q5",
            prompt: "Genetic information is passed from parent to offspring primarily through...",
            options: ["DNA", "Mitochondria alone", "The cell membrane", "Enzymes"],
            answerIndex: 0,
          },
        ],
      },
      {
        id: "bb101-evolution-natural-selection",
        title: "Evolution and Natural Selection",
        type: "text",
        component: "Page",
        eventContext: "Page: Evolution and Natural Selection",
        content:
          "Evolution is the change in inherited characteristics of a population over generations. Natural selection, one of its key mechanisms, works because individuals with traits better suited to their environment tend to survive and reproduce more successfully, passing those traits on more often. Over many generations, this shifts a population's characteristics toward whatever helps it survive and reproduce in its particular environment — it doesn't aim toward any 'goal,' it simply favors what works.",
      },
      {
        id: "bb101-quiz-evolution",
        title: "Evolution Quiz",
        type: "quiz",
        component: "Quiz",
        eventContext: "Quiz: Evolution Quiz",
        questions: [
          {
            id: "q1",
            prompt: "Evolution refers to...",
            options: [
              "Change in inherited characteristics of a population over generations",
              "A single organism changing during its own lifetime",
              "The formation of new cells",
              "The process of digestion",
            ],
            answerIndex: 0,
          },
          {
            id: "q2",
            prompt: "Natural selection favors individuals whose traits...",
            options: [
              "Help them survive and reproduce in their environment",
              "Make them the largest in the population",
              "Are the rarest in the population",
              "Match a predetermined goal",
            ],
            answerIndex: 0,
          },
          {
            id: "q3",
            prompt: "Which best describes how evolution acts on a population over time?",
            options: [
              "It shifts traits toward what helps survival and reproduction, without a fixed goal",
              "It always makes organisms bigger",
              "It happens within a single generation only",
              "It only affects behavior, never physical traits",
            ],
            answerIndex: 0,
          },
          {
            id: "q4",
            prompt: "For natural selection to act, a trait generally needs to be...",
            options: ["Heritable, passed from parent to offspring", "Visible to the naked eye", "Learned during life", "Identical in every individual"],
            answerIndex: 0,
          },
        ],
      },
    ],
  },
];

export function getCourse(courseId) {
  return courses.find((c) => c.id === courseId);
}

export function getModule(courseId, moduleId) {
  const course = getCourse(courseId);
  return course?.modules.find((m) => m.id === moduleId);
}