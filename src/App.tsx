import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { DailyLessonView } from './components/DailyLessonView';
import { PracticeTestView } from './components/PracticeTestView';
import { SpacedReviewView } from './components/SpacedReviewView';
import { StatisticsView } from './components/StatisticsView';
import { VoiceMirrorModal } from './components/VoiceMirrorModal';
import { VoiceMirrorView } from './components/VoiceMirrorView';
import { BookIngestionModal } from './components/BookIngestionModal';
import { AirtableSettingsModal } from './components/AirtableSettingsModal';
import { UserAuthModal } from './components/UserAuthModal';

import { Lesson, Question, UserProfile } from './types';
import { getUserProfile, saveUserProfile } from './lib/storage';
import { fetchLessonsAirtable, checkServerAirtableConfig } from './lib/airtable';
import { INITIAL_LESSONS } from './data/initialBank';

export default function App() {
  const [activeView, setActiveView] = useState<string>('daily');
  const [profile, setProfile] = useState<UserProfile>(() => getUserProfile());
  const [lessons, setLessons] = useState<Lesson[]>(INITIAL_LESSONS);
  const [airtableConnected, setAirtableConnected] = useState<boolean>(false);

  // Modals state
  const [isAirtableModalOpen, setIsAirtableModalOpen] = useState(false);
  const [isUserModalOpen, setIsUserModalOpen] = useState(false);
  const [isIngestModalOpen, setIsIngestModalOpen] = useState(false);
  const [isVoiceMirrorOpen, setIsVoiceMirrorOpen] = useState(false);
  const [voiceQuestion, setVoiceQuestion] = useState<Question | null>(null);

  // Initial load
  useEffect(() => {
    // Check Airtable configuration
    checkServerAirtableConfig().then((cfg) => {
      if (cfg.configured) {
        setAirtableConnected(true);
      }
    });

    // Load lessons
    fetchLessonsAirtable().then((loaded) => {
      if (loaded && loaded.length > 0) {
        setLessons(loaded);
      }
    });
  }, []);

  const handleUpdateProfile = (newProfile: UserProfile) => {
    setProfile(newProfile);
    saveUserProfile(newProfile);
  };

  const handleOpenVoiceMirror = (q: Question) => {
    setVoiceQuestion(q);
    setIsVoiceMirrorOpen(true);
  };

  const handleAddIngestedLessons = (newLessons: Lesson[]) => {
    setLessons((prev) => [...newLessons, ...prev]);
    setActiveView('daily');
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 flex flex-col font-sans transition-colors pb-20 md:pb-12">
      
      {/* Top Header & Navigation */}
      <Navbar
        activeView={activeView}
        setActiveView={setActiveView}
        profile={profile}
        airtableConnected={airtableConnected}
        onOpenAirtableSettings={() => setIsAirtableModalOpen(true)}
        onOpenUserModal={() => setIsUserModalOpen(true)}
        onOpenIngestModal={() => setIsIngestModalOpen(true)}
      />

      {/* Main Content Router */}
      <main className="flex-1">
        {activeView === 'daily' && (
          <DailyLessonView
            lessons={lessons}
            profile={profile}
            onUpdateProfile={handleUpdateProfile}
            onOpenVoiceMirror={handleOpenVoiceMirror}
            onNavigateToExam={() => setActiveView('exam')}
          />
        )}

        {activeView === 'exam' && (
          <PracticeTestView
            profile={profile}
            onUpdateProfile={handleUpdateProfile}
          />
        )}

        {activeView === 'spaced' && (
          <SpacedReviewView
            profile={profile}
            onUpdateProfile={handleUpdateProfile}
          />
        )}

        {activeView === 'stats' && (
          <StatisticsView profile={profile} />
        )}

        {activeView === 'voice' && (
          <VoiceMirrorView
            onOpenVoiceMirrorModal={(q) => handleOpenVoiceMirror(q)}
          />
        )}
      </main>

      {/* Modals */}
      <AirtableSettingsModal
        isOpen={isAirtableModalOpen}
        onClose={() => setIsAirtableModalOpen(false)}
        onConnectionStatusChange={setAirtableConnected}
      />

      <UserAuthModal
        isOpen={isUserModalOpen}
        onClose={() => setIsUserModalOpen(false)}
        profile={profile}
        onUpdateProfile={handleUpdateProfile}
      />

      <BookIngestionModal
        isOpen={isIngestModalOpen}
        onClose={() => setIsIngestModalOpen(false)}
        onAddIngestedLessons={handleAddIngestedLessons}
      />

      <VoiceMirrorModal
        question={voiceQuestion}
        isOpen={isVoiceMirrorOpen}
        onClose={() => setIsVoiceMirrorOpen(false)}
      />
    </div>
  );
}
