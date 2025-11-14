'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { Button } from '@/components/ui/button'
import { Battery, Zap, Shield, Calculator, ArrowRight, Check, Play, ChevronDown, Menu, X } from 'lucide-react'
import { ScrollReveal, Parallax, ScrollScale, TextReveal, ScrollProgress } from '@/components/ScrollAnimations'
import { motion, useScroll, useTransform } from 'framer-motion'
import HeroSection from '@/components/HeroSection'
import { ScrollGallery } from '@/components/ScrollGallery'

export default function HomePage() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const heroRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <div className="min-h-screen bg-white">
      {/* Scroll Progress Bar */}
      <ScrollProgress />

      {/* Sticky Navigation */}
      <nav
        className={`fixed top-0 left-0 right-0 z-[90] transition-all duration-slow ${
          isScrolled
            ? 'bg-white/80 backdrop-blur-xl shadow-sm border-b border-gray-cool-200'
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <Link href="/" className="flex items-center space-x-3 group">
              <div className="relative">
                <Battery className="h-8 w-8 text-primary-700 transition-transform duration-normal group-hover:scale-110" />
                <div className="absolute inset-0 bg-primary-400/20 blur-xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-normal" />
              </div>
              <span className="text-xl font-semibold text-gray-cool-900">EnergyPlatform</span>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-10">
              <Link href="#products" className="text-body text-gray-cool-600 hover:text-gray-cool-900 transition-colors duration-fast">
                Products
              </Link>
              <Link href="#solutions" className="text-body text-gray-cool-600 hover:text-gray-cool-900 transition-colors duration-fast">
                Solutions
              </Link>
              <Link href="#calculator" className="text-body text-gray-cool-600 hover:text-gray-cool-900 transition-colors duration-fast">
                Calculator
              </Link>
              <Link href="#about" className="text-body text-gray-cool-600 hover:text-gray-cool-900 transition-colors duration-fast">
                About
              </Link>
            </div>

            {/* CTA Buttons */}
            <div className="flex items-center space-x-4">
              <Link href="/login">
                <Button variant="ghost" className="hidden sm:flex">
                  Sign In
                </Button>
              </Link>
              <Link href="/register">
                <Button className="bg-primary-700 hover:bg-primary-800 text-white shadow-lg shadow-primary-500/25 hover:shadow-xl hover:shadow-primary-500/30 transition-all duration-normal hover:scale-105">
                  Get Started
                </Button>
              </Link>
              <button
                className="md:hidden p-2 text-gray-cool-600"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              >
                {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Immersive Hero Section with Background Image */}
      <HeroSection />

      {/* Immersive Product Gallery Section */}
      <section id="products" className="relative bg-white" style={{ paddingTop: 0, marginTop: 0 }}>
        {/* Header - positioned absolutely so gallery can start immediately */}
        <div className="absolute top-0 left-0 right-0 max-w-7xl mx-auto px-6 lg:px-8 pt-section-lg pb-0 z-30 pointer-events-none">
          <ScrollReveal>
            <div className="text-center mb-0">
              <h2 className="text-h1 font-bold text-gray-cool-900 mb-4">
                Premium Energy Solutions
              </h2>
              <p className="text-body-lg text-gray-cool-600 max-w-2xl mx-auto">
                Discover our range of cutting-edge energy storage systems
              </p>
            </div>
          </ScrollReveal>
        </div>

        {/* Full-Screen Scroll Gallery - starts immediately, no spacing */}
        <ScrollGallery
          items={[
            {
              image: "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=2000&q=90",
              title: "PowerVault Pro 10kWh",
              description: "Residential Energy Storage System"
            },
            {
              image: "https://images.unsplash.com/photo-1621905252507-b35492cc74b4?w=2000&q=90",
              title: "Commercial Battery Array",
              description: "Scalable solutions for businesses"
            },
            {
              image: "https://images.unsplash.com/photo-1509391366360-2e959784a276?w=2000&q=90",
              title: "Solar Panel Integration",
              description: "Seamless renewable energy systems"
            },
            {
              image: "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=2000&q=90",
              title: "Grid-Scale Storage",
              description: "Utility-grade energy solutions"
            },
            {
              image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=2000&q=90",
              title: "Smart Inverter Technology",
              description: "Advanced power management systems"
            }
          ]}
        />
      </section>

      {/* Immersive Feature Section with Split Image */}
      <section className="relative py-section-xl overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-2 min-h-[600px]">
          {/* Image Side with Parallax */}
          <Parallax speed={0.3}>
            <div className="relative order-2 lg:order-1 h-full min-h-[600px]">
              <Image
                src="https://images.unsplash.com/photo-1621905252507-b35492cc74b4?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2069&q=80"
                alt="Professional energy storage system installation"
                fill
                className="object-cover"
                quality={90}
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent" />
            </div>
          </Parallax>

          {/* Content Side */}
          <ScrollReveal delay={0.2}>
            <div className="flex items-center p-12 lg:p-16 bg-white order-1 lg:order-2">
            <div>
              <div className="inline-flex items-center space-x-2 px-4 py-2 rounded-full bg-primary-100 border border-primary-200 mb-6">
                <span className="text-sm font-medium text-primary-700">Complete Service</span>
              </div>
              <h2 className="text-h1 font-bold text-gray-cool-900 mb-6">
                Professional Installation
                <br />
                <span className="text-primary-700">Done Right</span>
              </h2>
              <p className="text-body-lg text-gray-cool-600 mb-8 leading-relaxed">
                Our certified installers ensure your energy storage system is installed 
                correctly and safely. We handle everything from permits to final inspection.
              </p>
              
              <div className="space-y-4 mb-8">
                {[
                  'Certified professional installers',
                  'Full permit handling',
                  'System testing & commissioning',
                  '24/7 monitoring support',
                  '10-year installation warranty'
                ].map((feature, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <Check className="h-5 w-5 text-primary-600 flex-shrink-0" />
                    <span className="text-body text-gray-cool-700">{feature}</span>
                  </div>
                ))}
              </div>

              <Link href="/register">
                <Button size="lg" className="bg-primary-700 hover:bg-primary-800 text-white shadow-lg shadow-primary-500/25 hover:shadow-xl transition-all duration-normal hover:scale-105">
                  Schedule Installation
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
            </div>
          </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Features Section with Images */}
      <section id="solutions" className="py-section-xl bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center mb-20">
              <h2 className="text-h1 font-bold text-gray-cool-900 mb-4">
                Complete Energy Solutions
              </h2>
              <p className="text-body-lg text-gray-cool-600 max-w-2xl mx-auto">
                Everything you need for energy independence in one integrated platform
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: Battery,
                title: 'Premium Battery Systems',
                description: 'High-quality lithium battery solutions for residential, commercial, and grid-scale applications with advanced BMS technology.',
                image: "https://images.unsplash.com/photo-1621905252507-b35492cc74b4?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"
              },
              {
                icon: Calculator,
                title: 'System Builder',
                description: 'Interactive calculator to determine optimal inverter size, battery capacity, and solar panels for your specific energy needs.',
                image: "https://images.unsplash.com/photo-1509391366360-2e959784a276?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"
              },
              {
                icon: Shield,
                title: 'Complete Service',
                description: 'Installation, financing, insurance, and after-sales support all in one integrated platform. We handle everything.',
                image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"
              }
            ].map((feature, index) => (
              <ScrollReveal key={index} delay={index * 0.1} direction="up">
                <div className="group relative overflow-hidden rounded-2xl bg-white border border-gray-cool-200 hover:border-primary-300 hover:shadow-xl transition-all duration-slow hover:-translate-y-2">
                {/* Image Header */}
                <div className="relative h-48 overflow-hidden">
                  <Image
                    src={feature.image}
                    alt={feature.title}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-slow"
                    quality={85}
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-b from-black/20 to-transparent" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <feature.icon className="h-32 w-32 text-white opacity-30 group-hover:scale-110 transition-transform duration-slow" />
                  </div>
                </div>
                
                {/* Content */}
                <div className="p-8">
                  <h3 className="text-h4 font-semibold text-gray-cool-900 mb-3">
                    {feature.title}
                  </h3>
                  <p className="text-body text-gray-cool-600 leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Full-Width Immersive CTA Section */}
      <section className="relative py-section-2xl overflow-hidden">
        {/* Background Image */}
        <Parallax speed={0.2}>
          <div className="absolute inset-0">
            <Image
              src="https://images.unsplash.com/photo-1621905251189-08b45d6a269e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80"
              alt="Energy storage system background"
              fill
              className="object-cover"
              quality={90}
              sizes="100vw"
            />
            <div className="absolute inset-0 bg-gradient-to-br from-primary-900/80 via-primary-800/70 to-gray-cool-900/80" />
            <div className="absolute inset-0 bg-black/40" />
          </div>
        </Parallax>

        <ScrollReveal delay={0.2}>
          <div className="relative max-w-4xl mx-auto px-6 lg:px-8 text-center">
            <h2 className="text-h1 font-bold text-white mb-6">
              Ready to Start Your Energy Journey?
            </h2>
            <p className="text-body-lg text-white/90 mb-10 max-w-2xl mx-auto">
              Join thousands of customers who have achieved energy independence. 
              Get your free quote today and discover how much you can save.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/register">
                <Button
                  size="lg"
                  className="h-14 px-8 text-body-lg font-medium bg-white text-primary-700 hover:bg-gray-warm-50 shadow-xl hover:shadow-2xl transition-all duration-normal hover:scale-105"
                >
                  Get Your Free Quote
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <Link href="#calculator">
                <Button
                  size="lg"
                  variant="outline"
                  className="h-14 px-8 text-body-lg font-medium border-2 border-white/30 text-white hover:bg-white/10 hover:border-white/50 transition-all duration-normal backdrop-blur-sm bg-white/5"
                >
                  Calculate Savings
                </Button>
              </Link>
            </div>
          </div>
        </ScrollReveal>
      </section>

      {/* Footer */}
      <footer className="bg-gray-cool-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
            <div>
              <div className="flex items-center space-x-3 mb-6">
                <Battery className="h-6 w-6 text-primary-400" />
                <span className="text-lg font-semibold">EnergyPlatform</span>
              </div>
              <p className="text-body-sm text-gray-cool-400 leading-relaxed">
                Leading provider of alternative energy storage solutions for residential, 
                commercial, and grid-scale applications.
              </p>
            </div>
            
            <div>
              <h4 className="text-body font-semibold mb-4">Products</h4>
              <ul className="space-y-3 text-body-sm text-gray-cool-400">
                <li><Link href="#products" className="hover:text-white transition-colors duration-fast">Residential Systems</Link></li>
                <li><Link href="#products" className="hover:text-white transition-colors duration-fast">Commercial Solutions</Link></li>
                <li><Link href="#products" className="hover:text-white transition-colors duration-fast">Grid-Scale Storage</Link></li>
                <li><Link href="#products" className="hover:text-white transition-colors duration-fast">Accessories</Link></li>
              </ul>
            </div>
            
            <div>
              <h4 className="text-body font-semibold mb-4">Services</h4>
              <ul className="space-y-3 text-body-sm text-gray-cool-400">
                <li><Link href="#solutions" className="hover:text-white transition-colors duration-fast">System Design</Link></li>
                <li><Link href="#solutions" className="hover:text-white transition-colors duration-fast">Installation</Link></li>
                <li><Link href="#solutions" className="hover:text-white transition-colors duration-fast">Financing</Link></li>
                <li><Link href="#solutions" className="hover:text-white transition-colors duration-fast">Insurance</Link></li>
              </ul>
            </div>
            
            <div>
              <h4 className="text-body font-semibold mb-4">Support</h4>
              <ul className="space-y-3 text-body-sm text-gray-cool-400">
                <li><Link href="/login" className="hover:text-white transition-colors duration-fast">Customer Portal</Link></li>
                <li><Link href="#about" className="hover:text-white transition-colors duration-fast">Documentation</Link></li>
                <li><Link href="#about" className="hover:text-white transition-colors duration-fast">Contact Us</Link></li>
                <li><Link href="#about" className="hover:text-white transition-colors duration-fast">Warranty</Link></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-gray-cool-800 pt-8 flex flex-col md:flex-row items-center justify-between">
            <p className="text-body-sm text-gray-cool-400 mb-4 md:mb-0">
              &copy; {new Date().getFullYear()} EnergyPlatform. All rights reserved.
            </p>
            <div className="flex items-center space-x-6">
              <Link href="#about" className="text-body-sm text-gray-cool-400 hover:text-white transition-colors duration-fast">
                Privacy Policy
              </Link>
              <Link href="#about" className="text-body-sm text-gray-cool-400 hover:text-white transition-colors duration-fast">
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
