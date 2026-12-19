
interface CohortMember {
  name: string;
  location: string;
  goals: string[];
  githubUrl?: string;
}

const yasmin: CohortMember = {
  name: "Yasmin",
  location: "Kenya",
  goals: [
    "Become a software engineer",
    "Learn Full-Stack Development",
    "Build useful applications"
  ],
  githubUrl: "https://github.com/yasmin732"
};

function introduce(member: CohortMember): string {
  return `Hello, my name is ${member.name}. I am from ${member.location}, and my goals are to ${member.goals.join(", ")}.`;
}

console.log(introduce(yasmin));
