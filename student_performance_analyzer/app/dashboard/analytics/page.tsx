'use client';

import React from 'react';
import { useAppData } from '@/lib/app-context';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';

export default function AnalyticsPage() {
  const { subjects, sessions } = useAppData();

  // Prepare data for different charts
  const subjectData = subjects.map((subject) => {
    const subjectSessions = sessions.filter(s => s.subjectId === subject.id);
    const totalHours = subjectSessions.reduce((sum, s) => sum + s.duration / 60, 0);
    return {
      name: subject.name,
      hours: Math.round(totalHours * 10) / 10,
      sessions: subjectSessions.length,
    };
  });

  // Weekly study data
  const weeklyData = Array.from({ length: 7 }, (_, i) => {
    const date = new Date(Date.now() - (6 - i) * 24 * 60 * 60 * 1000);
    const dateStr = date.toISOString().split('T')[0];
    const daySessions = sessions.filter(s => s.date === dateStr);
    const hours = daySessions.reduce((sum, s) => sum + s.duration / 60, 0);
    return {
      day: date.toLocaleDateString('en-US', { weekday: 'short' }),
      hours: Math.round(hours * 10) / 10,
    };
  });

  // Difficulty distribution
  const difficultyData = [
    {
      name: 'Easy',
      value: sessions.filter(s => s.difficulty === 'easy').length,
    },
    {
      name: 'Medium',
      value: sessions.filter(s => s.difficulty === 'medium').length,
    },
    {
      name: 'Hard',
      value: sessions.filter(s => s.difficulty === 'hard').length,
    },
  ];

  const colors = ['#00D9FF', '#FFA500', '#FF6B9D'];
  const COLORS_CHART = {
    chart1: '#6B5BFF',
    chart2: '#00D9FF',
    chart3: '#FF6B9D',
    chart4: '#FFA500',
    chart5: '#00FF6B',
  };

  const getTotalStats = () => {
    const totalHours = sessions.reduce((sum, s) => sum + s.duration / 60, 0);
    const avgSessionLength = sessions.length > 0 ? Math.round((totalHours / sessions.length) * 10) / 10 : 0;
    return {
      totalHours: Math.round(totalHours * 10) / 10,
      sessionCount: sessions.length,
      avgSessionLength,
    };
  };

  const stats = getTotalStats();

  return (
    <div className="p-8 bg-gradient-to-br from-background via-background to-primary/5 min-h-screen">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-foreground mb-2">Analytics</h1>
          <p className="text-muted-foreground">Visualize your learning progress and patterns</p>
        </div>

        {/* Summary Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <Card>
            <CardContent className="pt-6">
              <div>
                <div className="text-3xl font-bold text-foreground mb-1">{stats.totalHours}h</div>
                <div className="text-sm text-muted-foreground">Total Study Hours</div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div>
                <div className="text-3xl font-bold text-foreground mb-1">{stats.sessionCount}</div>
                <div className="text-sm text-muted-foreground">Total Sessions</div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div>
                <div className="text-3xl font-bold text-foreground mb-1">{stats.avgSessionLength}h</div>
                <div className="text-sm text-muted-foreground">Average Session Length</div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Charts Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          {/* Hours by Subject */}
          <Card>
            <CardHeader>
              <CardTitle>Study Hours by Subject</CardTitle>
              <CardDescription>Total hours spent on each subject</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={subjectData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                  <XAxis dataKey="name" stroke="var(--muted-foreground)" />
                  <YAxis stroke="var(--muted-foreground)" />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'var(--background)',
                      border: '1px solid var(--border)',
                      borderRadius: '8px',
                    }}
                    labelStyle={{ color: 'var(--foreground)' }}
                  />
                  <Bar dataKey="hours" fill={COLORS_CHART.chart1} radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Weekly Study Time */}
          <Card>
            <CardHeader>
              <CardTitle>Weekly Study Time</CardTitle>
              <CardDescription>Hours studied in the past 7 days</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={weeklyData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                  <XAxis dataKey="day" stroke="var(--muted-foreground)" />
                  <YAxis stroke="var(--muted-foreground)" />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'var(--background)',
                      border: '1px solid var(--border)',
                      borderRadius: '8px',
                    }}
                    labelStyle={{ color: 'var(--foreground)' }}
                  />
                  <Line
                    type="monotone"
                    dataKey="hours"
                    stroke={COLORS_CHART.chart2}
                    strokeWidth={3}
                    dot={{ fill: COLORS_CHART.chart2, r: 5 }}
                    activeDot={{ r: 7 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Difficulty Distribution */}
          <Card>
            <CardHeader>
              <CardTitle>Study Session Difficulty</CardTitle>
              <CardDescription>Distribution of easy, medium, and hard sessions</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={difficultyData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, value }) => `${name}: ${value}`}
                    outerRadius={100}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {difficultyData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={colors[index]} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'var(--background)',
                      border: '1px solid var(--border)',
                      borderRadius: '8px',
                    }}
                    labelStyle={{ color: 'var(--foreground)' }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Sessions by Subject */}
          <Card>
            <CardHeader>
              <CardTitle>Sessions by Subject</CardTitle>
              <CardDescription>Number of study sessions per subject</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={subjectData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                  <XAxis dataKey="name" stroke="var(--muted-foreground)" />
                  <YAxis stroke="var(--muted-foreground)" />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'var(--background)',
                      border: '1px solid var(--border)',
                      borderRadius: '8px',
                    }}
                    labelStyle={{ color: 'var(--foreground)' }}
                  />
                  <Bar dataKey="sessions" fill={COLORS_CHART.chart3} radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
