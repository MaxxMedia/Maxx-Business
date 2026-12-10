import type { Metadata } from 'next';
import HeroBanner from '@/components/blocks/HeroBanner';
import SingleColumnBlock from '@/components/blocks/SingleColumnBlock';

export const metadata: Metadata = {
  title: 'Terms and Conditions | Maxx Business Media  - Your Use Of The Website',
  description: 'The following Terms and Conditions apply to your use of the website Maxx Business Media .com. If you have any questions please contact our team.',
};

export default function TermsAndConditionsPage() {
  return (
    <main>
      <HeroBanner
        id="block-698a1a2c8ff72"
        aspectRatioClass="xl:aspect-[200/49] 2xl:aspect-[40/9]"
        image={{
          src: '/wp-content/uploads/2026/01/Rectangle-71.png',
          alt: 'Event',
          width: '606',
          height: '444',
          srcSet: '/wp-content/uploads/2026/01/Rectangle-71.png 606w',
          sizes: '100vw',
        }}
        overlayOpacity={0.7}
        wideCol
        heading={{ level: 1, text: 'Terms and Conditions' }}
      />
      <SingleColumnBlock
        id="block-698a1b9bf421b"
        backgroundColor="#1e1a27"
      >
        <p>The following Terms and Conditions apply to your use of the website at www.Maxx Business Media .com.</p>
        <h3>{' '}<span style={{ color: '#fff' }}>{' '}Intellectual Property Rights{' '}</span></h3>
        <p>The website is owned by Rapier Design Limited. The rights in the designs, the pictures, photographs and content of the website are owned by Rapier Design Limited, and are protected by intellectual property rights. You are permitted to print or download content for your own personal use only. You must not use any material on the website for any commercial purpose or any other website, unless prior written permission has been sought.</p>
        <h3><span style={{ color: '#fff' }}>{' '}Copyright{' '}</span></h3>
        <p>All material on this website is copyright of Rapier Design Limited, except where otherwise expressly stated.</p>
        <h3><span style={{ color: '#fff' }}>Accuracy of information</span></h3>
        <p>The information contained in this website is for information purposes only. Whilst we make every effort to ensure that the information on the website is correct, no representation or warranty (express or implied) is given as to the accuracy, freedom from error or reliability of the information contained within the website.</p>
        <h3><span style={{ color: '#fff' }}>Disclaimer for other websites</span></h3>
        <p>Rapier Design Limited offer hyperlinks to other websites for your convenience. In using one of these hyperlinks it is considered that you are leaving the website, therefore Rapier Design Limited do not endorse any other websites or offer any guarantees or accept any responsibility for any such websites.</p>
        <h3><span style={{ color: '#fff' }}>Privacy and cookies policy</span></h3>
        <p>For information on cookies and privacy please see the separate privacy statement and cookie policy on this website.</p>
        <h3><span style={{ color: '#fff' }}>Consent</span></h3>
        <p>You agree to use our website only for lawful purposes. You agree that you will not bring or use on our website any viruses or any other computer programming routine which damage, interfere with, surreptitiously intercept or expropriate any system, data or personal information.</p>
        <p>By agreeing to these terms and conditions you agree that all information provided by you is complete, accurate and honest and that you will at all times use the website with common sense and care. Rapier Design Limited reserves the right to change these terms and conditions from time to time.</p>
        <p>By continuing to use this website it is implied that you accept the terms and conditions including any amendments or updates.</p>
        <h3><span style={{ color: '#fff' }}>Contacting the website</span></h3>
        <p>If you have any questions about this privacy statement, the practices of this website, data stored, or your dealings with this website, or if your IP address or contact information changes, or if you no longer wish to receive the information which you have requested, you should contact: hello@Maxx Business Media .com.</p>
        <h3><span style={{ color: '#fff' }}>Governing law and jurisdiction</span></h3>
        <p>The terms and your use of this website are governed by and construed in accordance with the laws of England and Wales and any disputes will be decided only by the Courts of England and Wales.</p>
        <h3><span style={{ color: '#fff' }}>Company Information – Rapier Design Limited (Maxx Business Media )</span></h3>
        <p>Registered in England: No. 2245988</p>
        <h4><span style={{ color: '#fff' }}>Registered office:</span></h4>
        <p>The Old Barn<br />{' '}Unit 1 Hillside Farm<br />{' '}Great Amwell<br />{' '}Ware<br />{' '}Hertfordshire<br />{' '}SG12 9FX</p>
      </SingleColumnBlock>
    </main>
  );
}
