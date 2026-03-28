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
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from '@/components/ui/alert-dialog';
import { Plus, Trash2, Edit, BarChart3, Users, Settings } from 'lucide-react';

export default function AdminPage() {
  const { subjects, sessions, addSubject, deleteSubject, deleteSession } = useAppData();
  const [selectedSubject, setSelectedSubject] = useState<string | null>(null);

  return (
    <div className="p-8 bg-gradient-to-br from-background via-background to-primary/5 min-h-screen">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-foreground mb-2 flex items-center gap-2">
            <Settings className="text-primary" size={32} />
            Admin Panel
          </h1>
          <p className="text-muted-foreground">Manage subjects, sessions, and system settings</p>
        </div>

        <Tabs defaultValue="subjects" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="subjects">Subjects</TabsTrigger>
            <TabsTrigger value="sessions">Sessions</TabsTrigger>
            <TabsTrigger value="settings">Settings</TabsTrigger>
          </TabsList>

          {/* Subjects Tab */}
          <TabsContent value="subjects" className="space-y-6">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <div>
                  <CardTitle>Subject Management</CardTitle>
                  <CardDescription>Create, edit, and delete study subjects</CardDescription>
                </div>
                <Dialog>
                  <DialogTrigger asChild>
                    <Button className="bg-primary hover:bg-primary/90 text-primary-foreground gap-2">
                      <Plus size={18} />
                      Add Subject
                    </Button>
                  </DialogTrigger>
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle>Create New Subject</DialogTitle>
                    </DialogHeader>
                    <SubjectForm onSuccess={() => {}} />
                  </DialogContent>
                </Dialog>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {subjects.map((subject) => (
                    <div
                      key={subject.id}
                      className="flex items-center justify-between p-4 border border-border rounded-lg hover:bg-muted/50 transition"
                    >
                      <div className="flex items-center gap-4">
                        <div
                          className="w-12 h-12 rounded-lg"
                          style={{
                            backgroundColor: subject.color + '30',
                            borderLeft: `4px solid ${subject.color}`,
                          }}
                        />
                        <div>
                          <h3 className="font-semibold text-foreground">{subject.name}</h3>
                          <p className="text-sm text-muted-foreground">{subject.description}</p>
                          <p className="text-xs text-muted-foreground">
                            Target: {subject.targetHoursPerWeek}h/week
                          </p>
                        </div>
                      </div>
                      <AlertDialog>
                        <AlertDialogTrigger asChild>
                          <Button
                            variant="ghost"
                            size="sm"
                            className="text-destructive hover:text-destructive hover:bg-destructive/10"
                          >
                            <Trash2 size={18} />
                          </Button>
                        </AlertDialogTrigger>
                        <AlertDialogContent>
                          <AlertDialogHeader>
                            <AlertDialogTitle>Delete Subject?</AlertDialogTitle>
                            <AlertDialogDescription>
                              This will delete "{subject.name}" and all associated sessions. This action cannot be undone.
                            </AlertDialogDescription>
                          </AlertDialogHeader>
                          <AlertDialogAction onClick={() => deleteSubject(subject.id)} className="bg-destructive hover:bg-destructive/90">
                            Delete
                          </AlertDialogAction>
                          <AlertDialogCancel>Cancel</AlertDialogCancel>
                        </AlertDialogContent>
                      </AlertDialog>
                    </div>
                  ))}
                  {subjects.length === 0 && (
                    <p className="text-center text-muted-foreground py-8">No subjects created yet</p>
                  )}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Sessions Tab */}
          <TabsContent value="sessions" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Session Management</CardTitle>
                <CardDescription>View and manage all study sessions</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3 max-h-96 overflow-y-auto">
                  {sessions.map((session) => {
                    const subject = subjects.find(s => s.id === session.subjectId);
                    return (
                      <div
                        key={session.id}
                        className="flex items-center justify-between p-4 border border-border rounded-lg hover:bg-muted/50 transition"
                      >
                        <div>
                          <h3 className="font-semibold text-foreground">{subject?.name || 'Unknown'}</h3>
                          <p className="text-sm text-muted-foreground">
                            {session.duration} min • {session.date} • {session.difficulty}
                          </p>
                          {session.notes && (
                            <p className="text-xs text-muted-foreground mt-1">{session.notes}</p>
                          )}
                        </div>
                        <AlertDialog>
                          <AlertDialogTrigger asChild>
                            <Button
                              variant="ghost"
                              size="sm"
                              className="text-destructive hover:text-destructive hover:bg-destructive/10"
                            >
                              <Trash2 size={18} />
                            </Button>
                          </AlertDialogTrigger>
                          <AlertDialogContent>
                            <AlertDialogHeader>
                              <AlertDialogTitle>Delete Session?</AlertDialogTitle>
                              <AlertDialogDescription>
                                This will remove this study session from your records. This action cannot be undone.
                              </AlertDialogDescription>
                            </AlertDialogHeader>
                            <AlertDialogAction onClick={() => deleteSession(session.id)} className="bg-destructive hover:bg-destructive/90">
                              Delete
                            </AlertDialogAction>
                            <AlertDialogCancel>Cancel</AlertDialogCancel>
                          </AlertDialogContent>
                        </AlertDialog>
                      </div>
                    );
                  })}
                  {sessions.length === 0 && (
                    <p className="text-center text-muted-foreground py-8">No sessions recorded yet</p>
                  )}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Settings Tab */}
          <TabsContent value="settings" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>System Settings</CardTitle>
                <CardDescription>Configure application preferences</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <h3 className="font-semibold text-foreground mb-4">Statistics</h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="p-4 border border-border rounded-lg">
                      <div className="text-sm text-muted-foreground mb-1">Total Subjects</div>
                      <div className="text-3xl font-bold text-foreground">{subjects.length}</div>
                    </div>
                    <div className="p-4 border border-border rounded-lg">
                      <div className="text-sm text-muted-foreground mb-1">Total Sessions</div>
                      <div className="text-3xl font-bold text-foreground">{sessions.length}</div>
                    </div>
                    <div className="p-4 border border-border rounded-lg">
                      <div className="text-sm text-muted-foreground mb-1">Total Hours</div>
                      <div className="text-3xl font-bold text-foreground">
                        {Math.round((sessions.reduce((sum, s) => sum + s.duration / 60, 0)) * 10) / 10}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="border-t border-border pt-6">
                  <h3 className="font-semibold text-foreground mb-4">Export Data</h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    Download your study data in JSON format for backup or analysis
                  </p>
                  <Button
                    onClick={() => {
                      const data = { subjects, sessions };
                      const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
                      const url = URL.createObjectURL(blob);
                      const a = document.createElement('a');
                      a.href = url;
                      a.download = `study-data-${new Date().toISOString().split('T')[0]}.json`;
                      a.click();
                    }}
                    variant="outline"
                  >
                    Export as JSON
                  </Button>
                </div>

                <div className="border-t border-border pt-6">
                  <h3 className="font-semibold text-foreground mb-2">About</h3>
                  <p className="text-sm text-muted-foreground">
                    AI Study Planner v1.0 • Built with Next.js, React, and AI SDK • All data is stored locally in your browser
                  </p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}

