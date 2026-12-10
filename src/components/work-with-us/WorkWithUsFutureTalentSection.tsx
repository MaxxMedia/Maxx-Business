import CompanyHistoryBlock from '@/components/blocks/CompanyHistoryBlock';
import SingleColumnBlock from '@/components/blocks/SingleColumnBlock';
import { WORK_WITH_US_TALENT_SECTIONS } from '@/data/work-with-us';

/** Speculative future talent and freelance network registration cards. */
export default function WorkWithUsFutureTalentSection() {
  return (
    <>
      <SingleColumnBlock id="block-6980d106d3766" backgroundColor="#05010f" pb24>
        <h2 className="text-center">
          <strong>
            <span style={{ color: '#ffffff' }}>We’re always on the lookout for future talent</span>
          </strong>
        </h2>
      </SingleColumnBlock>
      <CompanyHistoryBlock
        id="block-6980d106d3b57"
        backgroundColor="#05010f"
        variant="pb3"
        sections={WORK_WITH_US_TALENT_SECTIONS}
      />
    </>
  );
}
