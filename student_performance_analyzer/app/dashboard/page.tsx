'use client';

import React from 'react';
import { useAppData } from '@/lib/app-context';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useRouter } from 'next/navigation';
import { Flame, BookOpen, Zap, TrendingUp, Plus } from 'lucide-react';

export default function DashboardPage() {
  const router = useRouter();
  const { subjects, sessions, streaks, getTotalStats } = useAppData();
  const stats = getTotalStats();

  return (
    <div className="h-full bg-gradient-to-br from-background via-background to-primary/5 p-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-foreground mb-2">Welcome Back!</h1>
          <p className="text-muted-foreground">Keep your learning momentum going strong</p>
        </div>

        {/* Streak & Stats Row */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          {/* Streak Card */}
          <Card className="bg-gradient-to-br from-orange-50 to-red-50 dark:from-orange-950/20 dark:to-red-950/20 border-orange-200 dark:border-orange-800">
            <CardContent className="pt-6">
              <div className="text-center">
                <div className="flex justify-center mb-3">
                  <div className="p-3 bg-orange-100 dark:bg-orange-900 rounded-full">
                    <Flame className="text-orange-600 dark:text-orange-400" size={24} />
                  </div>
                </div>
                <div className="text-3xl font-bold text-orange-600 dark:text-orange-400 mb-1">
                  {streaks.currentStreak}
                </div>
                <div className="text-sm text-muted-foreground">Day Streak</div>
              </div>
            </CardContent>
          </Card>

          {/* Total Hours */}
          <Card>
            <CardContent className="pt-6">
              <div className="text-center">
                <div className="flex justify-center mb-3">
                  <div className="p-3 bg-primary/10 rounded-full">
                    <BookOpen className="text-primary" size={24} />
                  </div>
                </div>
                <div className="text-3xl font-bold text-foreground mb-1">
                  {stats.totalHours}h
                </div>
                <div className="text-sm text-muted-foreground">Total Hours</div>
              </div>
            </CardContent>
          </Card>

          {/* Sessions Count */}
          <Card>
            <CardContent className="pt-6">
              <div className="text-center">
                <div className="flex justify-center mb-3">
                  <div className="p-3 bg-secondary/10 rounded-full">
                    <Zap className="text-secondary" size={24} />
                  </div>
                </div>
                <div className="text-3xl font-bold text-foreground mb-1">
                  {stats.sessionCount}
                </div>
                <div className="text-sm text-muted-foreground">Sessions</div>
              </div>
            </CardContent>
          </Card>

          {/* Longest Streak */}
          <Card>
            <CardContent className="pt-6">
              <div className="text-center">
                <div className="flex justify-center mb-3">
                  <div className="p-3 bg-accent/10 rounded-full">
                    <TrendingUp className="text-accent" size={24} />
                  </div>
                </div>
                <div className="text-3xl font-bold text-foreground mb-1">
                  {streaks.longestStreak}
                </div>
                <div className="text-sm text-muted-foreground">Best Streak</div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Subjects Grid */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-foreground">Your Subjects</h2>
            <Button
              onClick={() => router.push('/dashboard/subjects')}
              className="bg-primary hover:bg-primary/90 text-primary-foreground gap-2"
            >
              <Plus size={18} />
              Add Subject
            </Button>
          </div>

          {subjects.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {subjects.map((subject) => {
                const subjectSessions = sessions.filter(s => s.subjectId === subject.id);
                const totalHours = subjectSessions.reduce((sum, s) => sum + s.duration / 60, 0);

                return (
                  <Card
                    key={subject.id}
                    className="cursor-pointer hover:shadow-lg transition-all"
                    onClick={() => router.push(`/dashboard/subjects/${subject.id}`)}
                  >
                    <CardHeader>
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <CardTitle>{subject.name}</CardTitle>
                          <CardDescription className="mt-2">{subject.description}</CardDescription>
                        </div>
                        <div
                          className="w-12 h-12 rounded-lg flex-shrink-0"
                          style={{ backgroundColor: subject.color + '20', borderLeft: `4px solid ${subject.color}` }}
                        />
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="grid grid-cols-2 gap-4 pt-4 border-t border-border">
                        <div>
                          <div className="text-2xl font-bold text-foreground">
                            {Math.round(totalHours * 10) / 10}h
                          </div>
                          <div className="text-xs text-muted-foreground">Total Hours</div>
                        </div>
                        <div>
                          <div className="text-2xl font-bold text-foreground">
                            {subjectSessions.length}
                          </div>
                          <div className="text-xs text-muted-foreground">Sessions</div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          ) : (
            <Card className="text-center p-8">
              <p className="text-muted-foreground mb-4">No subjects yet. Create your first one!</p>
              <Button
                onClick={() => router.push('/dashboard/subjects')}
                className="bg-primary hover:bg-primary/90 text-primary-foreground"
              >
                Create Your First Subject
              </Button>
            </Card>
          )}
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Button
            onClick={() => router.push('/dashboard/sessions')}
            size="lg"
            className="bg-primary hover:bg-primary/90 text-primary-foreground h-16 text-lg"
          >
            Start New Study Session
          </Button>
          <Button
            onClick={() => router.push('/dashboard/analytics')}
            variant="outline"
            size="lg"
            className="h-16 text-lg"
          >
            View Analytics
          </Button>
        </div>
      </div>
    </div>
  );
}
