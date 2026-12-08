import { NavBar } from '@/components/nav';
import { requireProfile, trackOf } from '@/lib/data';
import { getLevel } from '@lexi/content';

export default async function AppLayout({ children }: { children: React.ReactNode }) {
  const { profile } = await requireProfile();
  const track = trackOf(profile);
  const level = getLevel(track, profile.level_id);
  return (
    <div className="has-side">
      {children}
      <NavBar footer={`${track.title} · ${level.name} ${level.cefr}`} />
    </div>
  );
}
