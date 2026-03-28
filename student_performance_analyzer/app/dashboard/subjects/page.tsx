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
import { Plus, Trash2, BookOpen, Clock } from 'lucide-react';

const SUBJECT_COLORS = [
  '#6B5BFF',
  '#00D9FF',
  '#FF6B9D',
  '#FFA500',
  '#00FF6B',
  '#FF3B30',
  '#30B0FF',
  '#FFD700',
];

export default function SubjectsPage() {
  const { subjects, addSubject, deleteSubject, sessions } = useAppData();
  const [open, setOpen] = useState(false);
  const [selectedColor, setSelectedColor] = useState(SUBJECT_COLORS[0]);
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    targetHoursPerWeek: '5',
  });

  const handleAddSubject = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name) {
      alert('Subject name is required');
      return;
    }

    addSubject({
      name: formData.name,
      description: formData.description,
      color: selectedColor,
      targetHoursPerWeek: parseInt(formData.targetHoursPerWeek),
    });

    setFormData({ name: '', description: '', targetHoursPerWeek: '5' });
    setSelectedColor(SUBJECT_COLORS[0]);
    setOpen(false);
  };

  const getSubjectStats = (subjectId: string) => {
    const subjectSessions = sessions.filter(s => s.subjectId === subjectId);
    const totalHours = subjectSessions.reduce((sum, s) => sum + s.duration / 60, 0);
    return {
      totalHours: Math.round(totalHours * 10) / 10,
      sessionCount: subjectSessions.length,
    };
  };

  return (
    <div className="p-8 bg-gradient-to-br from-background via-background to-primary/5 min-h-screen">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-4xl font-bold text-foreground mb-2">Subjects</h1>
            <p className="text-muted-foreground">Organize and manage your study subjects</p>
          </div>
          <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
              <Button className="bg-primary hover:bg-primary/90 text-primary-foreground gap-2">
                <Plus size={18} />
                Add Subject
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Create New Subject</DialogTitle>
                <DialogDescription>
                  Add a new subject to track your learning
                </DialogDescription>
              </DialogHeader>
              <form onSubmit={handleAddSubject} className="space-y-4">
                <FieldGroup>
                  <Field>
                    <FieldLabel htmlFor="name">Subject Name</FieldLabel>
                    <Input
                      id="name"
                      placeholder="e.g., Advanced Mathematics"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      required
                    />
                  </Field>
                </FieldGroup>

                <FieldGroup>
                  <Field>
                    <FieldLabel htmlFor="description">Description</FieldLabel>
                    <Input
                      id="description"
                      placeholder="What will you learn in this subject?"
                      value={formData.description}
                      onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    />
                  </Field>
                </FieldGroup>

                <FieldGroup>
                  <Field>
                    <FieldLabel htmlFor="hours">Target Hours Per Week</FieldLabel>
                    <Input
                      id="hours"
                      type="number"
                      min="1"
                      max="100"
                      value={formData.targetHoursPerWeek}
                      onChange={(e) => setFormData({ ...formData, targetHoursPerWeek: e.target.value })}
                    />
                  </Field>
                </FieldGroup>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-3">
                    Subject Color
                  </label>
                  <div className="grid grid-cols-4 gap-3">
                    {SUBJECT_COLORS.map((color) => (
                      <button
                        key={color}
                        onClick={() => setSelectedColor(color)}
                        className={`w-full aspect-square rounded-lg transition-all ${
                          selectedColor === color ? 'ring-2 ring-offset-2 ring-primary scale-110' : ''
                        }`}
                        style={{ backgroundColor: color }}
                      />
                    ))}
                  </div>
                </div>

                <Button type="submit" className="w-full bg-primary hover:bg-primary/90 text-primary-foreground">
                  Create Subject
                </Button>
              </form>
            </DialogContent>
          </Dialog>
        </div>

        {/* Subjects Grid */}
        {subjects.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {subjects.map((subject) => {
              const stats = getSubjectStats(subject.id);

              return (
                <Card
                  key={subject.id}
                  className="hover:shadow-lg transition-all"
                >
                  <CardHeader>
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex-1">
                        <CardTitle>{subject.name}</CardTitle>
                        <CardDescription className="mt-2">{subject.description}</CardDescription>
                      </div>
                      <div
                        className="w-12 h-12 rounded-lg flex-shrink-0 flex items-center justify-center"
                        style={{ backgroundColor: subject.color + '20', borderLeft: `4px solid ${subject.color}` }}
                      >
                        <BookOpen size={24} style={{ color: subject.color }} />
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {/* Target Hours */}
                      <div className="flex items-center gap-2 text-sm">
                        <Clock size={16} className="text-muted-foreground" />
                        <span className="text-muted-foreground">Target:</span>
                        <span className="font-semibold text-foreground">{subject.targetHoursPerWeek}h/week</span>
                      </div>

                      {/* Stats */}
                      <div className="grid grid-cols-2 gap-4 pt-4 border-t border-border">
                        <div>
                          <div className="text-2xl font-bold text-foreground">{stats.totalHours}h</div>
                          <div className="text-xs text-muted-foreground">Total Hours</div>
                        </div>
                        <div>
                          <div className="text-2xl font-bold text-foreground">{stats.sessionCount}</div>
                          <div className="text-xs text-muted-foreground">Sessions</div>
                        </div>
                      </div>

                      {/* Actions */}
                      <div className="pt-2 flex gap-2">
                        <Button
                          variant="outline"
                          size="sm"
                          className="flex-1"
                          onClick={() => {
                            // Navigate to subject detail
                          }}
                        >
                          View Details
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => deleteSubject(subject.id)}
                          className="text-destructive hover:text-destructive hover:bg-destructive/10"
                        >
                          <Trash2 size={18} />
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        ) : (
          <Card className="text-center p-12">
            <BookOpen className="w-16 h-16 mx-auto text-muted-foreground mb-4" />
            <p className="text-muted-foreground mb-4 text-lg">No subjects yet. Start by creating one!</p>
            <Button
              onClick={() => setOpen(true)}
              className="bg-primary hover:bg-primary/90 text-primary-foreground gap-2"
            >
              <Plus size={18} />
              Create Your First Subject
            </Button>
          </Card>
        )}
      </div>
    </div>
  );
}
