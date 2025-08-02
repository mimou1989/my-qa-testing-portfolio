import { useState } from 'react'
import { Button } from '@/components/ui/button.jsx'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card.jsx'
import { Badge } from '@/components/ui/badge.jsx'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs.jsx'
import { 
  User, 
  Mail, 
  Phone, 
  MapPin, 
  Download, 
  ExternalLink,
  TestTube,
  Smartphone,
  Globe,
  Bug,
  FileText,
  CheckCircle,
  AlertTriangle,
  Calendar,
  Award
} from 'lucide-react'
import './App.css'

function App() {
  const [activeTab, setActiveTab] = useState('overview')

  const skills = [
    'Manual Testing', 'Test Case Design', 'Bug Reporting', 'Regression Testing',
    'Cross-Browser Testing', 'Mobile Testing', 'API Testing', 'Usability Testing',
    'Exploratory Testing', 'Agile Testing', 'JIRA', 'TestRail', 'Postman',
    'Android Studio', 'Xcode', 'Chrome DevTools', 'BrowserStack'
  ]

  const projects = [
    {
      title: 'E-commerce Website Testing',
      type: 'Web Application',
      description: 'Comprehensive manual testing of an e-commerce platform including user registration, product search, shopping cart, and checkout functionality.',
      technologies: ['Chrome DevTools', 'BrowserStack', 'JIRA', 'TestRail'],
      testCases: 45,
      bugsFound: 12,
      status: 'Completed'
    },
    {
      title: 'Banking Mobile App Testing',
      type: 'Mobile Application',
      description: 'End-to-end testing of a banking mobile application covering authentication, account management, fund transfers, and bill payments.',
      technologies: ['Android Studio', 'Xcode', 'JIRA', 'Postman'],
      testCases: 38,
      bugsFound: 8,
      status: 'Completed'
    }
  ]

  const certifications = [
    {
      name: 'Complete Quality Assurance Course',
      issuer: 'Careerist Academy',
      date: '2022',
      description: 'Comprehensive QA training covering manual testing methodologies, test case design, and defect management.'
    }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-6xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center">
                <User className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Mohamed Boussad</h1>
                <p className="text-gray-600">Software QA Engineer</p>
              </div>
            </div>
            <Button className="bg-blue-600 hover:bg-blue-700">
              <Download className="w-4 h-4 mr-2" />
              Download Resume
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-6 py-8">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-5 bg-white">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="projects">Projects</TabsTrigger>
            <TabsTrigger value="test-cases">Test Cases</TabsTrigger>
            <TabsTrigger value="bug-reports">Bug Reports</TabsTrigger>
            <TabsTrigger value="contact">Contact</TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* About Me */}
              <Card className="lg:col-span-2">
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <User className="w-5 h-5 mr-2" />
                    About Me
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-700 leading-relaxed mb-4">
                    Highly motivated and detail-oriented Software Quality Assurance Engineer with 5 months of hands-on experience 
                    in mobile (iOS, Android) and web application testing. Proven ability to quickly grasp complex documentation, 
                    identify critical defects, and contribute to timely product delivery.
                  </p>
                  <p className="text-gray-700 leading-relaxed">
                    Eager to leverage strong analytical skills, intuitive attention to detail, and collaborative spirit to ensure 
                    high-quality software products. Experienced in Agile methodologies and cross-functional team collaboration.
                  </p>
                </CardContent>
              </Card>

              {/* Quick Stats */}
              <Card>
                <CardHeader>
                  <CardTitle>Quick Stats</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">Experience</span>
                    <span className="font-semibold">5 months</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">Test Cases Written</span>
                    <span className="font-semibold">100+</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">Bugs Found</span>
                    <span className="font-semibold">50+</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">Projects Completed</span>
                    <span className="font-semibold">2</span>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Skills */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Award className="w-5 h-5 mr-2" />
                  Technical Skills
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {skills.map((skill, index) => (
                    <Badge key={index} variant="secondary" className="bg-blue-100 text-blue-800">
                      {skill}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Education & Certifications */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Award className="w-5 h-5 mr-2" />
                  Education & Certifications
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <h3 className="font-semibold text-gray-900">Master in Psychology</h3>
                  <p className="text-gray-600">University Mouloud Mammeri, Tizi Ouzou, AL</p>
                  <p className="text-sm text-gray-500 mt-1">
                    Developed strong analytical thinking, problem-solving, and attention to detail skills
                  </p>
                </div>
                {certifications.map((cert, index) => (
                  <div key={index}>
                    <h3 className="font-semibold text-gray-900">{cert.name}</h3>
                    <p className="text-gray-600">{cert.issuer} • {cert.date}</p>
                    <p className="text-sm text-gray-500 mt-1">{cert.description}</p>
                  </div>
                ))}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Projects Tab */}
          <TabsContent value="projects" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {projects.map((project, index) => (
                <Card key={index} className="hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div>
                        <CardTitle className="flex items-center">
                          {project.type === 'Web Application' ? 
                            <Globe className="w-5 h-5 mr-2 text-blue-600" /> : 
                            <Smartphone className="w-5 h-5 mr-2 text-green-600" />
                          }
                          {project.title}
                        </CardTitle>
                        <CardDescription>{project.type}</CardDescription>
                      </div>
                      <Badge variant={project.status === 'Completed' ? 'default' : 'secondary'}>
                        {project.status}
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-gray-700">{project.description}</p>
                    
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div className="flex items-center">
                        <FileText className="w-4 h-4 mr-2 text-blue-600" />
                        <span>{project.testCases} Test Cases</span>
                      </div>
                      <div className="flex items-center">
                        <Bug className="w-4 h-4 mr-2 text-red-600" />
                        <span>{project.bugsFound} Bugs Found</span>
                      </div>
                    </div>

                    <div>
                      <p className="text-sm font-medium text-gray-900 mb-2">Technologies Used:</p>
                      <div className="flex flex-wrap gap-1">
                        {project.technologies.map((tech, techIndex) => (
                          <Badge key={techIndex} variant="outline" className="text-xs">
                            {tech}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Test Cases Tab */}
          <TabsContent value="test-cases" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <TestTube className="w-5 h-5 mr-2" />
                  Sample Test Cases
                </CardTitle>
                <CardDescription>
                  Examples of detailed test cases I've written for web and mobile applications
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="border rounded-lg p-4">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="font-semibold">TC_REG_001: User Registration with Valid Data</h3>
                      <Badge className="bg-green-100 text-green-800">Web</Badge>
                    </div>
                    <p className="text-sm text-gray-600 mb-2">
                      <strong>Module:</strong> User Registration | <strong>Priority:</strong> High | <strong>Severity:</strong> Major
                    </p>
                    <p className="text-sm text-gray-700">
                      Verify that users can successfully register with valid information including name, email, and password.
                    </p>
                  </div>

                  <div className="border rounded-lg p-4">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="font-semibold">TC_MOB_LOGIN_001: Biometric Authentication</h3>
                      <Badge className="bg-blue-100 text-blue-800">Mobile</Badge>
                    </div>
                    <p className="text-sm text-gray-600 mb-2">
                      <strong>Module:</strong> Authentication | <strong>Priority:</strong> High | <strong>Severity:</strong> Major
                    </p>
                    <p className="text-sm text-gray-700">
                      Verify that users can login using fingerprint or Face ID authentication on supported devices.
                    </p>
                  </div>

                  <div className="border rounded-lg p-4">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="font-semibold">TC_CART_001: Add Product to Shopping Cart</h3>
                      <Badge className="bg-green-100 text-green-800">Web</Badge>
                    </div>
                    <p className="text-sm text-gray-600 mb-2">
                      <strong>Module:</strong> Shopping Cart | <strong>Priority:</strong> High | <strong>Severity:</strong> Major
                    </p>
                    <p className="text-sm text-gray-700">
                      Verify that products can be successfully added to the shopping cart with correct quantity and options.
                    </p>
                  </div>
                </div>
                
                <div className="mt-6 text-center">
                  <Button variant="outline">
                    <ExternalLink className="w-4 h-4 mr-2" />
                    View Complete Test Suite
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Bug Reports Tab */}
          <TabsContent value="bug-reports" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Bug className="w-5 h-5 mr-2" />
                  Sample Bug Reports
                </CardTitle>
                <CardDescription>
                  Examples of detailed bug reports I've created during testing
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="border rounded-lg p-4">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="font-semibold">BUG-2025-001: Login Button Unresponsive on Mobile Safari</h3>
                      <div className="flex space-x-2">
                        <Badge variant="destructive">High Priority</Badge>
                        <Badge variant="outline">Major</Badge>
                      </div>
                    </div>
                    <p className="text-sm text-gray-600 mb-2">
                      <strong>Environment:</strong> iPhone 13 Pro, iOS 17.2, Safari 17.2
                    </p>
                    <p className="text-sm text-gray-700">
                      Login button becomes unresponsive after entering credentials on mobile Safari browser, 
                      preventing users from logging into their accounts.
                    </p>
                  </div>

                  <div className="border rounded-lg p-4">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="font-semibold">BUG-2025-002: Incorrect Total Calculation in Shopping Cart</h3>
                      <div className="flex space-x-2">
                        <Badge variant="destructive">High Priority</Badge>
                        <Badge className="bg-red-100 text-red-800">Critical</Badge>
                      </div>
                    </div>
                    <p className="text-sm text-gray-600 mb-2">
                      <strong>Environment:</strong> Chrome 120, Windows 11
                    </p>
                    <p className="text-sm text-gray-700">
                      Shopping cart displays incorrect total amount when multiple items with different quantities are added, 
                      leading to potential revenue loss.
                    </p>
                  </div>

                  <div className="border rounded-lg p-4">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="font-semibold">BUG-2025-003: App Crashes During Background Switch</h3>
                      <div className="flex space-x-2">
                        <Badge variant="destructive">High Priority</Badge>
                        <Badge className="bg-red-100 text-red-800">Critical</Badge>
                      </div>
                    </div>
                    <p className="text-sm text-gray-600 mb-2">
                      <strong>Environment:</strong> Samsung Galaxy S22, Android 13
                    </p>
                    <p className="text-sm text-gray-700">
                      Banking mobile application crashes when user switches to background during an active fund transfer process.
                    </p>
                  </div>
                </div>
                
                <div className="mt-6 text-center">
                  <Button variant="outline">
                    <ExternalLink className="w-4 h-4 mr-2" />
                    View Complete Bug Reports
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Contact Tab */}
          <TabsContent value="contact" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Mail className="w-5 h-5 mr-2" />
                    Get In Touch
                  </CardTitle>
                  <CardDescription>
                    I'm always interested in new opportunities and collaborations
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <Mail className="w-5 h-5 text-blue-600" />
                    <span>boussadmoumouh2@gmail.com</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Phone className="w-5 h-5 text-blue-600" />
                    <span>(646) 500-3067</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <MapPin className="w-5 h-5 text-blue-600" />
                    <span>Staten Island, NY 10305</span>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Professional Summary</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 text-sm text-gray-700">
                    <li className="flex items-start">
                      <CheckCircle className="w-4 h-4 text-green-600 mr-2 mt-0.5 flex-shrink-0" />
                      5 months of hands-on QA experience
                    </li>
                    <li className="flex items-start">
                      <CheckCircle className="w-4 h-4 text-green-600 mr-2 mt-0.5 flex-shrink-0" />
                      Expertise in web and mobile testing
                    </li>
                    <li className="flex items-start">
                      <CheckCircle className="w-4 h-4 text-green-600 mr-2 mt-0.5 flex-shrink-0" />
                      Proficient in Agile methodologies
                    </li>
                    <li className="flex items-start">
                      <CheckCircle className="w-4 h-4 text-green-600 mr-2 mt-0.5 flex-shrink-0" />
                      Strong analytical and problem-solving skills
                    </li>
                    <li className="flex items-start">
                      <CheckCircle className="w-4 h-4 text-green-600 mr-2 mt-0.5 flex-shrink-0" />
                      Experience with JIRA, TestRail, and testing tools
                    </li>
                  </ul>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t mt-12">
        <div className="max-w-6xl mx-auto px-6 py-6">
          <div className="text-center text-gray-600">
            <p>&copy; 2025 Mohamed Boussad. All rights reserved.</p>
            <p className="text-sm mt-1">Software QA Engineer • Web & Mobile Testing Specialist</p>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App

