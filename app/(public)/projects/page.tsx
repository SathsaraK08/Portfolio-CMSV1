import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Github, ExternalLink, ArrowRight } from "lucide-react"
import Link from "next/link"

async function getProjects() {
  try {
    const response = await fetch(`${process.env.NEXTAUTH_URL}/api/public/projects`, {
      next: { revalidate: 300 } // Cache for 5 minutes
    })
    if (response.ok) {
      return await response.json()
    }
  } catch (error) {
    console.error('Error fetching projects:', error)
  }
  return []
}

export default async function ProjectsPage() {
  const projects = await getProjects()

  return (
    <div className="min-h-screen bg-white dark:bg-gray-950">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-950 dark:via-gray-900 dark:to-blue-950">
        <div className="absolute inset-0 bg-grid-slate-100 [mask-image:linear-gradient(0deg,white,rgba(255,255,255,0.6))] dark:bg-grid-slate-700/25 dark:[mask-image:linear-gradient(0deg,rgba(255,255,255,0.1),rgba(255,255,255,0.5))]"></div>
        
        <div className="relative container mx-auto px-4 py-20 lg:py-32">
          <div className="text-center space-y-8 max-w-4xl mx-auto">
            <h1 className="text-5xl lg:text-6xl font-bold tracking-tight">
              Featured <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Projects</span>
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto leading-relaxed">
              A showcase of my recent work, demonstrating expertise across various technologies and domains.
            </p>
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-7xl mx-auto">
            {projects.length > 0 ? (
              <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                {projects.map((project: any) => (
                  <div key={project.id} className="group">
                    <div className="bg-white dark:bg-gray-900 rounded-2xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 border border-gray-100 dark:border-gray-800 hover:border-blue-200 dark:hover:border-blue-800">
                      {/* Project Image */}
                      {project.imageUrl ? (
                        <div className="aspect-video bg-gradient-to-br from-blue-100 to-purple-100 dark:from-blue-900/20 dark:to-purple-900/20 overflow-hidden">
                          <img
                            src={project.imageUrl}
                            alt={project.title}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          />
                        </div>
                      ) : (
                        <div className="aspect-video bg-gradient-to-br from-blue-100 to-purple-100 dark:from-blue-900/20 dark:to-purple-900/20 flex items-center justify-center">
                          <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-500 rounded-2xl flex items-center justify-center">
                            <div className="w-8 h-8 bg-white dark:bg-gray-900 rounded-lg"></div>
                          </div>
                        </div>
                      )}

                      {/* Project Content */}
                      <div className="p-8">
                        <div className="space-y-4">
                          {/* Title and Featured Badge */}
                          <div className="flex items-start justify-between gap-3">
                            <h3 className="text-xl font-bold text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors duration-200">
                              {project.title}
                            </h3>
                            {project.featured && (
                              <Badge className="bg-gradient-to-r from-blue-500 to-purple-500 text-white border-0 shrink-0">
                                Featured
                              </Badge>
                            )}
                          </div>

                          {/* Description */}
                          <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">
                            {project.description}
                          </p>

                          {/* Tech Stack */}
                          {project.techStack && project.techStack.length > 0 && (
                            <div className="flex flex-wrap gap-2">
                              {project.techStack.map((tech: string) => (
                                <Badge 
                                  key={tech} 
                                  variant="secondary" 
                                  className="text-xs bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-blue-100 dark:hover:bg-blue-900/30 transition-colors duration-200"
                                >
                                  {tech}
                                </Badge>
                              ))}
                            </div>
                          )}

                          {/* Action Buttons */}
                          <div className="flex gap-3 pt-2">
                            {project.githubUrl && (
                              <Button 
                                variant="outline" 
                                size="sm" 
                                asChild
                                className="flex-1 rounded-full border-2 hover:bg-gray-50 dark:hover:bg-gray-800 transition-all duration-200"
                              >
                                <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                                  <Github className="h-4 w-4 mr-2" />
                                  Code
                                </a>
                              </Button>
                            )}
                            {project.liveUrl && (
                              <Button 
                                size="sm" 
                                asChild
                                className="flex-1 bg-blue-600 hover:bg-blue-700 text-white rounded-full shadow-lg hover:shadow-xl transition-all duration-200"
                              >
                                <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                                  <ExternalLink className="h-4 w-4 mr-2" />
                                  Live Demo
                                </a>
                              </Button>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-20">
                <div className="max-w-md mx-auto">
                  <div className="w-24 h-24 bg-gradient-to-br from-blue-100 to-purple-100 dark:from-blue-900/20 dark:to-purple-900/20 rounded-2xl flex items-center justify-center mx-auto mb-6">
                    <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-500 rounded-xl flex items-center justify-center">
                      <div className="w-6 h-6 bg-white dark:bg-gray-900 rounded-lg"></div>
                    </div>
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">No projects yet</h3>
                  <p className="text-gray-600 dark:text-gray-400 mb-8 leading-relaxed">
                    Projects will appear here once added through the admin panel. Check back soon for exciting updates!
                  </p>
                  <Link href="/admin">
                    <Button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-full font-medium shadow-lg hover:shadow-xl transition-all duration-200">
                      <ArrowRight className="w-5 h-5 mr-2" />
                      Go to Admin
                    </Button>
                  </Link>
                </div>
              </div>
            )}

            {/* View All Projects Button */}
            {projects.length > 0 && (
              <div className="text-center mt-16">
                <Button 
                  variant="outline" 
                  size="lg"
                  className="px-8 py-3 rounded-full font-medium border-2 hover:bg-gray-50 dark:hover:bg-gray-800 transition-all duration-200"
                >
                  View All Projects
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  )
}
