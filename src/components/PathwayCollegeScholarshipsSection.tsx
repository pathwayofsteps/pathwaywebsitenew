import { ActionButton, Badge } from "./PathwayDesignFoundation";

type CollegeResource = {
  title: string;
  description: string;
  href: string;
};

type CollegeGroup = {
  title: string;
  resources: CollegeResource[];
};

const collegeGroups: CollegeGroup[] = [
  {
    title: "Start Here",
    resources: [
      {
        title: "College Board BigFuture",
        description:
          "Explore college planning tools, school search, and scholarships.",
        href: "https://bigfuture.collegeboard.org/",
      },
      {
        title: "Fastweb",
        description:
          "Search scholarships, internships, and education opportunities.",
        href: "https://www.fastweb.com/",
      },
      {
        title: "Scholarships.com",
        description:
          "Browse scholarship options by background, major, or need.",
        href: "https://www.scholarships.com/",
      },
    ],
  },
  {
    title: "Funding Support",
    resources: [
      {
        title: "Pell Grant",
        description:
          "Learn about federal grant funding that does not need to be repaid.",
        href: "https://studentaid.gov/understand-aid/types/grants/pell",
      },
      {
        title: "Jack Kent Cooke Foundation",
        description:
          "Explore major scholarships for high-achieving students with financial need.",
        href: "https://www.jkcf.org/",
      },
      {
        title: "Horatio Alger Association",
        description:
          "Find scholarships for students who have overcome challenges.",
        href: "https://scholars.horatioalger.org/",
      },
    ],
  },
  {
    title: "Additional Opportunities",
    resources: [
      {
        title: "CareerOneStop Scholarship Finder",
        description:
          "Free government database of over 8,000 scholarships, grants, and fellowships.",
        href: "https://www.careeronestop.org/Toolkit/Training/find-scholarships.aspx",
      },
      {
        title: "Bold.org",
        description:
          "Explore student-focused scholarship opportunities.",
        href: "https://bold.org/",
      },
      {
        title: "Benjamin A. Gilman Scholarship",
        description:
          "Find study abroad scholarship funding for eligible students.",
        href: "https://www.gilmanscholarship.org/",
      },
    ],
  },
];

const sectionStyles = `
  .pathway-college-groups {
    display: grid;
    gap: var(--space-5);
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }

  .pathway-college-group {
    display: grid;
    align-content: start;
    gap: var(--space-5);
    padding: var(--space-6);
    border-radius: var(--radius-md);
    border: 1px solid rgba(213, 218, 222, 0.95);
    background: linear-gradient(
      180deg,
      rgba(255, 255, 255, 0.99) 0%,
      rgba(255, 255, 255, 0.98) 100%
    );
    box-shadow: var(--shadow-card);
  }

  .pathway-college-group-title {
    margin: 0;
  }

  .pathway-college-resource-list {
    display: grid;
    gap: 1rem;
  }

  .pathway-college-resource-card {
    display: grid;
    gap: var(--space-4);
    padding: 1rem;
    border-radius: calc(var(--radius-md) - 6px);
    border: 1px solid rgba(213, 218, 222, 0.44);
    background: rgba(255, 255, 255, 0.94);
  }

  .pathway-college-resource-copy {
    display: grid;
    gap: 0.45rem;
  }

  .pathway-college-resource-title,
  .pathway-college-resource-description {
    margin: 0;
  }

  .pathway-college-resource-description {
    min-height: 3.4rem;
  }

  .pathway-college-resource-action .btn {
    width: 100%;
  }

  @media (max-width: 980px) {
    .pathway-college-groups {
      grid-template-columns: 1fr;
    }
  }
`;

export function PathwayCollegeScholarshipsSection() {
  return (
    <section
      id="college-and-scholarships"
      className="section-space"
      aria-labelledby="pathway-college-scholarships-title"
    >
      <style>{sectionStyles}</style>

      <div className="section-panel stack-lg">
        <div className="stack-sm max-readable">
          <Badge>Education resources</Badge>
          <h2 id="pathway-college-scholarships-title" className="heading-lg">
            College &amp; Scholarships
          </h2>
          <p className="body-md">
            Explore college pathways, scholarship tools, and funding resources
            to help you move forward.
          </p>
        </div>

        <div className="pathway-college-groups">
          {collegeGroups.map((group) => (
            <section key={group.title} className="pathway-college-group">
              <h3 className="heading-md pathway-college-group-title">
                {group.title}
              </h3>

              <div className="pathway-college-resource-list">
                {group.resources.map((resource) => (
                  <article
                    key={resource.title}
                    className="pathway-college-resource-card"
                  >
                    <div className="pathway-college-resource-copy">
                      <h4 className="heading-md pathway-college-resource-title">
                        {resource.title}
                      </h4>
                      <p className="body-sm pathway-college-resource-description">
                        {resource.description}
                      </p>
                    </div>

                    <div className="pathway-college-resource-action">
                      <ActionButton
                        href={resource.href}
                        rel="noreferrer"
                        target="_blank"
                        variant="secondary"
                      >
                        Open resource
                      </ActionButton>
                    </div>
                  </article>
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>
    </section>
  );
}
