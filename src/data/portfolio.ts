export interface Work {
  /** Address of the detail page: /work/<slug> */
  slug: string;
  name: string;
  /** One sentence: what it is. */
  text: string;
  /** Why it was made. */
  problem: string;
  /** How it was built, and why that way. */
  solution: string;
  /** What Fauzan did on it. The first item is also shown on the home page. */
  did: string[];
  role: string;
  stack: string[];
  /** Files in public/images/projects; the first is the cover. */
  images: string[];
  portrait?: boolean;
  links: [label: string, url: string][];
}

export const work: Work[] = [
  {
    slug: "super-sport",
    name: "Super Sport",
    text: "A badminton court booking website, from finding a venue to paying for it.",
    problem: "As part of a Project-Based Learning program, my team had to build a badminton court booking app, from the first plan to something people could use.",
    solution: "The interface is built with HTML and Tailwind CSS to keep it light. The logic is separated from the interface using the Model-View-Presenter pattern, so one part can change without breaking the other.",
    did: [
      "Led the team with Scrum: planned sprints, assigned tasks, and kept us on schedule.",
      "Designed every flow and screen in Figma, from sketches to prototype.",
      "Built the responsive interface with Tailwind CSS.",
    ],
    role: "Project manager, UI/UX designer, and frontend developer",
    stack: ["HTML", "Tailwind CSS", "Figma"],
    images: ["sport-3.png", "sport-1.png", "sport-2.png"],
    links: [
      ["Visit the website", "https://super-sport-app-badminton.vercel.app/index.html"],
      ["View the code", "https://github.com/fznhakiim/Project-2-Super-Sport-Responsive.git"],
    ],
  },
  {
    slug: "delisa",
    name: "DELISA",
    text: "An early screening system for pre-eclampsia, made with the Depok City Health Office.",
    problem: "The Depok City Health Office needed a web-based system to detect the risk of pre-eclampsia in pregnant women earlier.",
    solution: "The backend runs on Laravel, which comes with solid login and access control for each health worker role, and its REST API is easy to connect to other systems.",
    did: [
      "Gathered requirements directly with the Product Owner and health office representatives.",
      "Wrote the full documentation: SRS, SDD, project plan, user manual, and test plan.",
      "Kept every diagram and document consistent through each revision.",
      "Ran user acceptance testing (UAT) with future users.",
    ],
    role: "Project manager and technical writer",
    stack: ["Laravel", "REST API"],
    images: ["delisa-1.png", "delisa-2.png", "delisa-3.png"],
    links: [],
  },
  {
    slug: "sign-buddy",
    name: "Sign Buddy",
    text: "Learn Indonesian sign language with a camera that recognizes your hand movements.",
    problem: "Learning Bisindo, Indonesian sign language, is hard on your own because nobody tells you whether your hand movements are right.",
    solution: "The camera tracks points on the hand with MediaPipe, then a TensorFlow model recognizes the sign in real time. The interface is built with Next.js.",
    did: [
      "Built and trained the model that recognizes hand movements.",
      "Connected the camera to the exercises, so learners know right away whether they got the sign right.",
      "Built the API that sends the recognition results to the app.",
    ],
    role: "Developer",
    stack: ["Next.js", "Python", "MediaPipe", "TensorFlow"],
    images: ["signbuddy-1.jpeg", "signbuddy-2.jpeg", "signbuddy-3.jpeg"],
    links: [],
  },
  {
    slug: "healthygym",
    name: "HealthyGym",
    text: "A decision support system that ranks healthy foods by several criteria.",
    problem: "Choosing healthy food means comparing a lot of numbers at once. This system does the math, so people only have to read the ranking.",
    solution: "The calculations run on FastAPI to keep them fast, and the results appear in a Vue.js dashboard that updates as soon as the data changes.",
    did: [
      "Designed and wrote the multi-criteria scoring algorithm in the backend.",
      "Built the Vue.js dashboard for nutrition reports and charts.",
      "Designed the MySQL database and its queries.",
    ],
    role: "Full-stack developer",
    stack: ["FastAPI", "Vue.js", "MySQL"],
    images: ["spk-gym-1.jpg", "spk-gym-2.jpg"],
    links: [["View the code", "https://github.com/gojo1180/SPK_Projeck.git"]],
  },
  {
    slug: "tereliye-book-store",
    name: "TereLiye Book Store",
    text: "An online bookstore with a cart, checkout, and payment status.",
    problem: "A simulated bookstore that had to feel like a real one, from picking a book to seeing the payment status change.",
    solution: "Built with Java JSP and the MVC pattern, so data, transaction logic, and interface each have their own place.",
    did: [
      "Built the whole transaction flow: cart, checkout, and payment status.",
      "Managed shopping sessions on the server to keep checkout secure and in order.",
      "Wrote the MySQL queries for book stock.",
    ],
    role: "Full-stack developer",
    stack: ["Java JSP", "MVC", "MySQL"],
    images: ["tereliye-3.png", "tereliye-2.png", "tereliye-1.png"],
    links: [["View the code", "https://github.com/MawanRequiem/DynamicBookstore-JSP.git"]],
  },
  {
    slug: "super-sport-mobile",
    name: "Super Sport Mobile",
    text: "The mobile design of Super Sport: pick a time, check the booking, then pay.",
    problem: "People often book a court on the go, so the flow has to be comfortable to use with one hand.",
    solution: "The prototype was made in Figma with reusable components, and the important buttons sit within easy reach of the thumb.",
    did: [
      "Created the user flows, sketches, and interactive prototype.",
      "Made sure touch targets are larger than 48 pixels.",
      "Prepared the grid and components for an easy handoff to developers.",
    ],
    role: "UI/UX designer",
    stack: ["Figma"],
    images: ["sportmobile-2.jpg", "sportmobile-3.jpg", "sportmobile-1.jpg"],
    portrait: true,
    links: [[
      "Try the prototype",
      "https://www.figma.com/proto/6oXStVYNKvCpTf4K9phnPo/PROJECT-1-HCI?node-id=150-666&p=f&t=hQQS3jNeTnPRHgRA-1&scaling=scale-down&content-scaling=fixed&page-id=150%3A357&starting-point-node-id=302%3A1016",
    ]],
  },
];

export const email = "zanziah@gmail.com";

export const toolkit = [
  { title: "Frontend", items: ["React", "Next.js", "JavaScript", "Tailwind CSS", "Vue.js", "HTML5"] },
  { title: "Backend", items: ["Python", "FastAPI", "Laravel", "Firebase", "MySQL", "Postman"] },
  { title: "Design and projects", items: ["Figma", "Prototyping", "Scrum", "Technical writing", "UAT"] },
];

export const socials = [
  { name: "GitHub", url: "https://github.com/fznhakiim" },
  { name: "LinkedIn", url: "https://www.linkedin.com/in/fauzan-hakiim-594922365" },
  { name: "Instagram", url: "https://instagram.com/fznhakiim" },
];

export const pages = [
  { name: "Home", href: "/" },
  { name: "Work", href: "/work" },
  { name: "About", href: "/about" },
];
