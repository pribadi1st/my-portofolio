import { projects as projectsConfig } from "@/resources";
import {
  Column,
  Heading,
  Meta,
  Schema,
  Card,
  Text,
  Flex,
  Avatar,
  Button
} from "@once-ui-system/core";
import Link from "next/link";

export const metadata = {
  title: projectsConfig.title,
  description: projectsConfig.description,
};

// Projects data
const projects = [
  {
    slug: "stock-portfolio-manager",
    metadata: {
      title: "Stock Portfolio Manager",
      summary: "A comprehensive stock management system that allows users to track and manage their investments with real-time data analytics and portfolio insights.",
      publishedAt: "2024-04-08",
      images: ["/images/projects/project-01/shot-1.png"],
      github: "https://github.com/pribadi1st/echo-stock-web",
      team: [
        {
          name: "Pribadi Ridwan Mulyono",
          avatar: "/images/profile.jpeg"
        }
      ]
    }
  },
  {
    slug: "document-risk-assessment",
    metadata: {
      title: "Document Risk Assessment",
      summary: "An intelligent document analysis system that evaluates and categorizes risks in business documents using advanced NLP and machine learning techniques.",
      publishedAt: "2024-02-15",
      images: [], // No images for this project
      video: "https://www.youtube.com/watch?v=GuFhOS54wz",
      github: "https://github.com/pribadi1st/kontrakwise-web",
      team: [
        {
          name: "Pribadi Ridwan Mulyono",
          avatar: "/images/profile.jpeg"
        }
      ]
    }
  }
];

export default function ProjectsPage() {
  // Sort projects by date (newest first)
  const sortedProjects = projects.sort((a: any, b: any) => {
    return new Date(b.metadata.publishedAt).getTime() - new Date(a.metadata.publishedAt).getTime();
  });

  return (
    <Column maxWidth="m" paddingTop="24">
      <Schema
        as="webPage"
        baseURL={process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000"}
        path={projectsConfig.path}
        title={projectsConfig.title}
        description={projectsConfig.description}
        image={`/api/og/generate?title=${encodeURIComponent(projectsConfig.title)}`}
        author={{
          name: "Pribadi Ridwan Mulyono",
          url: `${process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000"}/about`,
          image: `${process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000"}/images/profile.jpeg`,
        }}
      />
      <Heading marginBottom="l" variant="display-strong-xl" align="center">
        {projectsConfig.title}
      </Heading>
      <Text
        variant="body-default-l"
        align="center"
        onBackground="neutral-weak"
        marginBottom="xl"
      >
        {projectsConfig.description}
      </Text>

      <Column fillWidth gap="l">
        {sortedProjects.length === 0 ? (
          <Flex fillWidth horizontal="center" padding="xl">
            <Text variant="body-default-m" onBackground="neutral-weak">
              No projects available yet. Check back soon!
            </Text>
          </Flex>
        ) : (
          sortedProjects.map((project: any, index: number) => (
            <Card key={project.slug} marginBottom="l">
              {project.metadata.images && project.metadata.images.length > 0 ? (
                <div style={{ aspectRatio: "16/9", overflow: "hidden" }}>
                  <img
                    src={project.metadata.images[0]}
                    alt={project.metadata.title}
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover"
                    }}
                    loading={index < 3 ? "eager" : "lazy"}
                  />
                </div>
              ) : project.metadata.video ? (
                <div style={{ aspectRatio: "16/9", overflow: "hidden", backgroundColor: "#000" }}>
                  <iframe
                    width="560"
                    height="315"
                    src="https://www.youtube.com/embed/GuFhOS54wzI?si=ovacIdgvmhMEI9BU"
                    title="YouTube video player"
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    referrerPolicy="strict-origin-when-cross-origin"
                    allowFullScreen
                    style={{
                      width: "100%",
                      height: "100%",
                      border: "none"
                    }}
                  />
                </div>
              ) : null}

              <Column padding="m" gap="s">
                <Text variant="label-default-s" onBackground="neutral-weak">
                  {new Date(project.metadata.publishedAt).toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'short',
                    day: 'numeric'
                  })}
                </Text>

                <Heading variant="heading-strong-s" marginBottom="s">
                  <Link
                    href={project.metadata.github || `https://github.com/pribadi1st/${project.slug}`}
                    style={{ textDecoration: 'none', color: 'inherit' }}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {project.metadata.title}
                  </Link>
                </Heading>

                <Text
                  variant="body-default-s"
                  onBackground="neutral-weak"
                  marginBottom="m"
                  style={{
                    display: '-webkit-box',
                    WebkitLineClamp: 2,
                    WebkitBoxOrient: 'vertical',
                    overflow: 'hidden'
                  }}
                >
                  {project.metadata.summary}
                </Text>

                <Flex horizontal="between" vertical="center">
                  <Button
                    href={project.metadata.github || `https://github.com/pribadi1st/${project.slug}`}
                    variant="secondary"
                    size="s"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    View Project
                  </Button>

                  {project.metadata.team && project.metadata.team.length > 0 && (
                    <Flex horizontal="center" gap="2">
                      {project.metadata.team.slice(0, 3).map((member: any, idx: number) => (
                        <Avatar
                          key={idx}
                          size="s"
                          src={member.avatar}
                          title={member.name}
                        />
                      ))}
                      {project.metadata.team.length > 3 && (
                        <Avatar
                          size="s"
                          src=""
                          title={`+${project.metadata.team.length - 3} more team members`}
                        >
                          +{project.metadata.team.length - 3}
                        </Avatar>
                      )}
                    </Flex>
                  )}
                </Flex>
              </Column>
            </Card>
          ))
        )}
      </Column>
    </Column>
  );
}
