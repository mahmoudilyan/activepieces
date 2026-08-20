import {
  createAction,
  OAuth2PropertyValue,
  Property,
} from '@activepieces/pieces-framework';

import { notionAuth } from '../..';
import { getPageMarkdown } from '../common';

export const getPageContent = createAction({
  auth: notionAuth,
  name: 'get_page_content',
  displayName: 'Get Page Content',
  description:
    'Gets the full content of a page as Markdown in a single request.',
  props: {
    pageId: Property.ShortText({
      displayName: 'Page ID',
      description: 'The ID of the page to read.',
      required: true,
    }),
    includeTranscript: Property.Checkbox({
      displayName: 'Include Meeting Transcripts',
      description:
        'Include the full transcript of meeting notes. A placeholder link is used when disabled.',
      required: false,
      defaultValue: false,
    }),
  },
  async run(context) {
    const { pageId, includeTranscript } = context.propsValue;

    return await getPageMarkdown(
      context.auth as OAuth2PropertyValue,
      pageId,
      includeTranscript,
    );
  },
});
