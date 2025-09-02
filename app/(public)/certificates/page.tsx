import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { CalendarDays, ExternalLink, Award, ArrowRight, Search, Filter, X } from "lucide-react"
import Link from "next/link"

async function getCertificates() {
  try {
    const response = await fetch(`${process.env.NEXTAUTH_URL}/api/public/certificates`, {
      next: { revalidate: 300 } // Cache for 5 minutes
    })
    if (response.ok) {
      return await response.json()
    }
  } catch (error) {
    console.error('Error fetching certificates:', error)
  }
  return []
}

export default async function CertificatesPage() {
  const certificates = await getCertificates()

  return (
    <div className="min-h-screen bg-white dark:bg-gray-950">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-950 dark:via-gray-900 dark:to-blue-950">
        <div className="absolute inset-0 bg-grid-slate-100 [mask-image:linear-gradient(0deg,white,rgba(255,255,255,0.6))] dark:bg-grid-slate-700/25 dark:[mask-image:linear-gradient(0deg,rgba(255,255,255,0.1),rgba(255,255,255,0.5))]"></div>
        
        <div className="relative container mx-auto px-4 py-20 lg:py-32">
          <div className="text-center space-y-8 max-w-4xl mx-auto">
            <div className="w-20 h-20 bg-gradient-to-br from-blue-100 to-purple-100 dark:from-blue-900/20 dark:to-purple-900/20 rounded-2xl flex items-center justify-center mx-auto mb-8">
              <Award className="w-10 h-10 text-blue-600" />
            </div>

            <h1 className="text-5xl lg:text-6xl font-bold tracking-tight">
              Professional <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Certificates</span>
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto leading-relaxed">
              Showcasing continuous learning and expertise through industry-recognized certifications and achievements.
            </p>

            {/* Stats */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 pt-8 max-w-2xl mx-auto">
              <div className="text-center">
                <div className="text-3xl lg:text-4xl font-bold text-blue-600 dark:text-blue-400">12</div>
                <div className="text-sm text-gray-500 dark:text-gray-400 font-medium">Total Certificates</div>
              </div>
              <div className="text-center">
                <div className="text-3xl lg:text-4xl font-bold text-purple-600 dark:text-purple-400">5</div>
                <div className="text-sm text-gray-500 dark:text-gray-400 font-medium">Categories</div>
              </div>
              <div className="text-center">
                <div className="text-3xl lg:text-4xl font-bold text-green-600 dark:text-green-400">8</div>
                <div className="text-sm text-gray-500 dark:text-gray-400 font-medium">Current Valid</div>
              </div>
              <div className="text-center">
                <div className="text-3xl lg:text-4xl font-bold text-orange-600 dark:text-orange-400">2025</div>
                <div className="text-sm text-gray-500 dark:text-gray-400 font-medium">Latest Year</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Filters Section */}
      <section className="py-8 bg-gray-50 dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
              {/* Search */}
              <div className="relative flex-1 max-w-md">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                <input
                  type="text"
                  placeholder="Search certificates..."
                  className="w-full pl-10 pr-4 py-2 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-700 rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              {/* Filters */}
              <div className="flex gap-2">
                <Button variant="outline" size="sm" className="rounded-full">
                  All Categories
                  <Filter className="w-4 h-4 ml-2" />
                </Button>
                <Button variant="outline" size="sm" className="rounded-full">
                  All Status
                  <Filter className="w-4 h-4 ml-2" />
                </Button>
                <Button variant="ghost" size="sm" className="text-gray-500">
                  <X className="w-4 h-4 mr-1" />
                  Clear
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Certificates Grid */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-7xl mx-auto">
            {certificates.length > 0 ? (
              <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                {certificates.map((cert: any) => (
                  <div key={cert.id} className="group">
                    <div className="bg-white dark:bg-gray-900 rounded-2xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 border border-gray-100 dark:border-gray-800 hover:border-blue-200 dark:hover:border-blue-800">
                      {/* Certificate Image */}
                      {cert.imageUrl ? (
                        <div className="aspect-video bg-gradient-to-br from-blue-100 to-purple-100 dark:from-blue-900/20 dark:to-purple-900/20 overflow-hidden">
                          <img
                            src={cert.imageUrl}
                            alt={cert.title}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          />
                        </div>
                      ) : (
                        <div className="aspect-video bg-gradient-to-br from-blue-100 to-purple-100 dark:from-blue-900/20 dark:to-purple-900/20 flex items-center justify-center">
                          <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-500 rounded-2xl flex items-center justify-center">
                            <Award className="w-8 h-8 text-white" />
                          </div>
                        </div>
                      )}

                      {/* Status Badge */}
                      <div className="absolute top-4 right-4">
                        <Badge className="bg-green-500 text-white border-0">
                          Current
                        </Badge>
                      </div>

                      {/* Certificate Content */}
                      <div className="p-8">
                        <div className="space-y-4">
                          {/* Title and Issuer */}
                          <div>
                            <h3 className="text-xl font-bold text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors duration-200 mb-2">
                              {cert.title}
                            </h3>
                            <p className="text-blue-600 dark:text-blue-400 font-medium">
                              {cert.issuer}
                            </p>
                          </div>

                          {/* Date Info */}
                          <div className="flex items-center space-x-2 text-sm text-gray-500 dark:text-gray-400">
                            <CalendarDays className="h-4 w-4" />
                            <span>
                              Issued {new Date(cert.issueDate).toLocaleDateString()}
                              {cert.expireDate && (
                                <span> • Expires {new Date(cert.expireDate).toLocaleDateString()}</span>
                              )}
                            </span>
                          </div>

                          {/* Credential ID */}
                          {cert.credentialId && (
                            <div className="text-xs text-gray-500 dark:text-gray-400 bg-gray-50 dark:bg-gray-800 rounded-lg px-3 py-2">
                              <span className="font-medium">Credential ID:</span> {cert.credentialId}
                            </div>
                          )}

                          {/* Tags */}
                          {cert.tags && cert.tags.length > 0 && (
                            <div className="flex flex-wrap gap-2">
                              {cert.tags.map((tag: string) => (
                                <Badge 
                                  key={tag} 
                                  variant="secondary" 
                                  className="text-xs bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-blue-100 dark:hover:bg-blue-900/30 transition-colors duration-200"
                                >
                                  {tag}
                                </Badge>
                              ))}
                            </div>
                          )}

                          {/* View Certificate Button */}
                          {cert.url && (
                            <Button 
                              size="sm" 
                              asChild
                              className="w-full bg-blue-600 hover:bg-blue-700 text-white rounded-full shadow-lg hover:shadow-xl transition-all duration-200"
                            >
                              <a href={cert.url} target="_blank" rel="noopener noreferrer">
                                <ExternalLink className="h-4 w-4 mr-2" />
                                View Certificate
                              </a>
                            </Button>
                          )}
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
                    <Award className="w-12 h-12 text-blue-600" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">No certificates yet</h3>
                  <p className="text-gray-600 dark:text-gray-400 mb-8 leading-relaxed">
                    Certificates will appear here once added through the admin panel. Check back soon for updates!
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
