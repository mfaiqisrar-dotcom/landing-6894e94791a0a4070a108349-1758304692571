import React from 'react';

function LandingPage() {
  return (
    <div dangerouslySetInnerHTML={{ __html: `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Leadership Launchpad - Elevating Startups to Scale-Ups</title>
    <script src="https://cdn.tailwindcss.com"></script>
    <link href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css" rel="stylesheet">
</head>
<body class="bg-gray-50">
    <!-- Navigation -->
    <nav class="bg-white shadow-sm border-b">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div class="flex justify-between h-16">
                <div class="flex items-center">
                    <div class="flex-shrink-0">
                        <h1 class="text-xl font-bold text-blue-600">Leadership Launchpad</h1>
                    </div>
                </div>
                <div class="flex items-center space-x-4">
                    <a href="#features" class="text-gray-500 hover:text-gray-900">Features</a>
                    <a href="#pricing" class="text-gray-500 hover:text-gray-900">Pricing</a>
                    <button class="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700">
                        Build Your Team Now
                    </button>
                </div>
            </div>
        </div>
    </nav>

    <!-- Hero Section -->
    <section class="bg-gradient-to-r from-blue-600 to-purple-600 text-white">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
            <div class="text-center">
                <h1 class="text-4xl md:text-6xl font-bold mb-6">
                    Transform Your Startup into a Scale-Up with the Right Leadership Team
                </h1>
                <p class="text-xl md:text-2xl mb-8 text-blue-100">
                    Our expert advisory service helps you identify, recruit, and onboard top-tier executives to drive your startup's growth.
                </p>
                <button class="bg-white text-blue-600 px-8 py-4 rounded-lg text-lg font-semibold hover:bg-gray-100 transition duration-300">
                    Build Your Team Now
                </button>
            </div>
        </div>
    </section>

    <!-- Features Section -->
    <section id="features" class="py-20">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div class="text-center mb-16">
                <h2 class="text-3xl font-bold text-gray-900 mb-4">Key Features</h2>
                <p class="text-lg text-gray-600">Everything you need to succeed</p>
            </div>
            <div class="grid md:grid-cols-3 gap-8">
                
                <div class="text-center p-6 bg-white rounded-lg shadow-sm border">
                    <div class="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                        <i class="fas fa-rocket text-blue-600"></i>
                    </div>
                    <h3 class="text-lg font-semibold mb-2">Leadership Needs Assessment</h3>
                    <p class="text-gray-600">A comprehensive evaluation of your startup's current leadership structure and future needs.</p>
                </div>
                
                <div class="text-center p-6 bg-white rounded-lg shadow-sm border">
                    <div class="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                        <i class="fas fa-rocket text-blue-600"></i>
                    </div>
                    <h3 class="text-lg font-semibold mb-2">Executive Search and Vetting</h3>
                    <p class="text-gray-600">A meticulous search and screening process to attract the best talent for your executive team.</p>
                </div>
                
                <div class="text-center p-6 bg-white rounded-lg shadow-sm border">
                    <div class="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                        <i class="fas fa-rocket text-blue-600"></i>
                    </div>
                    <h3 class="text-lg font-semibold mb-2">Onboarding Support</h3>
                    <p class="text-gray-600">Full support in integrating new executives into your startup with a 90-day transition plan.</p>
                </div>
                
            </div>
        </div>
    </section>

    <!-- Problem/Solution Section -->
    <section class="bg-gray-100 py-20">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div class="grid md:grid-cols-2 gap-12 items-center">
                <div>
                    <h2 class="text-3xl font-bold text-gray-900 mb-6">The Problem</h2>
                    <div class="space-y-4">
                        
                        <div class="flex items-start">
                            <div class="w-2 h-2 bg-red-500 rounded-full mt-2 mr-3"></div>
                            <p class="text-gray-700">Struggling to assemble an effective leadership team for your scaling startup.</p>
                        </div>
                        
                        <div class="flex items-start">
                            <div class="w-2 h-2 bg-red-500 rounded-full mt-2 mr-3"></div>
                            <p class="text-gray-700">Difficulty attracting and evaluating quality executive candidates.</p>
                        </div>
                        
                        <div class="flex items-start">
                            <div class="w-2 h-2 bg-red-500 rounded-full mt-2 mr-3"></div>
                            <p class="text-gray-700">Challenges in onboarding and integrating new executives into your startup.</p>
                        </div>
                        
                    </div>
                </div>
                <div>
                    <h2 class="text-3xl font-bold text-gray-900 mb-6">Our Solution</h2>
                    <div class="space-y-4">
                        
                        <div class="flex items-start">
                            <div class="w-2 h-2 bg-green-500 rounded-full mt-2 mr-3"></div>
                            <p class="text-gray-700">A high-performing leadership team tailored to your startup's growth needs.</p>
                        </div>
                        
                        <div class="flex items-start">
                            <div class="w-2 h-2 bg-green-500 rounded-full mt-2 mr-3"></div>
                            <p class="text-gray-700">A smooth transition as your startup scales, minimizing disruption and maximizing productivity.</p>
                        </div>
                        
                        <div class="flex items-start">
                            <div class="w-2 h-2 bg-green-500 rounded-full mt-2 mr-3"></div>
                            <p class="text-gray-700">A solid foundation for your startup's future success, built on strong leadership.</p>
                        </div>
                        
                    </div>
                </div>
            </div>
        </div>
    </section>

    <!-- Founder Message -->
    <section class="py-20">
        <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <div class="bg-white p-8 rounded-xl shadow-lg">
                <img src="https://via.placeholder.com/100x100" alt="Founder" class="w-20 h-20 rounded-full mx-auto mb-4">
                <blockquote class="text-lg text-gray-700 italic mb-4">
                    "At Leadership Launchpad, we understand the unique challenges that come with scaling a startup. Our mission is to provide you with the tools, expertise, and support you need to build a strong leadership team - the cornerstone of any successful scale-up. Let's transition your startup to the next level, together."
                </blockquote>
                <p class="text-gray-600">- Founder, Leadership Launchpad</p>
            </div>
        </div>
    </section>

    <!-- CTA Section -->
    <section class="bg-blue-600 text-white py-20">
        <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 class="text-3xl font-bold mb-4">Ready to Get Started?</h2>
            <p class="text-xl mb-8 text-blue-100">Join thousands of satisfied customers</p>
            <button class="bg-white text-blue-600 px-8 py-4 rounded-lg text-lg font-semibold hover:bg-gray-100 transition duration-300">
                Build Your Team Now
            </button>
        </div>
    </section>

    <!-- Footer -->
    <footer class="bg-gray-900 text-white py-12">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <p>&copy; 2024 Leadership Launchpad. All rights reserved.</p>
        </div>
    </footer>
</body>
</html>` }} />
  );
}

export default LandingPage;