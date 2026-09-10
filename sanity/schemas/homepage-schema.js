import SectionVisibilityToggleWithNote from '../components/SectionVisibilityToggleWithNote';

const homepage = {
  name: 'homepage',
  title: 'Home Pages',
  type: 'document',
  groups: [
    {
      name: 'hero',
      title: 'Hero Section',
    },
    {
      name: 'services',
      title: 'Services Section',
    },
    {
      name: 'process',
      title: 'Process Section',
    },
    {
      name: 'approach',
      title: 'Approach Section',
    },
    {
      name: 'general',
      title: 'General Information',
      default: true, // Make this the default group
    },
    {
      name: 'pageNoteGroup',
      title: 'Page Note & Footer',
    },
    {
      name: 'seo',
      title: 'SEO', // You might want an SEO group as well
    },
  ],
  fields: [
    // General Information Group
    {
      name: 'companyLogo',
      title: 'Company Logo',
      type: 'image',
      options: {
        hotspot: true,
      },
      fields: [
        {
          name: 'alt',
          title: 'Company Logo Alt Text',
          type: 'string',
          description: 'Alternative text for the company logo.',
        },
      ],
      description: 'The logo of the company for the Home Navigation.',
      group: 'general',
    },
    {
      name: 'homeUndertone',
      title: 'Home Undertone',
      type: 'string',
      description:
        'Hex color for the homepage background, mobile menu overlay, and Safari toolbar (e.g., #000000). Leave empty to use black.',
      group: 'general',
    },
    {
      name: 'companyName',
      title: 'Company Name',
      type: 'string',
      description: 'The name of the company.',
      group: 'general',
    },
    {
      name: 'companyIcon',
      title: 'Company Icon',
      type: 'image',
      options: {
        hotspot: true,
      },
      description: 'A smaller icon for the company, used in previews.',
      group: 'general',
    },
    {
      name: 'navLogoSize',
      title: 'Nav Logo Size',
      type: 'string',
      options: {
        list: [
          { title: 'S', value: 'S' },
          { title: 'M', value: 'M' },
          { title: 'L', value: 'L' },
        ],
        layout: 'radio',
      },
      initialValue: 'S',
      description: 'Controls the size of the top-left navigation logo.',
      group: 'general',
    },
    // Page Note & Footer Group

    {
      name: 'locations',
      title: 'Locations or Info',
      type: 'string',
      description: 'A list of locations to be displayed in the footer of home videos.',
      group: 'pageNoteGroup',
    },
    {
      name: 'email',
      title: 'Email',
      type: 'string',
      description: 'Contact email address.',
      group: 'pageNoteGroup',
    },
    {
      name: 'pageNote',
      title: 'Page Note',
      type: 'reference',
      to: { type: 'pageNote' },
      description: 'Page note to associate with this homepage. If empty, it will display the 2 fields above (Locations or Info & Email) in that area instead.',
      group: 'pageNoteGroup',
    },
    {
      name: 'homeFrame',
      title: 'Home Frame Image',
      type: 'image',
      options: {
        hotspot: true,
      },
      fields: [
        {
          name: 'alt',
          title: 'Home Frame Alt',
          type: 'string',
          description: 'Alternative text for the home frame.',
        },
      ],
      description: 'home frame image.',
      group: 'pageNoteGroup',
    },
    // Hero Section Group
    {
      name: 'slogan',
      title: 'Slogan',
      type: 'string',
      description: 'The main slogan for the homepage.',
      group: 'hero',
    },
    {
      name: 'showSlogan',
      title: 'Show Slogan',
      type: 'boolean',
      group: 'hero',
    },
    {
      name: 'showLogoSlogan',
      title: 'Show Logo Slogan',
      type: 'boolean',
      group: 'hero',
    },
    {
      name: 'logoSlogan',
      title: 'Logo Slogan',
      type: 'image',
      options: {
        hotspot: true,
      },
      fields: [
        {
          name: 'alt',
          title: 'Logo Slogan Alt Text',
          type: 'string',
        },
      ],
      group: 'hero',
    },
    {
      name: 'homeVideo1',
      title: 'Home Video',
      type: 'file',
      options: {
        accept: 'video/*',
      },
      description: 'The main background video for the homepage.',
      group: 'hero',
    },
    {
      name: 'videoAlt1',
      title: 'Video Alt Text',
      type: 'string',
      description: 'Alternative text for the video.',
      group: 'hero',
    },
    {
      name: 'videoDescription1',
      title: 'Video Description',
      type: 'text',
      description: 'Optional description for the video.',
      group: 'hero',
    },
    // Services Section Group
    {
      name: 'showServices',
      title: 'Show Services Section',
      type: 'boolean',
      options: {
        sectionName: 'Services section',
      },
      components: {
        input: SectionVisibilityToggleWithNote,
      },
      group: 'services',
    },
    {
      name: 'servicesTitle',
      title: 'Services Title',
      type: 'string',
      description: 'Title for the "Services" section.',
      group: 'services',
    },
    {
      name: 'osDescription',
      title: 'Services Description',
      type: 'array',
      of: [{ type: 'block' }],
      description: 'Description for the "Services" section.',
      group: 'services',
    },
    {
      name: 'servicesList',
      title: 'Services List',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            {
              name: 'osTitle',
              title: 'Service Title',
              type: 'string',
              description: 'Title for a service category.',
            },
            {
              name: 'osItems',
              title: 'Service Items',
              type: 'array',
              of: [{ type: 'string' }],
              description: 'List of services under this category.',
            },
          ],
          preview: {
            select: {
              title: 'osTitle',
              subtitle: 'osItems.0',
            },
          },
        },
      ],
      description: 'List of service categories with their items.',
      group: 'services',
    },
    // Process Section Group
    {
      name: 'showProcess',
      title: 'Show Process Section',
      type: 'boolean',
      options: {
        sectionName: 'Process section',
      },
      components: {
        input: SectionVisibilityToggleWithNote,
      },
      group: 'process',
    },
    {
      name: 'processTitle',
      title: 'Process Title',
      type: 'string',
      description: 'Title for the "Process" section.',
      group: 'process',
    },
    {
      name: 'opTitle1',
      title: 'Process Step 1 Title',
      type: 'string',
      description: 'Title for the first process step.',
      group: 'process',
    },
    {
      name: 'opText1',
      title: 'Process Step 1 Text',
      type: 'text',
      description: 'Description for the first process step.',
      group: 'process',
    },
    {
      name: 'opTitle2',
      title: 'Process Step 2 Title',
      type: 'string',
      description: 'Title for the second process step.',
      group: 'process',
    },
    {
      name: 'opText2',
      title: 'Process Step 2 Text',
      type: 'text',
      description: 'Description for the second process step.',
      group: 'process',
    },
    {
      name: 'opTitle3',
      title: 'Process Step 3 Title',
      type: 'string',
      description: 'Title for the third process step.',
      group: 'process',
    },
    {
      name: 'opText3',
      title: 'Process Step 3 Text',
      type: 'text',
      description: 'Description for the third process step.',
      group: 'process',
    },
    {
      name: 'opTitle4',
      title: 'Process Step 4 Title',
      type: 'string',
      description: 'Title for the fourth process step.',
      group: 'process',
    },
    {
      name: 'opText4',
      title: 'Process Step 4 Text',
      type: 'text',
      description: 'Description for the fourth process step.',
      group: 'process',
    },
    // Approach Section Group > Partner Section
    {
      name: 'approachTitle',
      title: 'Approach Title',
      type: 'string',
      description: 'Title for the "Approach" section.',
      group: 'approach',
    },
    {
      name: 'aDescription',
      title: 'Approach Description',
      type: 'array',
      of: [{ type: 'block' }],
      description: 'Description for the "Approach" section.',
      group: 'approach',
    },
    {
      name: 'partnerLogos',
      title: 'Partner Logos',
      type: 'array',
      of: [
        {
          type: 'object',
          fieldsets: [
            {
              name: 'scale',
              title: 'Size',
              options: { columns: 2 },
            },
          ],
          fields: [
            {
              name: 'title',
              title: 'Title',
              type: 'string',
              description: 'Brand name used for accessible alt text and SEO.',
            },
            {
              name: 'logoImage',
              title: 'Logo Image',
              type: 'image',
              options: { hotspot: true },
              description: 'Transparent PNG. Use black source artwork; the site converts it to white.',
            },
            {
              name: 'scaleMode',
              title: 'Scale',
              type: 'string',
              fieldset: 'scale',
              options: {
                list: [
                  { title: 'None', value: 'none' },
                  { title: 'Enlarge', value: 'enlarge' },
                  { title: 'Reduce', value: 'reduce' },
                ],
                layout: 'radio',
              },
              initialValue: 'none',
              description: 'None keeps the original size.',
            },
            {
              name: 'scaleAmount',
              title: 'Amount (×)',
              type: 'number',
              fieldset: 'scale',
              description:
                'Enlarge multiplies (2 = twice as big). Reduce divides (1.3 = slightly smaller). Use values above 1 for Reduce — 0.3 becomes 1÷0.3 and looks larger.',
              hidden: ({ parent }) => !parent?.scaleMode || parent.scaleMode === 'none',
              validation: (Rule) => Rule.min(0.1),
            },
          ],
          preview: {
            select: { title: 'title', media: 'logoImage' },
          },
        },
      ],
      description: 'Individual partner logos. Replaces the old desktop and mobile logo sheets.',
      group: 'approach',
    },
    {
      name: 'logoColsMobile',
      title: 'Mobile Columns',
      type: 'number',
      options: {
        list: [
          { title: '2', value: 2 },
          { title: '3', value: 3 },
          { title: '4', value: 4 },
        ],
        layout: 'radio',
      },
      initialValue: 3,
      description: 'Columns at 575px and below.',
      group: 'approach',
    },
    {
      name: 'logoColsTablet',
      title: 'Tablet Columns',
      type: 'number',
      options: {
        list: [
          { title: '4', value: 4 },
          { title: '5', value: 5 },
        ],
        layout: 'radio',
      },
      initialValue: 4,
      description: 'Columns from 576px to 1023px.',
      group: 'approach',
    },
    {
      name: 'logoColsDesktop',
      title: 'Desktop Columns',
      type: 'number',
      options: {
        list: [
          { title: '3', value: 3 },
          { title: '4', value: 4 },
          { title: '5', value: 5 },
          { title: '6', value: 6 },
          { title: '7', value: 7 },
        ],
        layout: 'radio',
      },
      initialValue: 5,
      description: 'Columns at 1024px and above.',
      group: 'approach',
    },
    {
      name: 'logoContainerSize',
      title: 'Container Max-Width',
      type: 'string',
      options: {
        list: [
          { title: 'Standard', value: 'standard' },
          { title: 'Large', value: 'large' },
          { title: 'X-Large', value: 'xlarge' },
        ],
      },
      initialValue: 'standard',
      description: 'Standard ~778px, Large ~1000px, X-Large ~1200px. Desktop only; mobile uses a percentage width.',
      group: 'approach',
    },
    {
      name: 'logoRowGap',
      title: 'Vertical Row Gap',
      type: 'number',
      options: {
        list: [
          { title: '50', value: 50 },
          { title: '100', value: 100 },
          { title: '150', value: 150 },
          { title: '200', value: 200 },
          { title: '250', value: 250 },
          { title: '300', value: 300 },
        ],
        layout: 'radio',
      },
      initialValue: 50,
      description: 'Space between logo rows, in pixels. Same value on mobile and desktop.',
      group: 'approach',
    },
    // SEO Group (Example - Add more SEO fields as needed)
    {
      name: 'seoTitle',
      title: 'SEO Title',
      type: 'string',
      group: 'seo',
      description: 'Title for search engine results.',
    },
    {
      name: 'seoDescription',
      title: 'SEO Description',
      type: 'text',
      group: 'seo',
      description: 'Description for search engine results.',
    },
    {
      name: 'keywords',
      title: 'Keywords',
      type: 'array',
      of: [{ type: 'string' }],
      description: 'Relevant keywords for search engines.',
      group: 'seo',
    },
  ],
  preview: {
    select: {
      title: 'companyName',
      media: 'companyIcon',
    },
  },
};

export default homepage;
