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
                <Zap className="h-8 w-8 text-primary-700 transition-transform duration-normal group-hover:scale-110" />
                <div className="absolute inset-0 bg-primary-400/20 blur-xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-normal" />
              </div>
              <span className="text-xl font-semibold text-gray-cool-900">SolarVolt Pro</span>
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
                Premium Solar Inverter Solutions
              </h2>
              <p className="text-body-lg text-gray-cool-600 max-w-2xl mx-auto">
                Industry-leading inverters engineered for maximum performance and reliability
              </p>
            </div>
          </ScrollReveal>
        </div>

        {/* Full-Screen Scroll Gallery - starts immediately, no spacing */}
        <ScrollGallery
          items={[
            {
              image: "https://images.unsplash.com/photo-1509391366360-2e959784a276?w=2000&q=90",
              title: "Hybrid Inverter Pro 10kW",
              description: "Seamlessly manage solar, grid, and battery power with 98.5% efficiency and smart grid integration"
            },
            {
              image: "https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?w=2000&q=90",
              title: "String Inverter Elite Series",
              description: "Commercial-grade performance for large installations. Up to 150kW capacity with MPPT optimization"
            },
            {
              image: "https://images.unsplash.com/photo-1559302504-64aae6ca6b6d?w=2000&q=90",
              title: "Microinverter Smart Array",
              description: "Panel-level optimization and monitoring. Maximize energy harvest even with partial shading"
            },
            {
              image: "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=2000&q=90",
              title: "Off-Grid Inverter System",
              description: "Complete energy independence with pure sine wave output and integrated battery management"
            },
            {
              image: "https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?w=2000&q=90",
              title: "Smart Grid-Tie Solutions",
              description: "Advanced monitoring, remote diagnostics, and AI-powered energy optimization for maximum ROI"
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
                src="https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2069&q=80"
                alt="Professional solar inverter installation by certified technicians"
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
                <span className="text-sm font-medium text-primary-700">Expert Installation</span>
              </div>
              <h2 className="text-h1 font-bold text-gray-cool-900 mb-6">
                Precision Inverter Installation
                <br />
                <span className="text-primary-700">Every Time</span>
              </h2>
              <p className="text-body-lg text-gray-cool-600 mb-8 leading-relaxed">
                Our certified solar technicians deliver flawless inverter installations optimized
                for peak performance. From site assessment to grid connection, we ensure maximum efficiency.
              </p>

              <div className="space-y-4 mb-8">
                {[
                  'Licensed solar inverter specialists',
                  'Complete permit & interconnection handling',
                  'System commissioning & performance testing',
                  'Real-time monitoring & diagnostics',
                  '15-year comprehensive warranty'
                ].map((feature, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <Check className="h-5 w-5 text-primary-600 flex-shrink-0" />
                    <span className="text-body text-gray-cool-700">{feature}</span>
                  </div>
                ))}
              </div>

              <Link href="/register">
                <Button size="lg" className="bg-primary-700 hover:bg-primary-800 text-white shadow-lg shadow-primary-500/25 hover:shadow-xl transition-all duration-normal hover:scale-105">
                  Get Free Quote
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
                Complete Solar Inverter Solutions
              </h2>
              <p className="text-body-lg text-gray-cool-600 max-w-2xl mx-auto">
                From design to installation to ongoing support - your complete inverter ecosystem
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: Zap,
                title: 'Smart Inverter Systems',
                description: 'Next-generation inverters with AI-powered MPPT, hybrid capabilities, and seamless battery integration for maximum energy harvest.',
                image: "https://images.unsplash.com/photo-1509391366360-2e959784a276?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"
              },
              {
                icon: Calculator,
                title: 'Inverter Sizing Calculator',
                description: 'Intelligent system builder that calculates optimal inverter capacity, configuration, and battery pairing based on your energy profile.',
                image: "https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"
              },
              {
                icon: Shield,
                title: 'Lifetime Support Package',
                description: 'Professional installation, extended warranties, remote monitoring, predictive maintenance, and rapid-response service for peace of mind.',
                image: "https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"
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
              src="https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80"
              alt="Solar inverter technology and renewable energy systems"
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
              Ready to Maximize Your Solar Investment?
            </h2>
            <p className="text-body-lg text-white/90 mb-10 max-w-2xl mx-auto">
              Join over 50,000 satisfied customers who've unlocked superior solar performance with our premium inverters.
              Get expert consultation and a customized quote in 24 hours.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/register">
                <Button
                  size="lg"
                  className="h-14 px-8 text-body-lg font-medium bg-white text-primary-700 hover:bg-gray-warm-50 shadow-xl hover:shadow-2xl transition-all duration-normal hover:scale-105"
                >
                  Get Free Consultation
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <Link href="#calculator">
                <Button
                  size="lg"
                  variant="outline"
                  className="h-14 px-8 text-body-lg font-medium border-2 border-white/30 text-white hover:bg-white/10 hover:border-white/50 transition-all duration-normal backdrop-blur-sm bg-white/5"
                >
                  Size Your Inverter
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
                <Zap className="h-6 w-6 text-primary-400" />
                <span className="text-lg font-semibold">SolarVolt Pro</span>
              </div>
              <p className="text-body-sm text-gray-cool-400 leading-relaxed">
                Premium solar inverter manufacturer delivering industry-leading efficiency,
                reliability, and performance for residential, commercial, and utility-scale installations.
              </p>
            </div>

            <div>
              <h4 className="text-body font-semibold mb-4">Products</h4>
              <ul className="space-y-3 text-body-sm text-gray-cool-400">
                <li><Link href="#products" className="hover:text-white transition-colors duration-fast">Hybrid Inverters</Link></li>
                <li><Link href="#products" className="hover:text-white transition-colors duration-fast">String Inverters</Link></li>
                <li><Link href="#products" className="hover:text-white transition-colors duration-fast">Microinverters</Link></li>
                <li><Link href="#products" className="hover:text-white transition-colors duration-fast">Off-Grid Systems</Link></li>
              </ul>
            </div>
            
            <div>
              <h4 className="text-body font-semibold mb-4">Services</h4>
              <ul className="space-y-3 text-body-sm text-gray-cool-400">
                <li><Link href="#solutions" className="hover:text-white transition-colors duration-fast">Inverter Sizing</Link></li>
                <li><Link href="#solutions" className="hover:text-white transition-colors duration-fast">Professional Installation</Link></li>
                <li><Link href="#solutions" className="hover:text-white transition-colors duration-fast">Remote Monitoring</Link></li>
                <li><Link href="#solutions" className="hover:text-white transition-colors duration-fast">Extended Warranties</Link></li>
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
              &copy; {new Date().getFullYear()} SolarVolt Pro. All rights reserved.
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
