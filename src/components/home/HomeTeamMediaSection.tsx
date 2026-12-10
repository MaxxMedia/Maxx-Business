import FullWidthMediaBlock from '@/components/blocks/FullWidthMediaBlock';

/** Full-width team banner image on the home page. */
export default function HomeTeamMediaSection() {
  return (
    <FullWidthMediaBlock
      id="block-6aec8bc6799ca"
      innerBorder
      mediaType="image"
      src="/wp-content/uploads/2026/03/Rapiergroup-team.jpg"
      alt="Maxx Business Media  team members"
      width="2048"
      height="745"
      srcSet="/wp-content/uploads/2026/03/Maxx Business Media -team.jpg 2048w"
      sizes="auto, (max-width: 2048px) 100vw, 2048px"
    />
  );
}
