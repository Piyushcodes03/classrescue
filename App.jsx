import React, { useState } from 'react';
import { CheckCircle2, Info, X, XCircle } from 'lucide-react';
import { AppProvider, useApp } from './context/AppContext';
import Header from './components/Header';
import FloatingDock from './components/FloatingDock';
import FloatingRescueStudio from './components/FloatingRescueStudio';
import NotificationDrawer from './components/NotificationDrawer';
import DisruptionSimulatorModal from './components/DisruptionSimulatorModal';
import ConfirmDialog from './components/ConfirmDialog';
import Dashboard from './pages/Dashboard';
import ActivityLog from './pages/ActivityLog';
import Notifications from './pages/Notifications';

function ToastBanner() {
  const { toast, dismissToast } = useApp();
  if (!toast) return null;

  const styles =
    toast.type === 'error'
      ? 'border-rose-500/40 bg-[#1B0F18]/95 text-rose-100'
      : toast.type === 'info'
      ? 'border-white/15 bg-[#0D192E]/95 text-slate-100'
      : 'border-teal-500/40 bg-[#0A1F24]/95 text-teal-100';

  const Icon =
    toast.type === 'error' ? XCircle : toast.type === 'info' ? Info : CheckCircle2;

  return (
    <div className="fixed bottom-20 md:bottom-24 right-4 z-50 max-w-md w-[calc(100vw-2rem)]">
      <div
        role="status"
        className={`flex items-start gap-3 rounded-2xl border p-4 shadow-2xl backdrop-blur-xl ${styles}`}
      >
        <Icon
          className={`h-5 w-5 shrink-0 mt-0.5 ${
            toast.type === 'error'
              ? 'text-[#FB7185]'
              : toast.type === 'info'
              ? 'text-slate-300'
              : 'text-[#2DD4BF]'
          }`}
        />
        <p className="flex-1 text-xs sm:text-sm font-medium leading-snug">{toast.message}</p>
        <button
          type="button"
          onClick={dismissToast}
          className="rounded-lg p-1 text-slate-400 hover:bg-white/10 hover:text-white"
          aria-label="Dismiss notification"
        >
          <X className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}

function AppShell() {
  const { activePage, resetDemoData } = useApp();
  const [resetConfirmOpen, setResetConfirmOpen] = useState(false);

  const renderPage = () => {
    switch (activePage) {
      case 'notifications':
        return <Notifications />;
      case 'activity':
        return <ActivityLog />;
      case 'overview':
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="min-h-screen w-full overflow-x-hidden bg-command-grid text-slate-100 flex flex-col">
      <Header onRequestReset={() => setResetConfirmOpen(true)} />

      <main className="flex-1 mx-auto w-full max-w-[1600px] px-4 py-4 pb-24 sm:px-6 md:pb-24">
        {renderPage()}
      </main>

      <FloatingDock />
      <FloatingRescueStudio />
      <NotificationDrawer />
      <DisruptionSimulatorModal />
      <ToastBanner />

      <ConfirmDialog
        open={resetConfirmOpen}
        title="Reset Demo Data?"
        message="This restores the initial 32-class weekly timetable and clears all reported incidents, recovery plans, notifications, and undo history."
        confirmLabel="Reset Demo"
        destructive
        onCancel={() => setResetConfirmOpen(false)}
        onConfirm={() => {
          setResetConfirmOpen(false);
          resetDemoData();
        }}
      />
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <AppShell />
    </AppProvider>
  );
}
