import TwoColumnsBlock from '@/components/blocks/TwoColumnsBlock';

/** Two-column introduction section for `/our-work/events`. */
export default function EventsIntroSection() {
  return (
    <TwoColumnsBlock
      id="block-696a6f1c11e3e"
      backgroundColor="#05010f"
      leftChildren={
        <h2>
          <span style={{ color: '#ffffff' }}>
            Creating Impactful Events. Delivering Meaningful Experiences.
          </span>
        </h2>
      }
      rightChildren={
        <>
          <p>
            <strong>
              Successful events bring people, businesses and ideas together. They create
              opportunities to build relationships, exchange knowledge, strengthen brands and drive
              business growth.
            </strong>
          </p>
          <p>
            Maxx Business Media specialises in planning and organising professional corporate
            events, industry conferences, business summits, award ceremonies and networking
            programmes. We combine strategic planning, industry understanding and professional
            event execution to deliver engaging and purposeful experiences.
          </p>
        </>
      }
    />
  );
}
