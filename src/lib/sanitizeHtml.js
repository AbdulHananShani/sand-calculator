// Defense-in-depth for editor HTML. Admin writes are authenticated,
// but stored markup should still never carry scripts or event handlers.
export function sanitizeHtml(html = '') {
  return String(html)
    .replace(/<\s*(script|style|iframe|object|embed|form|link|meta|base)[\s\S]*?<\s*\/\s*\1\s*>/gi, '')
    .replace(/<\s*(script|style|iframe|object|embed|form|link|meta|base)[^>]*\/?>/gi, '')
    .replace(/\son\w+\s*=\s*("[^"]*"|'[^']*'|[^\s>]+)/gi, '')
    .replace(/\s(href|src)\s*=\s*("|')\s*javascript:[\s\S]*?\2/gi, '')
    .replace(/\sstyle\s*=\s*("[^"]*expression[^"]*"|'[^']*expression[^']*')/gi, '');
}