function SubjectForm({ onSuccess }: { onSuccess: () => void }) {
  const { addSubject } = useAppData();
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [targetHours, setTargetHours] = useState('5');
  const [color, setColor] = useState('#6B5BFF');

  const colors = [
    '#6B5BFF', '#00D9FF', '#FF6B9D', '#FFA500',
    '#00FF6B', '#FF3B30', '#30B0FF', '#FFD700',
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name) {
      alert('Name is required');
      return;
    }
    addSubject({
      name,
      description,
      color,
      targetHoursPerWeek: parseInt(targetHours),
    });
    setName('');
    setDescription('');
    setTargetHours('5');
    setColor('#6B5BFF');
    onSuccess();
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <FieldGroup>
        <Field>
          <FieldLabel htmlFor="name">Subject Name</FieldLabel>
          <Input
            id="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g., Advanced Mathematics"
            required
          />
        </Field>
      </FieldGroup>

      <FieldGroup>
        <Field>
          <FieldLabel htmlFor="description">Description</FieldLabel>
          <Input
            id="description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="What will you learn?"
          />
        </Field>
      </FieldGroup>

      <FieldGroup>
        <Field>
          <FieldLabel htmlFor="hours">Target Hours Per Week</FieldLabel>
          <Input
            id="hours"
            type="number"
            value={targetHours}
            onChange={(e) => setTargetHours(e.target.value)}
            min="1"
          />
        </Field>
      </FieldGroup>

      <div>
        <label className="text-sm font-medium text-foreground mb-3 block">Color</label>
        <div className="grid grid-cols-4 gap-2">
          {colors.map((c) => (
            <button
              key={c}
              onClick={() => setColor(c)}
              className={`w-10 h-10 rounded-lg transition-all ${
                color === c ? 'ring-2 ring-offset-2 ring-primary' : ''
              }`}
              style={{ backgroundColor: c }}
            />
          ))}
        </div>
      </div>

      <Button type="submit" className="w-full bg-primary hover:bg-primary/90 text-primary-foreground">
        Create Subject
      </Button>
    </form>
  );
}
