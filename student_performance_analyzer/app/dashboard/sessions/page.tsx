'use client';

import React, { useState } from 'react';
import { useAppData } from '@/lib/app-context';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { FieldGroup, Field, FieldLabel } from '@/components/ui/field';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Plus, Trash2, Calendar, Clock, BarChart3 } from 'lucide-react';

export default function SessionsPage() {
  const { subjects, sessions, addSession, deleteSession } = useAppData();
  const [open, setOpen] = useState(false);
  const [formData, setFormData] = useState({
    subjectId: '',
    date: new Date().toISOString().split('T')[0],
    duration: '',
    notes: '',
    difficulty: 'medium' as 'easy' | 'medium' | 'hard',
  });

  const handleAddSession = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.subjectId || !formData.duration) {
      alert('Please fill all required fields');
      return;
    }

    addSession({
      subjectId: formData.subjectId,
      date: formData.date,
      duration: parseInt(formData.duration),
      notes: formData.notes,
      difficulty: formData.difficulty,
    });

    setFormData({
      subjectId: '',
      date: new Date().toISOString().split('T')[0],
      duration: '',
      notes: '',
      difficulty: 'medium',
    });
    setOpen(false);
  };

  const getSubjectName = (subjectId: string) => {
    return subjects.find(s => s.id === subjectId)?.name || 'Unknown Subject';
  };

  const getSubjectColor = (subjectId: string) => {
    return subjects.find(s => s.id === subjectId)?.color || '#6B5BFF';
  };

  const sortedSessions = [...sessions].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'easy':
        return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200';
      case 'medium':
        return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200';
      case 'hard':
        return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="p-8 bg-gradient-to-br from-background via-background to-primary/5 min-h-screen">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-4xl font-bold text-foreground mb-2">Study Sessions</h1>
            <p className="text-muted-foreground">Track and manage your study sessions</p>
          </div>
          <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
              <Button className="bg-primary hover:bg-primary/90 text-primary-foreground gap-2">
                <Plus size={18} />
                Log Session
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Log Study Session</DialogTitle>
                <DialogDescription>
                  Record your study session details
                </DialogDescription>
              </DialogHeader>
              <form onSubmit={handleAddSession} className="space-y-4">
                <FieldGroup>
                  <Field>
                    <FieldLabel htmlFor="subject">Subject</FieldLabel>
                    <Select value={formData.subjectId} onValueChange={(val) => setFormData({ ...formData, subjectId: val })}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select a subject" />
                      </SelectTrigger>
                      <SelectContent>
                        {subjects.map((s) => (
                          <SelectItem key={s.id} value={s.id}>
                            {s.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </Field>
                </FieldGroup>

                <FieldGroup>
                  <Field>
                    <FieldLabel htmlFor="date">Date</FieldLabel>
                    <Input
                      id="date"
                      type="date"
                      value={formData.date}
                      onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                      required
                    />
                  </Field>
                </FieldGroup>

                <FieldGroup>
                  <Field>
                    <FieldLabel htmlFor="duration">Duration (minutes)</FieldLabel>
                    <Input
                      id="duration"
                      type="number"
                      placeholder="60"
                      value={formData.duration}
                      onChange={(e) => setFormData({ ...formData, duration: e.target.value })}
                      required
                    />
                  </Field>
                </FieldGroup>

                <FieldGroup>
                  <Field>
                    <FieldLabel htmlFor="difficulty">Difficulty</FieldLabel>
                    <Select value={formData.difficulty} onValueChange={(val) => setFormData({ ...formData, difficulty: val as any })}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="easy">Easy</SelectItem>
                        <SelectItem value="medium">Medium</SelectItem>
                        <SelectItem value="hard">Hard</SelectItem>
                      </SelectContent>
                    </Select>
                  </Field>
                </FieldGroup>

                <FieldGroup>
                  <Field>
                    <FieldLabel htmlFor="notes">Notes</FieldLabel>
                    <Input
                      id="notes"
                      placeholder="What did you study?"
                      value={formData.notes}
                      onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                    />
                  </Field>
                </FieldGroup>

                <Button type="submit" className="w-full bg-primary hover:bg-primary/90 text-primary-foreground">
                  Log Session
                </Button>
              </form>
            </DialogContent>
          </Dialog>
        </div>

        {/* Sessions List */}
        {sortedSessions.length > 0 ? (
          <div className="space-y-3">
            {sortedSessions.map((session) => (
              <Card key={session.id} className="hover:shadow-md transition-shadow">
                <CardContent className="pt-6">
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-4">
                        <div
                          className="w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0"
                          style={{ backgroundColor: getSubjectColor(session.subjectId) + '20', borderLeft: `4px solid ${getSubjectColor(session.subjectId)}` }}
                        >
                          <BarChart3 size={24} style={{ color: getSubjectColor(session.subjectId) }} />
                        </div>
                        <div className="flex-1">
                          <h3 className="font-semibold text-foreground">{getSubjectName(session.subjectId)}</h3>
                          {session.notes && (
                            <p className="text-sm text-muted-foreground mt-1">{session.notes}</p>
                          )}
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-6 flex-shrink-0">
                      <div className="text-right">
                        <div className="flex items-center gap-2 text-foreground mb-2">
                          <Calendar size={16} className="text-muted-foreground" />
                          <span className="text-sm">{new Date(session.date).toLocaleDateString()}</span>
                        </div>
                        <div className="flex items-center gap-2 text-foreground">
                          <Clock size={16} className="text-muted-foreground" />
                          <span className="text-sm">{session.duration} min</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className={`px-3 py-1 rounded-full text-xs font-medium ${getDifficultyColor(session.difficulty)}`}>
                          {session.difficulty}
                        </span>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => deleteSession(session.id)}
                          className="text-destructive hover:text-destructive hover:bg-destructive/10"
                        >
                          <Trash2 size={18} />
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <Card className="text-center p-8">
            <p className="text-muted-foreground mb-4">No study sessions yet. Start logging your learning!</p>
            <Button
              onClick={() => setOpen(true)}
              className="bg-primary hover:bg-primary/90 text-primary-foreground gap-2"
            >
              <Plus size={18} />
              Log Your First Session
            </Button>
          </Card>
        )}
      </div>
    </div>
  );
}
