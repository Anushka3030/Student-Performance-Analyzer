'use client';

import React, { useState } from 'react';
import { useAppData } from '@/lib/app-context';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Spinner } from '@/components/ui/spinner';
import { Lightbulb, RefreshCw, Zap } from 'lucide-react';

export default function RecommendationsPage() {
  const { subjects, sessions, streaks } = useAppData();
  const [recommendations, setRecommendations] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const generateRecommendations = async () => {
    setLoading(true);
    setError('');
    setRecommendations('');

    try {
      const response = await fetch('/api/recommendations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          subjects,
          sessions,
          streaks,
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to generate recommendations');
      }

      const data = await response.json();
      setRecommendations(data.recommendations);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-8 bg-gradient-to-br from-background via-background to-primary/5 min-h-screen">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-foreground mb-2 flex items-center gap-2">
            <Lightbulb className="text-primary" size={32} />
            AI-Powered Recommendations
          </h1>
          <p className="text-muted-foreground">Get personalized study suggestions based on your learning patterns</p>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <Card>
            <CardContent className="pt-6">
              <div className="text-center">
                <div className="text-3xl font-bold text-foreground mb-1">{subjects.length}</div>
                <div className="text-sm text-muted-foreground">Subjects Tracked</div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="text-center">
                <div className="text-3xl font-bold text-foreground mb-1">{sessions.length}</div>
                <div className="text-sm text-muted-foreground">Study Sessions</div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="text-center">
                <div className="text-3xl font-bold text-orange-600 mb-1">{streaks.currentStreak}🔥</div>
                <div className="text-sm text-muted-foreground">Day Streak</div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Recommendation Card */}
        <Card className="border-primary/20 bg-gradient-to-br from-primary/5 to-secondary/5 mb-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Zap className="text-primary" size={24} />
              Your Personalized Study Plan
            </CardTitle>
            <CardDescription>
              {recommendations 
                ? 'Here are AI-generated recommendations tailored to your learning style'
                : 'Click below to generate personalized recommendations based on your study data'
              }
            </CardDescription>
          </CardHeader>
          <CardContent>
            {error && (
              <div className="bg-destructive/10 text-destructive rounded-lg p-4 mb-4">
                {error}
              </div>
            )}

            {recommendations && (
              <div className="prose prose-sm dark:prose-invert max-w-none">
                <div className="bg-card rounded-lg p-6 border border-border">
                  <div className="text-foreground whitespace-pre-wrap leading-relaxed">
                    {recommendations.split('\n').map((paragraph, idx) => (
                      <div key={idx} className="mb-4">
                        {paragraph}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {!recommendations && !loading && (
              <div className="text-center py-8">
                <div className="inline-block p-3 bg-primary/10 rounded-full mb-4">
                  <Lightbulb className="text-primary" size={32} />
                </div>
                <p className="text-muted-foreground mb-6">
                  Analyze your study habits and get tailored recommendations to improve your learning
                </p>
                <Button
                  onClick={generateRecommendations}
                  className="bg-primary hover:bg-primary/90 text-primary-foreground gap-2"
                  disabled={loading}
                >
                  <RefreshCw size={18} />
                  Generate Recommendations
                </Button>
              </div>
            )}

            {loading && (
              <div className="text-center py-12">
                <div className="flex justify-center mb-4">
                  <Spinner />
                </div>
                <p className="text-muted-foreground">Analyzing your study patterns...</p>
              </div>
            )}

            {recommendations && (
              <Button
                onClick={generateRecommendations}
                variant="outline"
                className="w-full mt-6 gap-2"
                disabled={loading}
              >
                <RefreshCw size={18} />
                Refresh Recommendations
              </Button>
            )}
          </CardContent>
        </Card>

        {/* Tips Section */}
        <Card>
          <CardHeader>
            <CardTitle>Tips for Better Results</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-3">
              <li className="flex gap-3">
                <span className="text-primary font-bold flex-shrink-0">1.</span>
                <span className="text-foreground">Log all your study sessions consistently for more accurate recommendations</span>
              </li>
              <li className="flex gap-3">
                <span className="text-primary font-bold flex-shrink-0">2.</span>
                <span className="text-foreground">Include detailed notes about what you studied to get better insights</span>
              </li>
              <li className="flex gap-3">
                <span className="text-primary font-bold flex-shrink-0">3.</span>
                <span className="text-foreground">Set realistic target hours per week for each subject</span>
              </li>
              <li className="flex gap-3">
                <span className="text-primary font-bold flex-shrink-0">4.</span>
                <span className="text-foreground">Review recommendations regularly to track progress and adjust your study plan</span>
              </li>
            </ul>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
