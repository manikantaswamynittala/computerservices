import React from 'react';
import { Calendar, User, ArrowRight, Clock, Tag } from 'lucide-react';

const BlogPage: React.FC = () => {
  const blogPosts = [
    {
      id: 1,
      title: "10 Signs Your Computer Needs Professional Repair",
      excerpt: "Learn to identify the warning signs that indicate your computer needs professional attention before it's too late.",
      image: "https://images.pexels.com/photos/4792728/pexels-photo-4792728.jpeg?auto=compress&cs=tinysrgb&w=600",
      author: "John Smith",
      date: "2025-01-15",
      readTime: "5 min read",
      category: "Computer Repair",
      tags: ["Repair", "Maintenance", "Tips"]
    },
    {
      id: 2,
      title: "How to Protect Your Data: Backup Strategies That Work",
      excerpt: "Discover effective backup strategies to protect your valuable data from loss, corruption, and cyber threats.",
      image: "https://images.pexels.com/photos/9242928/pexels-photo-9242928.jpeg",
      author: "Sarah Johnson",
      date: "2025-01-12",
      readTime: "7 min read",
      category: "Data Security",
      tags: ["Backup", "Security", "Data Protection"]
    },
    {
      id: 3,
      title: "Laptop vs Desktop: Which is Right for Your Needs?",
      excerpt: "Compare the pros and cons of laptops and desktops to make an informed decision for your computing needs.",
      image: "https://images.pexels.com/photos/4158/apple-iphone-smartphone-desk.jpg?auto=compress&cs=tinysrgb&w=600",
      author: "Mike Chen",
      date: "2025-01-10",
      readTime: "6 min read",
      category: "Buying Guide",
      tags: ["Laptop", "Desktop", "Buying Guide"]
    },
    {
      id: 4,
      title: "Common Virus Symptoms and How to Remove Them",
      excerpt: "Identify virus infections early and learn effective removal techniques to keep your computer secure.",
      image: "https://images.pexels.com/photos/60504/security-protection-anti-virus-software-60504.jpeg?auto=compress&cs=tinysrgb&w=600",
      author: "Emily Davis",
      date: "2025-01-08",
      readTime: "8 min read",
      category: "Security",
      tags: ["Virus", "Security", "Malware"]
    },
    {
      id: 5,
      title: "Upgrading Your Computer: What You Need to Know",
      excerpt: "Learn about the most effective computer upgrades that can boost performance without breaking the bank.",
      image: "https://images.pexels.com/photos/2582937/pexels-photo-2582937.jpeg?auto=compress&cs=tinysrgb&w=600",
      author: "John Smith",
      date: "2025-01-05",
      readTime: "9 min read",
      category: "Hardware",
      tags: ["Upgrade", "Hardware", "Performance"]
    },
    {
      id: 6,
      title: "Network Troubleshooting: Fixing Common Connectivity Issues",
      excerpt: "Step-by-step guide to diagnosing and fixing the most common network and internet connectivity problems.",
      image: "https://images.pexels.com/photos/4218883/pexels-photo-4218883.jpeg?auto=compress&cs=tinysrgb&w=600",
      author: "Sarah Johnson",
      date: "2025-01-03",
      readTime: "6 min read",
      category: "Networking",
      tags: ["Network", "Troubleshooting", "Internet"]
    }
  ];

  const categories = [
    "All Posts",
    "Computer Repair",
    "Data Security",
    "Hardware",
    "Software",
    "Networking",
    "Buying Guide"
  ];

  const [selectedCategory, setSelectedCategory] = React.useState("All Posts");

  const filteredPosts = selectedCategory === "All Posts" 
    ? blogPosts 
    : blogPosts.filter(post => post.category === selectedCategory);

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="bg-[#568F87] text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold mb-6">Tech Tips & Insights</h1>
          <p className="text-xl text-blue-100 max-w-3xl mx-auto">
            Stay informed with the latest computer repair tips, technology insights, and expert advice from our team
          </p>
        </div>
      </section>

      {/* Categories Filter */}
      <section className="py-8 bg-white border-b">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap gap-4 justify-center">
            {categories.map((category, index) => (
              <button
                key={index}
                onClick={() => setSelectedCategory(category)}
                className={`px-6 py-2 rounded-full transition-colors ${
                  selectedCategory === category
                    ? 'bg-[#FF8040] text-white'
                    : 'bg-[#E9E9E9] text-gray-700 hover:bg-[#FF8040] hover:text-white'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Post */}
      <section className="py-20 bg-[#E9E9E9]">
        <div className="container mx-auto px-4">
          <div className="bg-white rounded-xl shadow-lg overflow-hidden">
            <div className="grid lg:grid-cols-2 gap-0">
              <div className="relative">
                <img 
                  src={blogPosts[0].image} 
                  alt={blogPosts[0].title}
                  className="w-full h-full object-cover min-h-[300px]"
                />
                <div className="absolute top-4 left-4">
                  <span className="bg-[#FF8040] text-white px-3 py-1 rounded-full text-sm font-semibold">
                    Featured
                  </span>
                </div>
              </div>
              <div className="p-8 lg:p-12 flex flex-col justify-center">
                <div className="flex items-center space-x-4 text-sm text-gray-600 mb-4">
                  <span className="bg-[#E9E9E9] px-3 py-1 rounded-full">{blogPosts[0].category}</span>
                  <div className="flex items-center">
                    <Calendar className="w-4 h-4 mr-1" />
                    {new Date(blogPosts[0].date).toLocaleDateString()}
                  </div>
                  <div className="flex items-center">
                    <Clock className="w-4 h-4 mr-1" />
                    {blogPosts[0].readTime}
                  </div>
                </div>
                <h2 className="text-3xl font-bold text-[#001BB7] mb-4">{blogPosts[0].title}</h2>
                <p className="text-gray-600 mb-6 leading-relaxed">{blogPosts[0].excerpt}</p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <User className="w-5 h-5 text-gray-400 mr-2" />
                    <span className="text-gray-600">{blogPosts[0].author}</span>
                  </div>
                  <button className="bg-[#0046FF] text-white px-6 py-3 rounded-lg hover:bg-[#001BB7] transition-colors flex items-center group">
                    Read More
                    <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Blog Posts Grid */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-[#001BB7] mb-4">Latest Articles</h2>
            <p className="text-xl text-gray-600">
              {selectedCategory === "All Posts" ? "All our latest posts" : `Posts in ${selectedCategory}`}
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredPosts.slice(1).map((post) => (
              <article key={post.id} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow group">
                <div className="relative">
                  <img 
                    src={post.image} 
                    alt={post.title}
                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="bg-[#0046FF] text-white px-3 py-1 rounded-full text-sm font-semibold">
                      {post.category}
                    </span>
                  </div>
                </div>
                
                <div className="p-6">
                  <div className="flex items-center space-x-4 text-sm text-gray-600 mb-3">
                    <div className="flex items-center">
                      <Calendar className="w-4 h-4 mr-1" />
                      {new Date(post.date).toLocaleDateString()}
                    </div>
                    <div className="flex items-center">
                      <Clock className="w-4 h-4 mr-1" />
                      {post.readTime}
                    </div>
                  </div>
                  
                  <h3 className="text-xl font-bold text-[#001BB7] mb-3 group-hover:text-[#0046FF] transition-colors">
                    {post.title}
                  </h3>
                  
                  <p className="text-gray-600 mb-4 leading-relaxed">{post.excerpt}</p>
                  
                  <div className="flex flex-wrap gap-2 mb-4">
                    {post.tags.map((tag, tagIndex) => (
                      <span key={tagIndex} className="flex items-center text-xs text-gray-500 bg-[#E9E9E9] px-2 py-1 rounded">
                        <Tag className="w-3 h-3 mr-1" />
                        {tag}
                      </span>
                    ))}
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center">
                      <User className="w-4 h-4 text-gray-400 mr-2" />
                      <span className="text-gray-600 text-sm">{post.author}</span>
                    </div>
                    <button className="text-[#FF8040] hover:text-[#e6723a] font-semibold flex items-center group">
                      Read More
                      <ArrowRight className="ml-1 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Signup */}
      <section className="py-20 bg-[#568F87] text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-6">Stay Updated</h2>
          <p className="text-xl mb-8 text-blue-100 max-w-2xl mx-auto">
            Subscribe to our newsletter for the latest tech tips, repair guides, and industry insights
          </p>
          <div className="max-w-md mx-auto flex gap-4">
            <input 
              type="email" 
              placeholder="Enter your email"
              className="flex-1 px-4 py-3 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-[#FF8040]"
            />
            <button className="bg-[#FF8040] text-white px-6 py-3 rounded-lg hover:bg-[#e6723a] transition-colors">
              Subscribe
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default BlogPage;