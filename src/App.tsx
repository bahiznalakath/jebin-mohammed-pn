import { useEffect, useState } from 'react';
import { InvitationOpening } from './components/InvitationOpening';
import { MainWeddingInvitation } from './components/MainWeddingInvitation';
import { WeddingCountdown } from './components/WeddingCountdown';
import { WeddingVenue } from './components/WeddingVenue';
import { CalendarActions } from './components/CalendarActions';
import { WhatsAppShare } from './components/WhatsAppShare';
import { BackgroundMusicPlayer } from './components/BackgroundMusicPlayer';
import { FloralDivider } from './components/FloralDivider';
import { WeddingFooter } from './components/WeddingFooter';
import { FloatingPetals } from './components/FloatingPetals';

export function App() {
  const [isOpened, setIsOpened] = useState(false);
  const [musicPlayTrigger, setMusicPlayTrigger] = useState(0);

  // Observe sections for gentle scroll reveal once the main invitation is open
  useEffect(() => {
    if (!isOpened) return;

    const elements = document.querySelectorAll('.reveal-section');
    if (
      typeof IntersectionObserver === 'undefined' ||
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    ) {
      elements.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14, rootMargin: '0px 0px -24px 0px' }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [isOpened]);

  const handleStartMusic = () => {
    setMusicPlayTrigger((prev) => prev + 1);
  };

  return (
    <div className="paper-canvas">
      <div className="paper-grain" aria-hidden="true" />
      <FloatingPetals />

      {!isOpened && (
        <InvitationOpening
          onStartMusic={handleStartMusic}
          onComplete={() => setIsOpened(true)}
        />
      )}

      <main
        className={`main-content ${isOpened ? 'is-entering' : ''}`}
        aria-hidden={!isOpened}
      >
        <MainWeddingInvitation />

        <FloralDivider />
        <WeddingCountdown />

        <FloralDivider />
        <WeddingVenue />

        <FloralDivider />
        <CalendarActions />

        <FloralDivider />
        <WhatsAppShare />

        <WeddingFooter />
      </main>

      <BackgroundMusicPlayer playTrigger={musicPlayTrigger} />
    </div>
  );
}

export default App;
