import FullWidthMediaBlock from '@/components/blocks/FullWidthMediaBlock';

/** Full-width team banner image on the home page. */
export default function HomeTeamMediaSection() {
  return (
    <FullWidthMediaBlock
      id="block-6aec8bc6799ca"
      innerBorder
      mediaType="image"
      src="/images/team/teamwork.jpeg"
      alt="Maxx Business Media  team members"
      width="2048"
      height="745"
      srcSet="/images/team/teamwork.jpeg 2048w"
      sizes="auto, (max-width: 2048px) 100vw, 2048px"
    />
  );
}
