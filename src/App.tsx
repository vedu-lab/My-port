import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { SkillsSection } from './components/SkillsSection';
import { FeaturedWork } from './components/FeaturedWork';
import { RepoArchive } from './components/RepoArchive';
import { FocusAndProcess } from './components/FocusAndProcess';
import { ContactFooter } from './components/ContactFooter';
import { ProjectDrawer } from './components/ProjectDrawer';
import { PROFILE } from './data/profile';
import { useGitHubRepos } from './hooks/useGitHubRepos';
import { RepoItem } from './types/portfolio';

export function App() {
  const { repos, status, lastSynced, followers, refresh } = useGitHubRepos(PROFILE.handle);
  const [selectedRepo, setSelectedRepo] = useState<RepoItem | null>(null);

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-[#F5F5F5]">
      <Navbar />
      <main>
        <Hero
          repos={repos}
          status={status}
          onRefresh={refresh}
          onSelectRepo={setSelectedRepo}
        />
        <SkillsSection repos={repos} followers={followers} />
        <FeaturedWork repos={repos} onSelectRepo={setSelectedRepo} />
        <RepoArchive
          repos={repos}
          status={status}
          lastSynced={lastSynced}
          onRefresh={refresh}
          onSelectRepo={setSelectedRepo}
        />
        <FocusAndProcess />
      </main>
      <ContactFooter />
      <ProjectDrawer repo={selectedRepo} onClose={() => setSelectedRepo(null)} />
    </div>
  );
}

export default App;
