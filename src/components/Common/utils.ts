import DOMPurify from 'dompurify';
export const customCall = () => {
	return 1 + 1;
};

export function sanitizeHTML(html :any) {
  if (!html) return '';

  return DOMPurify.sanitize(html, {
    ALLOWED_TAGS: [
      'p', 'b', 'i', 'em', 'strong', 'a', 'ul', 'ol', 'li',
      'br', 'blockquote', 'code', 'pre', 'span', 'div'
    ],
    ALLOWED_ATTR: ['href', 'target', 'rel', 'class', 'style'],
    ALLOW_DATA_ATTR: false, // disallow data-* attributes (can hide payloads)
  });
}

