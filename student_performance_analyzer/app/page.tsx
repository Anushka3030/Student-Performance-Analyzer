'use client';

import React from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/lib/auth-context';
import { useRouter } from 'next/navigation';
import { BookOpen, Zap, BarChart3, Brain, Flame, Target } from 'lucide-react';

export default function HomePage() {
  const { isAuthenticated } = useAuth();
  const router = useRouter();

  React.useEffect(() => {
    if (isAuthenticated) {
      router.push('/dashboard');
    }
  }, [isAuthenticated, router]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5">
      {/* Navigation */}
      <nav className="border-b border-border/50 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <div className="text-2xl font-bold text-foreground flex items-center gap-2">
            <div className="w-10 h-10 rounded-lg bg-primary flex items-center justify-center">
              <span className="text-primary-foreground font-bold">P</span>
            </div>
            Planora AI
          </div>
          <div className="flex gap-3">
            <Button variant="outline" onClick={() => router.push('/login')}>
              Sign In
            </Button>
            <Button className="bg-primary hover:bg-primary/90 text-primary-foreground" onClick={() => router.push('/register')}>
              Get Started
            </Button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        <h1 className="text-5xl sm:text-6xl font-bold text-foreground mb-6 text-balance">
          Your AI-Powered Study Companion
        </h1>
        <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto text-balance">
          Transform your learning with intelligent study tracking, AI-powered recommendations, and comprehensive analytics
        </p>
        <div className="flex gap-4 justify-center">
          <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground" onClick={() => router.push('/register')}>
            Start Learning Today
          </Button>
          <Button size="lg" variant="outline" onClick={() => router.push('/login')}>
            Sign In
          </Button>
        </div>
      </section>

      {/* Features Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <h2 className="text-4xl font-bold text-foreground mb-12 text-center">Powerful Features</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Feature 1 */}
          <div className="bg-card rounded-lg p-8 border border-border hover:shadow-lg transition-shadow">
            <div className="inline-block p-3 bg-primary/10 rounded-lg mb-4">
              <BookOpen className="text-primary" size={24} />
            </div>
            <h3 className="text-xl font-semibold text-foreground mb-3">Smart Session Tracking</h3>
            <p className="text-muted-foreground">
              Log your study sessions with details like duration, difficulty, and notes for comprehensive tracking
            </p>
          </div>

          {/* Feature 2 */}
          <div className="bg-card rounded-lg p-8 border border-border hover:shadow-lg transition-shadow">
            <div className="inline-block p-3 bg-secondary/10 rounded-lg mb-4">
              <Brain className="text-secondary" size={24} />
            </div>
            <h3 className="text-xl font-semibold text-foreground mb-3">AI Recommendations</h3>
            <p className="text-muted-foreground">
              Get personalized study recommendations based on your learning patterns and progress
            </p>
          </div>

          {/* Feature 3 */}
          <div className="bg-card rounded-lg p-8 border border-border hover:shadow-lg transition-shadow">
            <div className="inline-block p-3 bg-accent/10 rounded-lg mb-4">
              <BarChart3 className="text-accent" size={24} />
            </div>
            <h3 className="text-xl font-semibold text-foreground mb-3">Advanced Analytics</h3>
            <p className="text-muted-foreground">
              Visualize your progress with detailed charts and statistics across all subjects
            </p>
          </div>

          {/* Feature 4 */}
          <div className="bg-card rounded-lg p-8 border border-border hover:shadow-lg transition-shadow">
            <div className="inline-block p-3 bg-orange-100 dark:bg-orange-900 rounded-lg mb-4">
              <Flame className="text-orange-600 dark:text-orange-400" size={24} />
            </div>
            <h3 className="text-xl font-semibold text-foreground mb-3">Streak Tracking</h3>
            <p className="text-muted-foreground">
              Build your learning streaks and maintain consistency with visual progress indicators
            </p>
          </div>

          {/* Feature 5 */}
          <div className="bg-card rounded-lg p-8 border border-border hover:shadow-lg transition-shadow">
            <div className="inline-block p-3 bg-blue-100 dark:bg-blue-900 rounded-lg mb-4">
              <Target className="text-blue-600 dark:text-blue-400" size={24} />
            </div>
            <h3 className="text-xl font-semibold text-foreground mb-3">Subject Management</h3>
            <p className="text-muted-foreground">
              Organize multiple subjects with customizable colors, descriptions, and weekly targets
            </p>
          </div>

          {/* Feature 6 */}
          <div className="bg-card rounded-lg p-8 border border-border hover:shadow-lg transition-shadow">
            <div className="inline-block p-3 bg-green-100 dark:bg-green-900 rounded-lg mb-4">
              <Zap className="text-green-600 dark:text-green-400" size={24} />
            </div>
            <h3 className="text-xl font-semibold text-foreground mb-3">Real-Time Updates</h3>
            <p className="text-muted-foreground">
              See your progress update instantly as you log sessions and track your learning journey
            </p>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-primary/10 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold text-primary mb-2">100%</div>
              <p className="text-muted-foreground">Local Data Storage</p>
            </div>
            <div>
              <div className="text-4xl font-bold text-primary mb-2">AI-Powered</div>
              <p className="text-muted-foreground">Smart Recommendations</p>
            </div>
            <div>
              <div className="text-4xl font-bold text-primary mb-2">Real-Time</div>
              <p className="text-muted-foreground">Progress Tracking</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        <h2 className="text-4xl font-bold text-foreground mb-6">Ready to Transform Your Learning?</h2>
        <p className="text-xl text-muted-foreground mb-8">
          Join students using Planora AI to transform their learning journey
        </p>
        <div className="flex gap-4 justify-center">
          <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground" onClick={() => router.push('/register')}>
            Create Free Account
          </Button>
          <Button size="lg" variant="outline" onClick={() => router.push('/login')}>
            Already a Member? Sign In
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border/50 py-8 text-center text-muted-foreground">
        <p>&copy; 2024 Planora AI. Intelligent Study Platform.</p>
      </footer>
    </div>
  );
}
