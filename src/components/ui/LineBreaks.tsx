import { Fragment } from 'react';

/** Выводит строки через <br>, как в макете. trailingBreak — перенос и после последней строки. */
export function LineBreaks({ lines, trailingBreak = false }: { lines: string[]; trailingBreak?: boolean }) {
  return (
    <>
      {lines.map((line, i) => (
        <Fragment key={i}>
          {line}
          {i < lines.length - 1 || trailingBreak ? <br /> : null}
        </Fragment>
      ))}
    </>
  );
}
