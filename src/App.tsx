import { useApp } from './context/AppContext';
import { AcademicView } from './components/academic/AcademicView';
import { Footer } from './components/layout/Footer';
import { Header } from './components/layout/Header';
import { PersonalView } from './components/personal/PersonalView';

export function App() {
  const { space } = useApp();

  return (
    <div className="flex min-h-screen flex-col bg-[var(--bg-primary)] text-[var(--text-primary)]">
      <Header />
      <main className="flex-1">
        {space === 'academic' ? <AcademicView /> : <PersonalView />}
      </main>
      <Footer />
    </div>
  );
}

export default App;
