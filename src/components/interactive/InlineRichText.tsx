import { Fragment } from 'react';
import { parseInlineSegments } from '../../utils/format-text';

export default function InlineRichText({ text }: { text: string }) {
  const segments = parseInlineSegments(text);
  return (
    <>
      {segments.map((seg, idx) => {
        if (seg.type === 'code') {
          return (
            <code key={idx} className="inline-code" dir="ltr">
              {seg.value}
            </code>
          );
        }
        if (seg.type === 'strong') {
          return (
            <strong key={idx}>
              {seg.children.map((ch, cIdx) =>
                ch.type === 'code' ? (
                  <code key={cIdx} className="inline-code" dir="ltr">
                    {ch.value}
                  </code>
                ) : (
                  <Fragment key={cIdx}>{ch.value}</Fragment>
                )
              )}
            </strong>
          );
        }
        return <Fragment key={idx}>{seg.value}</Fragment>;
      })}
    </>
  );
}
