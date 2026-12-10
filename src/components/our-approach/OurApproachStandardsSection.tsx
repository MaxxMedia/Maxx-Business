import CompanyHistoryBlock from '@/components/blocks/CompanyHistoryBlock';
import { OUR_APPROACH_STANDARDS_SECTIONS } from '@/data/our-approach';

/** Two-card overview of Sustainability (isla/TRACE) and ISO Quality standards. */
export default function OurApproachStandardsSection() {
  return (
    <CompanyHistoryBlock
      id="block-6980b113eed3b"
      backgroundColor="#1e1a27"
      variant="py4"
      sections={OUR_APPROACH_STANDARDS_SECTIONS}
    />
  );
}
