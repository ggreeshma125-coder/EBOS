"use client";

import { useState } from 'react';
import type { MoodLog, JournalEntry } from '@/lib/types';
import { BarChart3, BookOpen, BrainCircuit, Sparkles } from 'lucide-react';

import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import MoodCheckIn from '@/components/emotimap/MoodCheckIn';
import EmotionalTimeline from '@/components/emotimap/EmotionalTimeline';
import Journal from '@/components/emotimap/Journal';
import PersonalizedInsights from '@/components/emotimap/PersonalizedInsights';

// Mock data for initial state
const initialMoods: MoodLog[] = [
  { id: '1', date: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000), emotion: 'Joy', intensity: 4, note: 'Had a great morning walk.' },
  { id: '2', date: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000), emotion: 'Neutral', intensity: 3, note: 'A regular workday.' },
  { id: '3', date: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000), emotion: 'Sadness', intensity: 2, note: 'Missing my family.' },
  { id: '4', date: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000), emotion: 'Excitement', intensity: 5, note: 'Starting a new project!' },
];

const initialJournalEntries: JournalEntry[] = [
  { id: '1', date: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000), title: 'Feeling a bit down', content: 'Today felt a little heavy. I think I\'m just homesick. It comes in waves. Writing it down helps to acknowledge it.' },
  { id: '2', date: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000), title: 'New Beginnings', content: 'Kicking off the new project at work has me buzzing with ideas. I feel a surge of creative energy and optimism. I want to channel this into something amazing.' },
];

export default function Home() {
  const [moods, setMoods] = useState<MoodLog[]>(initialMoods);
  const [journalEntries, setJournalEntries] = useState<JournalEntry[]>(initialJournalEntries);

  const addMoodLog = (newLog: Omit<MoodLog, 'id' | 'date'>) => {
    setMoods(prev => [...prev, { ...newLog, id: crypto.randomUUID(), date: new Date() }].sort((a, b) => a.date.getTime() - b.date.getTime()));
  };

  const addJournalEntry = (newEntry: Omit<JournalEntry, 'id' | 'date'>) => {
    setJournalEntries(prev => [...prev, { ...newEntry, id: crypto.randomUUID(), date: new Date() }].sort((a, b) => b.date.getTime() - a.date.getTime()));
  };

  return (
    <div className="flex flex-col h-full bg-background">
      <header className="p-4 sm:p-6 border-b">
        <div className="container mx-auto flex items-center gap-3">
          <BrainCircuit className="w-8 h-8 text-primary" />
          <h1 className="text-2xl sm:text-3xl font-bold font-headline text-foreground">
            EmotiMap
          </h1>
        </div>
      </header>
      <main className="flex-1 overflow-auto p-4 sm:p-6">
        <div className="container mx-auto">
          <Tabs defaultValue="dashboard" className="w-full">
            <TabsList className="grid w-full grid-cols-3 max-w-md mx-auto mb-6">
              <TabsTrigger value="dashboard">
                <BarChart3 className="w-4 h-4 mr-2" />
                Dashboard
              </TabsTrigger>
              <TabsTrigger value="journal">
                <BookOpen className="w-4 h-4 mr-2" />
                Journal
              </TabsTrigger>
              <TabsTrigger value="insights">
                <Sparkles className="w-4 h-4 mr-2" />
                Insights
              </TabsTrigger>
            </TabsList>

            <TabsContent value="dashboard">
              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-5 animate-in fade-in-50">
                <div className="lg:col-span-2">
                  <MoodCheckIn addMoodLog={addMoodLog} />
                </div>
                <div className="lg:col-span-3">
                  <EmotionalTimeline moodLogs={moods} />
                </div>
              </div>
            </TabsContent>

            <TabsContent value="journal" className="animate-in fade-in-50">
              <Journal entries={journalEntries} addJournalEntry={addJournalEntry} />
            </TabsContent>

            <TabsContent value="insights" className="animate-in fade-in-50">
              <PersonalizedInsights moodLogs={moods} journalEntries={journalEntries} />
            </TabsContent>
          </Tabs>
        </div>
      </main>
    </div>
  );
}
