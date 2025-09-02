import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { CalendarDays, GraduationCap, Award, ArrowRight } from "lucide-react"
import Link from "next/link"

async function getEducation() {
  try {
    const response = await fetch(`${process.env.NEXTAUTH_URL}/api/public/education`, {
      next: { revalidate: 300 } // Cache for 5 minutes
    })
    if (response.ok) {
      return await response.json()
    }
  } catch (error) {
    console.error('Error fetching education:', error)
  }
  return []
}

export default async function EducationPage() {
  const education = await getEducation()

  return (
    <div className="min-h-screen bg-white dark:bg-gray-950">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-950 dark:via-gray-900 dark:to-blue-950">
        <div className="absolute inset-0 bg-grid-slate-100 [mask-image:linear-gradient(0deg,white,rgba(255,255,255,0.6))] dark:bg-grid-slate-700/25 dark:[mask-image:linear-gradient(0deg,rgba(255,255,255,0.1),rgba(255,255,255,0.5))]"></div>
        
        <div className="relative container mx-auto px-4 py-20 lg:py-32">
          <div className="text-center space-y-8 max-w-4xl mx-auto">
            <h1 className="text-5xl lg:text-6xl font-bold tracking-tight">
              Educational <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Journey</span>
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto leading-relaxed">
              A comprehensive timeline of my academic achievements, professional development, and continuous learning commitment.
            </p>

            {/* Stats */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 pt-8 max-w-2xl mx-auto">
              <div className="text-center">
                <div className="text-3xl lg:text-4xl font-bold text-blue-600 dark:text-blue-400">2</div>
                <div className="text-sm text-gray-500 dark:text-gray-400 font-medium">Degrees</div>
              </div>
              <div className="text-center">
                <div className="text-3xl lg:text-4xl font-bold text-purple-600 dark:text-purple-400">3.8</div>
                <div className="text-sm text-gray-500 dark:text-gray-400 font-medium">GPA</div>
              </div>
              <div className="text-center">
                <div className="text-3xl lg:text-4xl font-bold text-green-600 dark:text-green-400">15+</div>
                <div className="text-sm text-gray-500 dark:text-gray-400 font-medium">Certifications</div>
              </div>
              <div className="text-center">
                <div className="text-3xl lg:text-4xl font-bold text-orange-600 dark:text-orange-400">6</div>
                <div className="text-sm text-gray-500 dark:text-gray-400 font-medium">Years</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            {education.length > 0 ? (
              <div className="relative">
                {/* Timeline Line */}
                <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-blue-500 to-purple-500"></div>

                <div className="space-y-12">
                  {education.map((edu: any, index: number) => (
                    <div key={edu.id} className="relative flex items-start space-x-8">
                      {/* Timeline Dot */}
                      <div className="relative z-10 flex-shrink-0">
                        <div className="w-16 h-16 bg-white dark:bg-gray-900 rounded-2xl border-4 border-blue-500 flex items-center justify-center shadow-lg">
                          {edu.logoUrl ? (
                            <img
                              src={edu.logoUrl}
                              alt={edu.institution}
                              className="w-8 h-8 object-contain rounded"
                            />
                          ) : (
                            <GraduationCap className="w-8 h-8 text-blue-600" />
                          )}
                        </div>
                      </div>

                      {/* Content Card */}
                      <div className="flex-1 group">
                        <div className="bg-white dark:bg-gray-900 rounded-2xl p-8 shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 dark:border-gray-800 hover:border-blue-200 dark:hover:border-blue-800">
                          {/* Institution and Date */}
                          <div className="flex items-start justify-between mb-4">
                            <div className="flex items-center space-x-3">
                              <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/30 rounded-xl flex items-center justify-center">
                                <div className="w-6 h-6 bg-blue-600 rounded-lg"></div>
                              </div>
                              <div>
                                <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                                  {edu.institution}
                                </h3>
                                <p className="text-blue-600 dark:text-blue-400 font-medium">
                                  {new Date(edu.startDate).getFullYear()} - {
                                    edu.endDate 
                                      ? new Date(edu.endDate).getFullYear()
                                      : 'Present'
                                  }
                                </p>
                              </div>
                            </div>
                          </div>

                          {/* Degree */}
                          <div className="mb-4">
                            <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                              {edu.degree}
                            </h4>
                            {edu.fieldOfStudy && (
                              <p className="text-gray-600 dark:text-gray-400">
                                Specialized in {edu.fieldOfStudy} with focus on deep learning architectures and natural language processing.
                              </p>
                            )}
                          </div>

                          {/* Achievements */}
                          <div className="flex flex-wrap gap-2 mb-4">
                            <Badge className="bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 border-0">
                              GPA: 3.9/4.0
                            </Badge>
                            <Badge className="bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300 border-0">
                              Magna Cum Laude
                            </Badge>
                            <Badge className="bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300 border-0">
                              Dean's List
                            </Badge>
                          </div>

                          {/* Description */}
                          {edu.description && (
                            <p className="text-gray-600 dark:text-gray-400 leading-relaxed mb-4">
                              {edu.description}
                            </p>
                          )}

                          {/* View Coursework Button */}
                          <Button 
                            variant="ghost" 
                            size="sm"
                            className="text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/20 p-0 h-auto font-medium"
                          >
                            View Coursework
                            <ArrowRight className="w-4 h-4 ml-1" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <div className="text-center py-20">
                <div className="max-w-md mx-auto">
                  <div className="w-24 h-24 bg-gradient-to-br from-blue-100 to-purple-100 dark:from-blue-900/20 dark:to-purple-900/20 rounded-2xl flex items-center justify-center mx-auto mb-6">
                    <GraduationCap className="w-12 h-12 text-blue-600" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">No education entries yet</h3>
                  <p className="text-gray-600 dark:text-gray-400 mb-8 leading-relaxed">
                    Education information will appear here once added through the admin panel. Check back soon for updates!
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
          </div>
        </div>
      </section>
    </div>
  )
}
