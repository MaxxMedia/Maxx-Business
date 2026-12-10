import type { PolicyPageData } from '@/components/templates/PolicyPageTemplate';
import {
  bold,
  br,
  heading,
  list,
  p,
  policySection,
  sibosHeroBanner,
  spanColor,
  strong,
} from './shared';

export const SUSTAINABILITY_POLICY_DATA: PolicyPageData = {
  hero: sibosHeroBanner('Sustainability Policy', 2),
  sections: [
    policySection('block-6977a2aa836ab', [
      heading(1, spanColor('#ffffff', strong('Net Zero by 2050', br(), ' '))),
      p(
        spanColor(
          '#e6e6e7',
          strong(
            'Maxx Business Media ’s sustainability policy is designed as a comprehensive framework to guide our team, clients, and partners towards our environmental goals. By actioning our commitments, we will incorporate sustainability throughout our business practices to be Net Zero by 2050.'
          )
        )
      ),
      p('Our policy outlines our key commitments around:'),
      list([
        ['Stakeholder collaboration'],
        ['Embedding circular economy principles'],
        ['Sustainable procurement'],
        ['Measurement and reporting'],
        ['Reducing emissions from transport and travel'],
      ]),
      p(
        'It is underpinned by our ISO standards [ISO9001, ISO14001, ISO20121, ISO22301, ISO27001 and ISO45001], which provide a solid foundation for compliance and continuous improvement.'
      ),
      p(
        'With the support of our Sustainability Team, we are committed to innovative, adaptable strategies that respond to changing environmental standards and expectations.'
      ),
      heading(2),
      heading(1, spanColor('#ffffff', 'Our key objectives')),
      p('\u00a0'),
      heading(3, spanColor('#ffffff', bold('Stakeholder Collaboration'))),
      p(
        'Acknowledging that meaningful change can only happen when we all work together, Maxx Business Media  prioritises collaboration with both internal and external stakeholders.'
      ),
      p(
        'We commit to empowering employees through education to foster a climate-conscious culture.'
      ),
      p(
        'As members of isla, we will support our staff with training and resources as well as participating in networking opportunities to build our knowledge through peer-to-peer learning.'
      ),
      p(
        'We endeavour to share these learnings with clients and our supply chain while fostering two-way communication, taking on board feedback and knowledge from our partners.'
      ),
      heading(3, spanColor('#ffffff', bold('Sustainable Procurement'))),
      p(
        'Our environmental impact extends beyond Maxx Business Media  and into our supply chain. We are actively diversifying our roster of suppliers, prioritising partners who align with our standards for quality, value, and sustainability.'
      ),
      p(
        'Our first priority is to audit our existing suppliers and develop a procurement policy that enforces our sustainability criteria. The insights gained from this process will be used to introduce a weighted scoring system to help us prioritise suppliers who demonstrate strong commitments to sustainability, diversity, and ethical practices.'
      ),
      heading(3, spanColor('#ffffff', bold('Circular Economy'))),
      p(
        'The Circular Economy is a system aimed at eliminating waste and ensuring the continual use of resources.'
      ),
      p(
        'The practice prioritises redesigning products and processes to reduce and eliminate waste. This is followed by reuse and repurposing of existing products or assets, before looking at alternative ways of using or processing products – like refurbishing.'
      ),
      p(
        'We have a 10-year target to begin designing zero waste events. We will reach this by integrating Circular Economy thinking from the design phase all the way through to waste disposal.'
      ),
      p('To reach this gold standard we will:'),
      list([
        ['Identify educational needs within the team and build out resources and training'],
        [
          'Implement circular principles into each event, prioritising hired items and including an asset-end-of-life plan for materials',
        ],
        [
          'Build local partnerships with organisations who can support enabling circularity across key event destinations',
        ],
        ['Engage with venues and suppliers on waste management'],
      ]),
    ]),
  ],
};
