'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Calendar, Clock, MapPin, Phone, Mail, Star, Check } from 'lucide-react';
import { Navigation } from '@/components/gym/navigation';
import { GlassCard } from '@/components/gym/glass-card';
import { GlassButton } from '@/components/gym/glass-button';
import { SectionHeader } from '@/components/gym/section-header';
import { FacilityCard } from '@/components/gym/facility-card';
import { PricingCard } from '@/components/gym/pricing-card';
import { TestimonialCard } from '@/components/gym/testimonial-card';
import { TrainerCard } from '@/components/gym/trainer-card';
import { CountdownTimer } from '@/components/gym/countdown-timer';

import { WhatsAppButton } from '@/components/gym/whatsapp-button';
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from '@/components/ui/accordion';
import facilitiesData from '@/data/facilities.json';
import membershipsData from '@/data/memberships.json';
import testimonialsData from '@/data/testimonials.json';
import trainersData from '@/data/trainers.json';
import schedulesData from '@/data/schedules.json';
import faqsData from '@/data/faqs.json';

export default function Home() {
  const [selectedPayment, setSelectedPayment] = useState<{ package: any; method: string } | null>(null);

  const handlePayment = (membership: any, method: string) => {
    setSelectedPayment({ package: membership, method });
    // In a real app, this would open a payment modal or redirect
    console.log(`Processing payment for ${membership.name} via ${method}`);
  };

  const promoEndDate = new Date();
  promoEndDate.setDate(promoEndDate.getDate() + 7);

  // build dynamic, sorted timeslots from schedule data
  const timeSlots: string[] = Array.from(
    new Set(schedulesData.schedules.flatMap((s: any) => s.classes.map((c: any) => c.time)))
  ).sort((a: string, b: string) => {
    const aStart = a.split('-')[0].trim();
    const bStart = b.split('-')[0].trim();
    return aStart.localeCompare(bStart);
  });

  return (
    <div className="min-h-screen">
      {/* Navigation */}
      <Navigation />

      {/* Hero Section */}
      <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden pt-20">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-accent/10" />
        
        <div className="container mx-auto px-4 py-20 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="space-y-8"
            >
              <div className="space-y-4">
                <h1 className="text-5xl md:text-7xl font-bold display-title">
                  TRANSFORM YOUR
                  <span className="gradient-text block">BODY & MIND</span>
                </h1>
                <p className="text-xl text-muted-foreground max-w-2xl">
                  Premium fitness experience with state-of-the-art equipment, expert trainers, and a supportive community. Your journey to a healthier lifestyle starts here.
                </p>
              </div>

              <div className="space-y-6">
                <div className="glass-card p-6 max-w-md">
                  <div className="flex items-center gap-2 mb-4">
                    <Star className="w-5 h-5 text-primary fill-current" />
                    <span className="text-primary font-semibold">Limited Time Offer</span>
                  </div>
                  <p className="text-muted-foreground mb-4">Get up to 48% off on annual memberships!</p>
                  <CountdownTimer targetDate={promoEndDate} />
                </div>

                <div className="flex flex-col sm:flex-row gap-4">
                  <GlassButton size="lg" className="neon glow text-white" neon>
                    Start Free Trial
                  </GlassButton>
                  <GlassButton size="lg" variant="outline" className="text-white">
                    View Membership Plans
                  </GlassButton>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-6 text-center">
                <div>
                  <div className="text-3xl font-bold gradient-text">5000+</div>
                  <div className="text-sm text-muted-foreground">Happy Members</div>
                </div>
                <div>
                  <div className="text-3xl font-bold gradient-text">50+</div>
                  <div className="text-sm text-muted-foreground">Expert Trainers</div>
                </div>
                <div>
                  <div className="text-3xl font-bold gradient-text">24/7</div>
                  <div className="text-sm text-muted-foreground">Gym Access</div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative"
            >
              <GlassCard className="p-8">
                <div className="aspect-square rounded-lg overflow-hidden">
                  <img
                    src="/images/hero.jpg"
                    alt="People training in gym"
                    className="w-full h-full object-cover"
                  />
                </div>
              </GlassCard>
            </motion.div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20">
        <div className="container mx-auto px-4">
          <SectionHeader
            title="ABOUT GYM PRO"
            subtitle="PREMIUM FITNESS EXPERIENCE"
            description="We're not just a gym – we're a community dedicated to helping you achieve your fitness goals in a supportive, modern environment."
            center
            neon
          />

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <GlassCard className="p-8">
                <div className="aspect-video rounded-lg overflow-hidden">
                  <img
                    src="/images/fasilitas-1.jpg"
                    alt="Gym interior with equipment"
                    className="w-full h-full object-cover"
                  />
                </div>
              </GlassCard>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              <div className="space-y-4">
                <h3 className="text-3xl font-bold text-foreground">Why Choose Gym Pro?</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Founded in 2020, Gym Pro has quickly become the premier fitness destination in the city. Our mission is to provide exceptional fitness experiences that transform lives.
                </p>
              </div>

              <div className="grid gap-4">
                {[
                  "State-of-the-art equipment from leading brands",
                  "Certified and experienced personal trainers",
                  "Clean, safe, and welcoming environment",
                  "Flexible membership plans to suit your needs",
                  "Group classes for all fitness levels",
                  "Nutrition guidance and wellness programs"
                ].map((feature, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <Check className="w-5 h-5 text-primary flex-shrink-0" />
                    <span className="text-muted-foreground">{feature}</span>
                  </div>
                ))}
              </div>

              <GlassButton className="neon text-white" neon>
                Learn More About Us
              </GlassButton>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Facilities Section */}
      <section id="facilities" className="py-20 bg-muted/5">
        <div className="container mx-auto px-4">
          <SectionHeader
            title="PREMIUM FACILITIES"
            subtitle="WORLD-CLASS AMENITIES"
            description="Experience the best fitness facilities designed to support your wellness journey with cutting-edge equipment and luxurious amenities."
            center
            neon
          />

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {facilitiesData.facilities.map((facility, index) => (
              <motion.div
                key={facility.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <FacilityCard
                  name={facility.name}
                  description={facility.description}
                  icon={facility.icon}
                  image={facility.image}
                />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Class Schedule Section */}
      <section id="classes" className="py-20">
        <div className="container mx-auto px-4">
          <SectionHeader
            title="CLASS SCHEDULE"
            subtitle="WEEKLY PROGRAMS"
            description="Join our diverse range of group classes led by certified instructors. From yoga to HIIT, we have something for every fitness level."
            center
            neon
          />

          <div className="glass-card rounded-xl p-6 overflow-x-auto">
            <div className="min-w-[800px]">
              
              <div className="grid grid-cols-8 gap-4 mb-4">
                <div className="font-semibold text-muted-foreground">Time</div>
                {schedulesData.schedules.map((schedule) => (
                  <div key={schedule.id} className="font-semibold text-center text-primary">
                    {schedule.day}
                  </div>
                ))}
              </div>
              
              {timeSlots.map((timeSlot: string) => (
                <div key={timeSlot} className="grid grid-cols-8 gap-4 py-3 border-t border-border">
                  <div className="text-sm text-muted-foreground font-medium">{timeSlot}</div>
                  {schedulesData.schedules.map((schedule) => {
                    const classInSlot = schedule.classes.find(cls => cls.time === timeSlot);
                    return (
                      <div key={schedule.id} className="text-center">
                        {classInSlot ? (
                          <GlassCard className="p-3 text-xs">
                            <div className="font-semibold text-foreground mb-1">
                              {classInSlot.name}
                            </div>
                            <div className="text-muted-foreground mb-1">
                              {classInSlot.instructor}
                            </div>
                            <div className="text-xs text-primary">
                              {classInSlot.level}
                            </div>
                            <div className="text-xs text-muted-foreground mt-1">
                              {classInSlot.registered}/{classInSlot.capacity}
                            </div>
                          </GlassCard>
                        ) : (
                          <div className="text-muted-foreground text-xs">-</div>
                        )}
                      </div>
                    );
                  })}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-20 bg-muted/5">
        <div className="container mx-auto px-4">
          <SectionHeader
            title="MEMBERSHIP PLANS"
            subtitle="FLEXIBLE PRICING"
            description="Choose the perfect membership plan that fits your lifestyle and fitness goals. No hidden fees, cancel anytime."
            center
            neon
          />

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {membershipsData.memberships.map((membership, index) => (
              <motion.div
                key={membership.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <PricingCard
                  name={membership.name}
                  duration={membership.duration}
                  price={membership.price}
                  originalPrice={membership.originalPrice}
                  currency={membership.currency}
                  popular={membership.popular}
                  features={membership.features}
                  benefits={membership.benefits}
                  onPayment={(method) => handlePayment(membership, method)}
                />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="py-20">
        <div className="container mx-auto px-4">
          <SectionHeader
            title="MEMBER STORIES"
            subtitle="SUCCESS STORIES"
            description="Hear from our members who have transformed their lives with Gym Pro. Your success story could be next!"
            center
            neon
          />

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonialsData.testimonials.map((testimonial, index) => (
              <motion.div
                key={testimonial.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <TestimonialCard
                  name={testimonial.name}
                  role={testimonial.role}
                  rating={testimonial.rating}
                  comment={testimonial.comment}
                  date={testimonial.date}
                />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Trainers Section */}
      <section id="trainers" className="py-20 bg-muted/5">
        <div className="container mx-auto px-4">
          <SectionHeader
            title="EXPERT TRAINERS"
            subtitle="CERTIFIED PROFESSIONALS"
            description="Our team of certified trainers is dedicated to helping you achieve your fitness goals with personalized guidance and support."
            center
            neon
          />

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {trainersData.trainers.map((trainer, index) => (
              <motion.div
                key={trainer.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <TrainerCard
                  name={trainer.name}
                  specialty={trainer.specialty}
                  experience={trainer.experience}
                  certification={trainer.certification}
                  bio={trainer.bio}
                  achievements={trainer.achievements}
                  social={trainer.social}
                />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20">
        <div className="container mx-auto px-4">
          <SectionHeader
            title="GET IN TOUCH"
            subtitle="CONTACT US"
            description="Ready to start your fitness journey? Contact us today for a free consultation and tour of our facilities."
            center
            neon
          />

          <div className="grid lg:grid-cols-2 gap-12">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="space-y-8"
            >
              <GlassCard className="p-8">
                <h3 className="text-2xl font-bold text-foreground mb-6">Contact Information</h3>
                
                <div className="space-y-6">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                      <MapPin className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-foreground">Location</h4>
                      <p className="text-muted-foreground">123 Fitness Street, Jakarta, Indonesia</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                      <Phone className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-foreground">Phone</h4>
                      <p className="text-muted-foreground">+62 812-3456-7890</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                      <Mail className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-foreground">Email</h4>
                      <p className="text-muted-foreground">info@gympro.com</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                      <Clock className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-foreground">Hours</h4>
                      <p className="text-muted-foreground">24/7 for Premium Members</p>
                      <p className="text-muted-foreground">5:00 AM - 11:00 PM (Regular)</p>
                    </div>
                  </div>
                </div>
              </GlassCard>

              <GlassCard className="p-6">
                <div className="aspect-video rounded-lg overflow-hidden">
                  <iframe
                    title="Gym Pro Location"
                    src="https://maps.google.com/maps?q=Jl.%20Jend.%20Sudirman%20Jakarta%20Indonesia&t=&z=13&ie=UTF8&iwloc=&output=embed"
                    className="w-full h-full border-0"
                    loading="lazy"
                  />
                </div>
              </GlassCard>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <GlassCard className="p-8">
                <h3 className="text-2xl font-bold text-foreground mb-6">Send us a Message</h3>
                
                <form className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">
                        First Name
                      </label>
                      <input
                        type="text"
                        className="w-full px-4 py-3 rounded-lg bg-background border border-border text-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                        placeholder="John"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">
                        Last Name
                      </label>
                      <input
                        type="text"
                        className="w-full px-4 py-3 rounded-lg bg-background border border-border text-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                        placeholder="Doe"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      Email
                    </label>
                    <input
                      type="email"
                      className="w-full px-4 py-3 rounded-lg bg-background border border-border text-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                      placeholder="john@example.com"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      Phone
                    </label>
                    <input
                      type="tel"
                      className="w-full px-4 py-3 rounded-lg bg-background border border-border text-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                      placeholder="+62 812-3456-7890"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      Message
                    </label>
                    <textarea
                      rows={4}
                      className="w-full px-4 py-3 rounded-lg bg-background border border-border text-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent resize-none"
                      placeholder="Tell us about your fitness goals..."
                    />
                  </div>

                  <GlassButton type="submit" className="w-full neon glow text-white" neon>
                    Send Message
                  </GlassButton>
                </form>
              </GlassCard>
            </motion.div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-muted/5">
        <div className="container mx-auto px-4">
          <SectionHeader
            title="FREQUENTLY ASKED QUESTIONS"
            subtitle="GET ANSWERS"
            description="Find answers to common questions about our gym, memberships, classes, and policies."
            center
            neon
          />

          <div className="max-w-3xl mx-auto">
            <Accordion type="single" collapsible className="space-y-2">
              {faqsData.faqs.map((faq, index) => (
                <motion.div
                  key={faq.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.08 }}
                  viewport={{ once: true }}
                >
                  <AccordionItem value={`faq-${faq.id}`} className="bg-background/50 rounded-lg border">
                    <AccordionTrigger className="px-4 py-3">
                      <span className="font-medium text-foreground">{faq.question}</span>
                    </AccordionTrigger>
                    <AccordionContent className="px-4">
                      <p className="text-muted-foreground">{faq.answer}</p>
                    </AccordionContent>
                  </AccordionItem>
                </motion.div>
              ))}
            </Accordion>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-background border-t border-border">
        <div className="container mx-auto px-4 py-12">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
                  <span className="text-lg font-bold text-primary">G</span>
                </div>
                <span className="text-xl font-bold gradient-text">GYM PRO</span>
              </div>
              <p className="text-muted-foreground text-sm">
                Premium fitness experience with state-of-the-art equipment and expert trainers.
              </p>
              <div className="flex gap-2">
                <GlassButton size="sm" variant="outline" className="p-2">
                  <span className="text-xs">FB</span>
                </GlassButton>
                <GlassButton size="sm" variant="outline" className="p-2">
                  <span className="text-xs">IG</span>
                </GlassButton>
                <GlassButton size="sm" variant="outline" className="p-2">
                  <span className="text-xs">TW</span>
                </GlassButton>
                <GlassButton size="sm" variant="outline" className="p-2">
                  <span className="text-xs">YT</span>
                </GlassButton>
              </div>
            </div>

            <div className="space-y-4">
              <h4 className="font-semibold text-foreground">Quick Links</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#home" className="hover:text-primary transition-colors">Home</a></li>
                <li><a href="#about" className="hover:text-primary transition-colors">About</a></li>
                <li><a href="#facilities" className="hover:text-primary transition-colors">Facilities</a></li>
                <li><a href="#classes" className="hover:text-primary transition-colors">Classes</a></li>
                <li><a href="#pricing" className="hover:text-primary transition-colors">Pricing</a></li>
              </ul>
            </div>

            <div className="space-y-4">
              <h4 className="font-semibold text-foreground">Services</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>Personal Training</li>
                <li>Group Classes</li>
                <li>Nutrition Counseling</li>
                <li>Wellness Programs</li>
                <li>Corporate Memberships</li>
              </ul>
            </div>

            <div className="space-y-4">
              <h4 className="font-semibold text-foreground">Contact Info</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li className="flex items-center gap-2">
                  <MapPin className="w-4 h-4" />
                  123 Fitness Street, Jakarta
                </li>
                <li className="flex items-center gap-2">
                  <Phone className="w-4 h-4" />
                  +62 812-3456-7890
                </li>
                <li className="flex items-center gap-2">
                  <Mail className="w-4 h-4" />
                  info@gympro.com
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-border mt-8 pt-8 text-center text-sm text-muted-foreground">
            <p>&copy; 2026 Gym Pro. All rights reserved. Made with ❤️ for fitness enthusiasts by Rivan Alamsyah.</p>
          </div>
        </div>
      </footer>

      {/* WhatsApp Button */}
      <WhatsAppButton />
    </div>
  );
}