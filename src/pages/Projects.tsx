import { useState } from "react";
import { Link } from "react-router-dom";
import { Eye, Code, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import SEO from "@/components/seo/SEO";
import Layout from "@/components/layout/Layout";
import CodeEditor from "@/components/code-editor/CodeEditor";
import { projects, Project } from "@/data/projects";

const getDifficultyColor = (difficulty: string) => {
  switch (difficulty) {
    case "Beginner":
      return "bg-green-500/10 text-green-500";
    case "Intermediate":
      return "bg-yellow-500/10 text-yellow-500";
    case "Advanced":
      return "bg-red-500/10 text-red-500";
    default:
      return "bg-primary/10 text-primary";
  }
};

const Projects = () => {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  if (selectedProject) {
    return (
      <Layout>
        <SEO
          title={`${selectedProject.title} - Project`}
          description={selectedProject.description}
        />
        <section className="py-8">
          <div className="section-container">
            <Button
              variant="ghost"
              onClick={() => setSelectedProject(null)}
              className="mb-6"
            >
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Projects
            </Button>

            <div className="mb-8">
              <div className="flex items-center gap-4 mb-4">
                <span className="text-4xl">{selectedProject.thumbnail}</span>
                <div>
                  <h1 className="text-3xl font-bold">{selectedProject.title}</h1>
                  <p className="text-muted-foreground">{selectedProject.description}</p>
                </div>
              </div>
              <div className="flex flex-wrap gap-2">
                <span className={`px-3 py-1 rounded-full text-xs font-medium ${getDifficultyColor(selectedProject.difficulty)}`}>
                  {selectedProject.difficulty}
                </span>
                {selectedProject.topics.map((topic) => (
                  <span key={topic} className="px-2 py-1 rounded-md bg-secondary text-xs text-muted-foreground">
                    {topic}
                  </span>
                ))}
              </div>
            </div>

            <CodeEditor
              initialHtml={selectedProject.html}
              initialCss={selectedProject.css}
              title={`${selectedProject.title} - Live Editor`}
            />
          </div>
        </section>
      </Layout>
    );
  }

  return (
    <Layout>
      <SEO
        title="Projects"
        description="Explore 10+ real HTML and CSS projects with live code editor and preview. Learn by building profile cards, pricing tables, forms, and more."
        keywords="HTML projects, CSS projects, web development projects, beginner coding projects, frontend projects, code examples"
      />

      <section className="py-20 bg-gradient-to-b from-primary/5 to-background">
        <div className="section-container text-center">
          <h1 className="text-4xl sm:text-5xl font-bold mb-6">
            Real <span className="text-primary">Projects</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Learn by building! Explore {projects.length} hands-on HTML & CSS projects.
            View the code, edit it live, and see instant previews.
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="section-container">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project) => (
              <article
                key={project.id}
                className="group flex flex-col p-6 rounded-xl bg-card border border-border hover:border-primary/50 transition-all duration-300"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="w-14 h-14 rounded-lg bg-primary/10 flex items-center justify-center text-3xl group-hover:bg-primary/20 transition-colors">
                    {project.thumbnail}
                  </div>
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${getDifficultyColor(project.difficulty)}`}>
                    {project.difficulty}
                  </span>
                </div>

                <h2 className="text-xl font-semibold mb-2 group-hover:text-primary transition-colors">
                  {project.title}
                </h2>
                <p className="text-muted-foreground text-sm mb-4 flex-1">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-4">
                  {project.topics.map((topic) => (
                    <span key={topic} className="px-2 py-1 rounded-md bg-secondary text-xs text-muted-foreground">
                      {topic}
                    </span>
                  ))}
                </div>

                <div className="flex gap-2 mt-auto">
                  <Button
                    variant="outline"
                    size="sm"
                    className="flex-1"
                    onClick={() => setSelectedProject(project)}
                  >
                    <Code className="mr-2 h-4 w-4" />
                    View Code
                  </Button>
                  <Button
                    size="sm"
                    className="flex-1"
                    onClick={() => setSelectedProject(project)}
                  >
                    <Eye className="mr-2 h-4 w-4" />
                    Preview
                  </Button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Projects;
