'use client'

import React, { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'
import { MessageCircle, Shield, Truck, Users, Award, Factory, Fish, Mountain, Package, Store, ChevronRight, Phone, Mail, MapPin, Check, Zap, Globe, Clock, Star, AlertCircle, Wrench, Sun, ArrowRight, Menu, X, Instagram, Facebook, Twitter } from 'lucide-react'

export default function OrchidTerpalLanding() {
  const [showStickyWA, setShowStickyWA] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setShowStickyWA(window.scrollY > 300)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleWhatsAppClick = (message?: string) => {
    const text = message || 'Halo, saya ingin konsultasi tentang terpal Orchid.'
    window.open(`https://wa.me/628123456789?text=${encodeURIComponent(text)}`, '_blank')
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Sticky WhatsApp Button */}
      {showStickyWA && (
        <button
          onClick={() => handleWhatsAppClick()}
          className="fixed bottom-6 right-6 z-50 bg-red-600 text-white rounded-full p-4 shadow-2xl hover:bg-red-700 transition-all duration-300 animate-bounce border-2 border-white"
        >
          <MessageCircle className="w-6 h-6" />
        </button>
      )}

      {/* Modern Header/Navigation */}
      <header className="fixed top-0 w-full bg-white/95 backdrop-blur-md shadow-sm z-40 border-b border-gray-100">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-gradient-to-br from-red-600 to-red-700 rounded-lg flex items-center justify-center shadow-lg">
                <Shield className="w-6 h-6 text-white" />
              </div>
              <span className="text-xl font-bold text-black">Orchid Terpal</span>
            </div>
            
            <nav className="hidden md:flex items-center space-x-8">
              <a href="#beranda" className="text-gray-700 hover:text-red-600 transition font-medium">Beranda</a>
              <a href="#solusi" className="text-gray-700 hover:text-red-600 transition font-medium">Solusi</a>
              <a href="#segmentasi" className="text-gray-700 hover:text-red-600 transition font-medium">Segmen</a>
              <a href="#testimoni" className="text-gray-700 hover:text-red-600 transition font-medium">Testimoni</a>
              <a href="#kontak" className="text-gray-700 hover:text-red-600 transition font-medium">Kontak</a>
            </nav>

            <div className="hidden md:flex items-center space-x-4">
              <Button
                variant="outline"
                size="sm"
                className="border-red-600 text-red-600 hover:bg-red-600 hover:text-white"
              >
                <Phone className="w-4 h-4 mr-2" />
                0812-3456-7890
              </Button>
              <Button
                size="sm"
                onClick={() => handleWhatsAppClick()}
                className="bg-red-600 hover:bg-red-700 text-white shadow-lg"
              >
                <MessageCircle className="w-4 h-4 mr-2" />
                WhatsApp
              </Button>
            </div>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-lg hover:bg-gray-100"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-t border-gray-200 shadow-lg">
            <div className="px-4 py-3 space-y-3">
              <a href="#beranda" className="block py-2 text-gray-700 font-medium">Beranda</a>
              <a href="#solusi" className="block py-2 text-gray-700 font-medium">Solusi</a>
              <a href="#segmentasi" className="block py-2 text-gray-700 font-medium">Segmen</a>
              <a href="#testimoni" className="block py-2 text-gray-700 font-medium">Testimoni</a>
              <a href="#kontak" className="block py-2 text-gray-700 font-medium">Kontak</a>
              <div className="pt-3 border-t border-gray-200 space-y-2">
                <Button
                  variant="outline"
                  size="sm"
                  className="w-full border-red-600 text-red-600"
                >
                  <Phone className="w-4 h-4 mr-2" />
                  0812-3456-7890
                </Button>
                <Button
                  size="sm"
                  onClick={() => handleWhatsAppClick()}
                  className="w-full bg-red-600 hover:bg-red-700 text-white"
                >
                  <MessageCircle className="w-4 h-4 mr-2" />
                  WhatsApp
                </Button>
              </div>
            </div>
          </div>
        )}
      </header>

      {/* Hero Section dengan Pattern Background */}
      <section id="beranda" className="relative min-h-screen flex items-center bg-gradient-to-br from-black via-gray-900 to-black text-white overflow-hidden pt-16">
        {/* Modern Pattern Overlay */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0" style={{
            backgroundImage: `linear-gradient(45deg, #fff 1px, transparent 1px), linear-gradient(-45deg, #fff 1px, transparent 1px)`,
            backgroundSize: '60px 60px'
          }}></div>
        </div>
        
        {/* Background Image with Better Overlay */}
        <div className="absolute inset-0">
          <img 
            src="/terpal-hero.jpg" 
            alt="Terpal Heavy Duty" 
            className="w-full h-full object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-black/80"></div>
        </div>
        
        <div className="relative container mx-auto px-4 py-20">
          <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
            <div className="text-center lg:text-left">
              <div className="inline-flex items-center space-x-2 bg-red-600/20 backdrop-blur-sm border border-red-600/30 rounded-full px-4 py-2 mb-6">
                <Zap className="w-4 h-4 text-red-400" />
                <span className="text-red-400 text-sm font-semibold">Terpercaya Sejak 2001</span>
              </div>
              
              <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
                Terpal Paling<br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-400 to-red-600">Kuat</span> di Indonesia
              </h1>
              
              <p className="text-xl md:text-2xl mb-8 text-gray-300 leading-relaxed">
                Anti sobek, lentur, tahan panas matahari berkat teknologi Korea & UV protection
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-8">
                <Button
                  size="lg"
                  onClick={() => handleWhatsAppClick()}
                  className="bg-red-600 hover:bg-red-700 text-white px-8 py-4 text-lg font-semibold shadow-2xl transform hover:scale-105 transition-all duration-300 border border-red-500"
                >
                  <MessageCircle className="w-5 h-5 mr-2" />
                  Konsultasi via WhatsApp
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="border-white/30 text-white hover:bg-white hover:text-black backdrop-blur-sm"
                >
                  <Phone className="w-5 h-5 mr-2" />
                  Call Us
                </Button>
              </div>
              
              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-6 text-gray-300">
                <div className="flex items-center">
                  <Users className="w-5 h-5 mr-2 text-red-400" />
                  <span className="font-medium">10,000+ Pelanggan Puas</span>
                </div>
                <div className="flex items-center">
                  <Award className="w-5 h-5 mr-2 text-red-400" />
                  <span className="font-medium">Bergaransi 100%</span>
                </div>
              </div>

              {/* Enhanced Trust Indicators */}
              <div className="grid grid-cols-3 gap-4 mt-12 bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10">
                <div className="text-center">
                  <div className="text-3xl font-bold text-red-400">20+</div>
                  <div className="text-sm text-gray-400">Tahun Pengalaman</div>
                </div>
                <div className="text-center border-x border-white/10">
                  <div className="text-3xl font-bold text-red-400">50+</div>
                  <div className="text-sm text-gray-400">Tipe Produk</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-red-400">24/7</div>
                  <div className="text-sm text-gray-400">Support</div>
                </div>
              </div>
            </div>
            
            {/* Enhanced Hero Image */}
            <div className="relative">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-tr from-red-600/20 to-transparent rounded-2xl"></div>
                <img 
                  src="/terpal-hero.jpg" 
                  alt="Terpal Orchid Premium" 
                  className="rounded-2xl w-full h-96 object-cover shadow-2xl border border-white/10"
                />
              </div>
              {/* Floating Elements */}
              <div className="absolute -top-4 -right-4 bg-red-600 text-white rounded-full p-4 shadow-2xl border-2 border-white/20">
                <Zap className="w-6 h-6" />
              </div>
              <div className="absolute -bottom-4 -left-4 bg-white text-black rounded-full p-4 shadow-2xl">
                <Shield className="w-6 h-6" />
              </div>
              <div className="absolute top-1/2 -left-8 bg-white/10 backdrop-blur-sm rounded-lg px-3 py-2 border border-white/20">
                <span className="text-sm font-semibold">MADE IN KOREA</span>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2">
          <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center">
            <div className="w-1 h-3 bg-white/60 rounded-full mt-2 animate-bounce"></div>
          </div>
        </div>
      </section>

      {/* Enhanced Problem Awareness Section */}
      <section className="py-20 bg-gradient-to-b from-gray-50 to-white">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <Badge className="mb-4 bg-black text-white hover:bg-gray-800 px-4 py-2">
                <AlertCircle className="w-4 h-4 mr-2" />
                Masalah Umum
              </Badge>
              <h2 className="text-3xl md:text-4xl font-bold text-black mb-4">
                Apakah Anda Mengalami<br />
                <span className="text-red-600">Masalah Ini?</span>
              </h2>
              <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                Jangan biarkan masalah terpal menghambat produktivitas bisnis Anda
              </p>
            </div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
              <Card className="group hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border-0 bg-gradient-to-br from-white to-gray-50">
                <CardContent className="p-6 text-center">
                  <div className="w-16 h-16 bg-gradient-to-br from-red-500 to-red-600 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg group-hover:shadow-xl transition-shadow">
                    <Truck className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="font-semibold text-lg mb-2 text-black">Mudah Sobek</h3>
                  <p className="text-gray-600 text-sm">Saat angkut material berat?</p>
                </CardContent>
              </Card>
              
              <Card className="group hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border-0 bg-gradient-to-br from-white to-gray-50">
                <CardContent className="p-6 text-center">
                  <div className="w-16 h-16 bg-gradient-to-br from-red-500 to-red-600 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg group-hover:shadow-xl transition-shadow">
                    <Sun className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="font-semibold text-lg mb-2 text-black">Cepat Getas</h3>
                  <p className="text-gray-600 text-sm">Karena panas matahari?</p>
                </CardContent>
              </Card>
              
              <Card className="group hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border-0 bg-gradient-to-br from-white to-gray-50">
                <CardContent className="p-6 text-center">
                  <div className="w-16 h-16 bg-gradient-to-br from-red-500 to-red-600 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg group-hover:shadow-xl transition-shadow">
                    <Shield className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="font-semibold text-lg mb-2 text-black">Sering Bocor</h3>
                  <p className="text-gray-600 text-sm">Pas hujan deras?</p>
                </CardContent>
              </Card>
              
              <Card className="group hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border-0 bg-gradient-to-br from-white to-gray-50">
                <CardContent className="p-6 text-center">
                  <div className="w-16 h-16 bg-gradient-to-br from-red-500 to-red-600 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg group-hover:shadow-xl transition-shadow">
                    <Package className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="font-semibold text-lg mb-2 text-black">Ukuran Tidak Pas</h3>
                  <p className="text-gray-600 text-sm">Sering tidak sesuai?</p>
                </CardContent>
              </Card>
            </div>
            
            <div className="bg-gradient-to-r from-red-600 to-red-700 text-white rounded-2xl p-8 text-center shadow-2xl">
              <AlertCircle className="w-12 h-12 text-white/80 mx-auto mb-4" />
              <p className="text-xl font-semibold mb-2">
                Masalah-masalah ini bikin rugi waktu, tenaga, bahkan duit!
              </p>
              <p className="text-white/80">
                Solusi ada di genggaman Anda dengan Terpal Orchid
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Enhanced Solusi Section */}
      <section id="solusi" className="py-20 bg-gradient-to-br from-gray-50 to-white">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <Badge className="mb-4 bg-red-600 text-white hover:bg-red-700 px-4 py-2">
                <Check className="w-4 h-4 mr-2" />
                Solusi Kami
              </Badge>
              <h2 className="text-3xl md:text-4xl font-bold text-black mb-4">
                Terpal Orchid<br />
                <span className="text-red-600">Solusi Perfect</span>
              </h2>
              <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                Teknologi Korea dengan kualitas terbaik untuk segala kebutuhan
              </p>
            </div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
              <Card className="group hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border-0 bg-white">
                <CardContent className="p-6">
                  <div className="flex items-center mb-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-red-500 to-red-600 rounded-xl flex items-center justify-center mr-4 shadow-lg">
                      <Factory className="w-6 h-6 text-white" />
                    </div>
                    <h3 className="font-semibold text-lg text-black">Teknologi Korea</h3>
                  </div>
                  <p className="text-gray-600">MADE IN KOREA dengan bahan dan mesin premium</p>
                  <div className="mt-3 flex items-center text-red-600 text-sm font-medium">
                    <Check className="w-4 h-4 mr-1" />
                    Quality Assured
                  </div>
                </CardContent>
              </Card>
              
              <Card className="group hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border-0 bg-white">
                <CardContent className="p-6">
                  <div className="flex items-center mb-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-red-500 to-red-600 rounded-xl flex items-center justify-center mr-4 shadow-lg">
                      <Shield className="w-6 h-6 text-white" />
                    </div>
                    <h3 className="font-semibold text-lg text-black">Lentur & Kuat</h3>
                  </div>
                  <p className="text-gray-600">Tidak getas, tetap lentur dalam kondisi apapun</p>
                  <div className="mt-3 flex items-center text-red-600 text-sm font-medium">
                    <Check className="w-4 h-4 mr-1" />
                    Flexible Material
                  </div>
                </CardContent>
              </Card>
              
              <Card className="group hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border-0 bg-white">
                <CardContent className="p-6">
                  <div className="flex items-center mb-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-red-500 to-red-600 rounded-xl flex items-center justify-center mr-4 shadow-lg">
                      <Package className="w-6 h-6 text-white" />
                    </div>
                    <h3 className="font-semibold text-lg text-black">Anti Sobek</h3>
                  </div>
                  <p className="text-gray-600">Tahan tarikan berat tanpa mudah rusak</p>
                  <div className="mt-3 flex items-center text-red-600 text-sm font-medium">
                    <Check className="w-4 h-4 mr-1" />
                    Heavy Duty
                  </div>
                </CardContent>
              </Card>
              
              <Card className="group hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border-0 bg-white">
                <CardContent className="p-6">
                  <div className="flex items-center mb-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-red-500 to-red-600 rounded-xl flex items-center justify-center mr-4 shadow-lg">
                      <Sun className="w-6 h-6 text-white" />
                    </div>
                    <h3 className="font-semibold text-lg text-black">UV Protection</h3>
                  </div>
                  <p className="text-gray-600">Lapisan UV khusus dari sinar matahari</p>
                  <div className="mt-3 flex items-center text-red-600 text-sm font-medium">
                    <Check className="w-4 h-4 mr-1" />
                    Sun Resistant
                  </div>
                </CardContent>
              </Card>
              
              <Card className="group hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border-0 bg-white">
                <CardContent className="p-6">
                  <div className="flex items-center mb-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-red-500 to-red-600 rounded-xl flex items-center justify-center mr-4 shadow-lg">
                      <Truck className="w-6 h-6 text-white" />
                    </div>
                    <h3 className="font-semibold text-lg text-black">Kerja Berat</h3>
                  </div>
                  <p className="text-gray-600">Dirancang untuk penggunaan intensif</p>
                  <div className="mt-3 flex items-center text-red-600 text-sm font-medium">
                    <Check className="w-4 h-4 mr-1" />
                    Industrial Grade
                  </div>
                </CardContent>
              </Card>
            </div>
            
            <div className="text-center">
              <Button
                size="lg"
                onClick={() => handleWhatsAppClick('Saya ingin cek kebutuhan terpal')}
                className="bg-red-600 hover:bg-red-700 text-white px-8 py-4 text-lg shadow-2xl transform hover:scale-105 transition-all duration-300"
              >
                <MessageCircle className="w-5 h-5 mr-2" />
                Cek kebutuhan terpal via WhatsApp!
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Enhanced Build Trust Section */}
      <section className="py-20 bg-black text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <Badge className="mb-4 bg-white text-black hover:bg-gray-100">
                <Award className="w-4 h-4 mr-2" />
                Kepercayaan
              </Badge>
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Mengapa <span className="text-red-400">Ribuan</span> Orang<br />
                Mempercayai Kami
              </h2>
            </div>
            
            <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
              <div>
                <div className="inline-flex items-center space-x-2 bg-red-600/20 backdrop-blur-sm border border-red-600/30 rounded-full px-4 py-2 mb-6">
                  <Clock className="w-4 h-4 text-red-400" />
                  <span className="text-red-400 text-sm font-semibold">Berdiri sejak 2001</span>
                </div>
                <h3 className="text-2xl font-bold mb-6">Digunakan oleh Berbagai Industri</h3>
                <div className="grid grid-cols-2 gap-4 mb-8">
                  <div className="flex items-center space-x-3 bg-white/5 backdrop-blur-sm rounded-lg p-3">
                    <Factory className="w-6 h-6 text-red-400" />
                    <span>Konstruksi</span>
                  </div>
                  <div className="flex items-center space-x-3 bg-white/5 backdrop-blur-sm rounded-lg p-3">
                    <Fish className="w-6 h-6 text-red-400" />
                    <span>Perikanan</span>
                  </div>
                  <div className="flex items-center space-x-3 bg-white/5 backdrop-blur-sm rounded-lg p-3">
                    <Mountain className="w-6 h-6 text-red-400" />
                    <span>Tambang</span>
                  </div>
                  <div className="flex items-center space-x-3 bg-white/5 backdrop-blur-sm rounded-lg p-3">
                    <Truck className="w-6 h-6 text-red-400" />
                    <span>Logistik</span>
                  </div>
                  <div className="flex items-center space-x-3 bg-white/5 backdrop-blur-sm rounded-lg p-3">
                    <Store className="w-6 h-6 text-red-400" />
                    <span>UMKM F&B</span>
                  </div>
                  <div className="flex items-center space-x-3 bg-white/5 backdrop-blur-sm rounded-lg p-3">
                    <Package className="w-6 h-6 text-red-400" />
                    <span>Lainnya</span>
                  </div>
                </div>
              </div>
              
              <div className="relative">
                <div className="bg-gradient-to-br from-red-600/20 to-transparent rounded-2xl p-1">
                  <img 
                    src="/terpal-konstruksi.jpg" 
                    alt="Industri Pengguna Terpal" 
                    className="rounded-xl w-full h-80 object-cover"
                  />
                </div>
                <div className="absolute -bottom-4 -right-4 bg-red-600 text-white rounded-xl p-4 shadow-2xl">
                  <div className="text-2xl font-bold">10K+</div>
                  <div className="text-sm">Pelanggan Puas</div>
                </div>
              </div>
            </div>
            
            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-white/10">
                <div className="text-3xl font-bold text-red-400 mb-2">20+</div>
                <div className="text-white font-semibold">Tahun Pengalaman</div>
                <div className="text-white/60 text-sm">Melayani Indonesia</div>
              </div>
              <div className="bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-white/10">
                <div className="text-3xl font-bold text-red-400 mb-2">100%</div>
                <div className="text-white font-semibold">Bergaransi</div>
                <div className="text-white/60 text-sm">Kualitas Terjamin</div>
              </div>
              <div className="bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-white/10">
                <div className="text-3xl font-bold text-red-400 mb-2">24/7</div>
                <div className="text-white font-semibold">Support</div>
                <div className="text-white/60 text-sm">Siap Membantu</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Enhanced Segmentasi Pengguna */}
      <section id="segmentasi" className="py-20 bg-gradient-to-br from-gray-50 to-white">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <Badge className="mb-4 bg-black text-white hover:bg-gray-800">
                <Users className="w-4 h-4 mr-2" />
                Segmen Pengguna
              </Badge>
              <h2 className="text-3xl md:text-4xl font-bold text-black mb-4">
                Solusi untuk Berbagai<br />
                <span className="text-red-600">Kebutuhan</span>
              </h2>
            </div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
              <Card className="group hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border-0 overflow-hidden">
                <div className="relative h-48 overflow-hidden">
                  <img 
                    src="/terpal-konstruksi.jpg" 
                    alt="Konstruksi" 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                  <div className="absolute bottom-4 left-4">
                    <h3 className="font-bold text-xl text-white">Konstruksi</h3>
                  </div>
                </div>
                <CardContent className="p-6">
                  <p className="text-gray-600">Terpal untuk proyek pembangunan dan pelindung material</p>
                  <div className="mt-4 flex items-center text-red-600 font-medium text-sm">
                    <ArrowRight className="w-4 h-4 mr-1" />
                    Pelajari Lebih Lanjut
                  </div>
                </CardContent>
              </Card>
              
              <Card className="group hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border-0 overflow-hidden">
                <div className="relative h-48 overflow-hidden">
                  <img 
                    src="/terpal-kolam.jpg" 
                    alt="Kolam Terpal Lele" 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                  <div className="absolute bottom-4 left-4">
                    <h3 className="font-bold text-xl text-white">Kolam Terpal</h3>
                  </div>
                </div>
                <CardContent className="p-6">
                  <p className="text-gray-600">Terpal khusus untuk budidaya ikan yang tahan lama</p>
                  <div className="mt-4 flex items-center text-red-600 font-medium text-sm">
                    <ArrowRight className="w-4 h-4 mr-1" />
                    Pelajari Lebih Lanjut
                  </div>
                </CardContent>
              </Card>
              
              <Card className="group hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border-0 overflow-hidden">
                <div className="relative h-48 overflow-hidden">
                  <img 
                    src="/terpal-tambang.jpg" 
                    alt="Tambang Batu Bara" 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                  <div className="absolute bottom-4 left-4">
                    <h3 className="font-bold text-xl text-white">Tambang</h3>
                  </div>
                </div>
                <CardContent className="p-6">
                  <p className="text-gray-600">Terpal super kuat untuk industri pertambangan</p>
                  <div className="mt-4 flex items-center text-red-600 font-medium text-sm">
                    <ArrowRight className="w-4 h-4 mr-1" />
                    Pelajari Lebih Lanjut
                  </div>
                </CardContent>
              </Card>
              
              <Card className="group hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border-0 overflow-hidden">
                <div className="relative h-48 overflow-hidden">
                  <img 
                    src="/terpal-truk.jpg" 
                    alt="Truk & Logistik" 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                  <div className="absolute bottom-4 left-4">
                    <h3 className="font-bold text-xl text-white">Truk & Logistik</h3>
                  </div>
                </div>
                <CardContent className="p-6">
                  <p className="text-gray-600">Pelindung material dari cuaca ekstrem</p>
                  <div className="mt-4 flex items-center text-red-600 font-medium text-sm">
                    <ArrowRight className="w-4 h-4 mr-1" />
                    Pelajari Lebih Lanjut
                  </div>
                </CardContent>
              </Card>
              
              <Card className="group hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border-0 overflow-hidden">
                <div className="relative h-48 overflow-hidden">
                  <img 
                    src="/terpal-booth.jpg" 
                    alt="Booth UMKM" 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                  <div className="absolute bottom-4 left-4">
                    <h3 className="font-bold text-xl text-white">Booth UMKM</h3>
                  </div>
                </div>
                <CardContent className="p-6">
                  <p className="text-gray-600">Terpal untuk tenda dan booth usaha</p>
                  <div className="mt-4 flex items-center text-red-600 font-medium text-sm">
                    <ArrowRight className="w-4 h-4 mr-1" />
                    Pelajari Lebih Lanjut
                  </div>
                </CardContent>
              </Card>
            </div>
            
            <div className="text-center">
              <p className="text-xl text-black mb-4">Butuh terpal untuk usaha Anda?</p>
              <Button
                size="lg"
                onClick={() => handleWhatsAppClick('Saya butuh terpal untuk usaha')}
                className="bg-red-600 hover:bg-red-700 text-white px-8 py-4 text-lg shadow-2xl transform hover:scale-105 transition-all duration-300"
              >
                <MessageCircle className="w-5 h-5 mr-2" />
                Chat Sekarang
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Enhanced Testimonial Section */}
      <section id="testimoni" className="py-20 bg-gradient-to-br from-gray-50 to-white">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <Badge className="mb-4 bg-black text-white hover:bg-gray-800">
                <Star className="w-4 h-4 mr-2" />
                Testimoni Pelanggan
              </Badge>
              <h2 className="text-3xl md:text-4xl font-bold text-black mb-4">
                Apa Kata <span className="text-red-600">Pelanggan</span> Kami
              </h2>
            </div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              <Card className="group hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border-0 bg-white">
                <CardContent className="p-6">
                  <div className="flex items-center mb-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-red-500 to-red-600 rounded-full flex items-center justify-center mr-3">
                      <Users className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-black">Budi Santoso</h4>
                      <p className="text-sm text-gray-600">Peternak Lele</p>
                    </div>
                  </div>
                  <div className="flex mb-3">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 text-red-500 fill-current" />
                    ))}
                  </div>
                  <p className="text-gray-700 italic">
                    "Dipakai buat kolam lele, 2 tahun masih kuat. Tidak bocor sama sekali!"
                  </p>
                </CardContent>
              </Card>
              
              <Card className="group hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border-0 bg-white">
                <CardContent className="p-6">
                  <div className="flex items-center mb-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-red-500 to-red-600 rounded-full flex items-center justify-center mr-3">
                      <Factory className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-black">Ahmad Wijaya</h4>
                      <p className="text-sm text-gray-600">Kontraktor</p>
                    </div>
                  </div>
                  <div className="flex mb-3">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 text-red-500 fill-current" />
                    ))}
                  </div>
                  <p className="text-gray-700 italic">
                    "Terpal Orchid paling kuat untuk proyek kami. Harga bersaing, kualitas premium."
                  </p>
                </CardContent>
              </Card>
              
              <Card className="group hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border-0 bg-white">
                <CardContent className="p-6">
                  <div className="flex items-center mb-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-red-500 to-red-600 rounded-full flex items-center justify-center mr-3">
                      <Store className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-black">Siti Nurhaliza</h4>
                      <p className="text-sm text-gray-600">Pemilik Booth</p>
                    </div>
                  </div>
                  <div className="flex mb-3">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 text-red-500 fill-current" />
                    ))}
                  </div>
                  <p className="text-gray-700 italic">
                    "Booth saya pakai terpal Orchid, hujan panas tidak masalah. Warna masih bagus!"
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-black text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-16">
              <Badge className="mb-4 bg-white text-black hover:bg-gray-100">
                <AlertCircle className="w-4 h-4 mr-2" />
                FAQ
              </Badge>
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Frequently Asked<br />
                <span className="text-red-400">Questions</span>
              </h2>
            </div>
            
            <Accordion type="single" collapsible className="space-y-4">
              <AccordionItem value="item-1" className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-lg px-4">
                <AccordionTrigger className="text-left text-white hover:text-red-400">
                  Apakah bisa kirim ke luar kota?
                </AccordionTrigger>
                <AccordionContent className="text-gray-300">
                  Ya, kami melayani pengiriman ke seluruh Indonesia dengan jasa ekspedisi terpercaya. Biaya pengiriman disesuaikan dengan lokasi dan berat barang.
                </AccordionContent>
              </AccordionItem>
              
              <AccordionItem value="item-2" className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-lg px-4">
                <AccordionTrigger className="text-left text-white hover:text-red-400">
                  Bisa untuk proyek besar?
                </AccordionTrigger>
                <AccordionContent className="text-gray-300">
                  Tentu saja! Terpal Orchid sudah digunakan untuk proyek-proyek besar konstruksi, pertambangan, dan industri. Kami juga menyediakan ukuran custom untuk kebutuhan khusus.
                </AccordionContent>
              </AccordionItem>
              
              <AccordionItem value="item-3" className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-lg px-4">
                <AccordionTrigger className="text-left text-white hover:text-red-400">
                  Ada garansi?
                </AccordionTrigger>
                <AccordionContent className="text-gray-300">
                  Ya, kami memberikan garansi kualitas untuk semua produk Terpal Orchid. Garansi meliputi cacat produksi dan tidak sesuai spesifikasi yang disepakati.
                </AccordionContent>
              </AccordionItem>
              
              <AccordionItem value="item-4" className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-lg px-4">
                <AccordionTrigger className="text-left text-white hover:text-red-400">
                  Bisa pesan grosir?
                </AccordionTrigger>
                <AccordionContent className="text-gray-300">
                  Sangat bisa! Kami memberikan harga khusus untuk pembelian grosir/partai besar. Hubungi kami untuk mendapatkan penawaran terbaik untuk kebutuhan bisnis Anda.
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>
        </div>
      </section>

      {/* Enhanced Final CTA Section */}
      <section className="py-20 bg-gradient-to-br from-red-600 to-red-700 text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 mb-8">
              <AlertCircle className="w-16 h-16 mx-auto mb-6 text-white" />
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                Jangan Ambil Risiko dengan<br />
                <span className="text-yellow-300">Terpal Kualitas Rendah</span>
              </h2>
              <p className="text-xl md:text-2xl mb-8 text-white/90">
                Lindungi usaha Anda dengan Terpal Orchid yang sudah dipercaya sejak 2001.
              </p>
              
              <div className="grid md:grid-cols-3 gap-6 mb-8">
                <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
                  <div className="text-3xl font-bold text-yellow-300">50%</div>
                  <div className="text-white/80">Diskon Hari Ini</div>
                </div>
                <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
                  <div className="text-3xl font-bold text-yellow-300">20+</div>
                  <div className="text-white/80">Tahun Pengalaman</div>
                </div>
                <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
                  <div className="text-3xl font-bold text-yellow-300">10K+</div>
                  <div className="text-white/80">Pelanggan Puas</div>
                </div>
              </div>
            </div>
            
            <Button
              size="lg"
              onClick={() => handleWhatsAppClick('Saya siap untuk konsultasi')}
              className="bg-yellow-400 hover:bg-yellow-300 text-red-900 px-12 py-6 text-xl font-bold shadow-2xl transform hover:scale-105 transition-all duration-300"
            >
              <MessageCircle className="w-6 h-6 mr-3" />
              Klik untuk Konsultasi via WhatsApp Sekarang!
            </Button>
            <p className="mt-6 text-white/80">
              Konsultasi gratis! Dapatkan penawaran terbaik hari ini.
            </p>
          </div>
        </div>
      </section>

      {/* Enhanced Footer */}
      <footer id="kontak" className="bg-black text-white py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="grid md:grid-cols-4 gap-8 mb-8">
              <div>
                <div className="flex items-center space-x-2 mb-4">
                  <div className="w-10 h-10 bg-gradient-to-br from-red-600 to-red-700 rounded-lg flex items-center justify-center">
                    <Shield className="w-6 h-6 text-white" />
                  </div>
                  <span className="text-xl font-bold">Terpal Orchid</span>
                </div>
                <p className="text-gray-400 mb-4">
                  Terpal paling kuat di Indonesia dengan teknologi Korea. Terpercaya sejak 2001.
                </p>
                <div className="flex space-x-4">
                  <div className="w-8 h-8 bg-gray-800 rounded-full flex items-center justify-center hover:bg-red-600 transition cursor-pointer">
                    <Instagram className="w-4 h-4" />
                  </div>
                  <div className="w-8 h-8 bg-gray-800 rounded-full flex items-center justify-center hover:bg-red-600 transition cursor-pointer">
                    <Facebook className="w-4 h-4" />
                  </div>
                  <div className="w-8 h-8 bg-gray-800 rounded-full flex items-center justify-center hover:bg-red-600 transition cursor-pointer">
                    <Twitter className="w-4 h-4" />
                  </div>
                </div>
              </div>
              <div>
                <h4 className="font-semibold mb-4">Produk</h4>
                <ul className="space-y-2 text-gray-400">
                  <li className="hover:text-white transition cursor-pointer">Terpal Konstruksi</li>
                  <li className="hover:text-white transition cursor-pointer">Terpal Kolam</li>
                  <li className="hover:text-white transition cursor-pointer">Terpal Tambang</li>
                  <li className="hover:text-white transition cursor-pointer">Terpal Custom</li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold mb-4">Layanan</h4>
                <ul className="space-y-2 text-gray-400">
                  <li className="hover:text-white transition cursor-pointer">Konsultasi Gratis</li>
                  <li className="hover:text-white transition cursor-pointer">Pengiriman Nasional</li>
                  <li className="hover:text-white transition cursor-pointer">Garansi Produk</li>
                  <li className="hover:text-white transition cursor-pointer">Harga Grosir</li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold mb-4">Kontak</h4>
                <ul className="space-y-3 text-gray-400">
                  <li className="flex items-center">
                    <Phone className="w-4 h-4 mr-2 text-red-400" />
                    0812-3456-7890
                  </li>
                  <li className="flex items-center">
                    <Mail className="w-4 h-4 mr-2 text-red-400" />
                    info@orchidterpal.com
                  </li>
                  <li className="flex items-center">
                    <MapPin className="w-4 h-4 mr-2 text-red-400" />
                    Jakarta, Indonesia
                  </li>
                </ul>
              </div>
            </div>
            <div className="border-t border-gray-800 pt-8 text-center text-gray-400">
              <p>© 2024 Terpal Orchid. All rights reserved. | Trusted Since 2001</p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}