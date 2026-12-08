import React from 'react';

export type FormulaNode =
  | {
      type: 'sym';
      text: string;
      sub?: string | FormulaNode;
      sup?: string | FormulaNode;
      italic?: boolean;
    }
  | { type: 'num'; text: string; sup?: string | FormulaNode; sub?: string | FormulaNode }
  | { type: 'op'; text: string }
  | { type: 'text'; text: string }
  | { type: 'frac'; num: FormulaNode; den: FormulaNode }
  | { type: 'sqrt'; content: FormulaNode }
  | {
      type: 'paren';
      content: FormulaNode;
      kind?: 'round' | 'square' | 'curly';
      sup?: string | FormulaNode;
      sub?: string | FormulaNode;
    }
  | { type: 'sum'; sub?: FormulaNode; content?: FormulaNode }
  | { type: 'seq'; items: FormulaNode[] }
  | { type: 'stack'; rows: FormulaNode[] };

interface MathExpressionProps {
  node: FormulaNode;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  depth?: number;
  className?: string;
}

const renderScript = (
  script: string | FormulaNode,
  kind: 'sub' | 'sup',
  size: 'sm' | 'md' | 'lg' | 'xl',
  depth: number
) => {
  const baseClass =
    kind === 'sup'
      ? 'text-[0.65em] -translate-y-[0.42em] leading-none inline-flex items-center ml-[1px]'
      : 'text-[0.65em] translate-y-[0.26em] leading-none inline-flex items-center ml-[1px]';

  if (typeof script === 'string') {
    return <span className={baseClass}>{script}</span>;
  }

  return (
    <span className={baseClass}>
      <MathExpression node={script} size={size} depth={depth + 1} />
    </span>
  );
};

const StretchBracket: React.FC<{
  side: 'left' | 'right';
  kind: 'round' | 'square' | 'curly';
}> = ({ side, kind }) => {
  if (kind === 'square') {
    return (
      <span
        aria-hidden="true"
        className={`self-stretch w-[5px] my-[1px] border-current ${
          side === 'left'
            ? 'border-l-[1.75px] border-t-[1.75px] border-b-[1.75px] mr-1 rounded-l-[1px]'
            : 'border-r-[1.75px] border-t-[1.75px] border-b-[1.75px] ml-1 rounded-r-[1px]'
        } opacity-85`}
      />
    );
  }

  if (kind === 'curly') {
    return (
      <span aria-hidden="true" className="self-stretch flex items-center opacity-85 px-0.5">
        <svg viewBox="0 0 12 40" preserveAspectRatio="none" className="w-[7px] h-full min-h-[1.2em] stroke-current fill-none">
          {side === 'left' ? (
            <path d="M10 2 C5 2 5 14 2 20 C5 26 5 38 10 38" strokeWidth="2.2" strokeLinecap="round" />
          ) : (
            <path d="M2 2 C7 2 7 14 10 20 C7 26 7 38 2 38" strokeWidth="2.2" strokeLinecap="round" />
          )}
        </svg>
      </span>
    );
  }

  // Round parenthesis that scales cleanly to stacked fractions
  return (
    <span aria-hidden="true" className="self-stretch flex items-center opacity-85">
      <svg viewBox="0 0 10 40" preserveAspectRatio="none" className="w-[7px] h-full min-h-[1.25em] stroke-current fill-none">
        {side === 'left' ? (
          <path d="M8.5 2 Q1.5 20 8.5 38" strokeWidth="2.2" strokeLinecap="round" />
        ) : (
          <path d="M1.5 2 Q8.5 20 1.5 38" strokeWidth="2.2" strokeLinecap="round" />
        )}
      </svg>
    </span>
  );
};

export const MathExpression: React.FC<MathExpressionProps> = ({
  node,
  size = 'lg',
  depth = 0,
  className = '',
}) => {
  const rootSizeMap = {
    sm: 'text-sm leading-snug',
    md: 'text-base leading-snug',
    lg: 'text-lg sm:text-xl leading-normal',
    xl: 'text-xl sm:text-2xl leading-normal',
  };

  const wrapperClass =
    depth === 0
      ? `font-serif tracking-wide ${rootSizeMap[size]} ${className}`
      : '';

  if (node.type === 'stack') {
    return (
      <div className={`flex flex-col gap-3.5 ${wrapperClass}`}>
        {node.rows.map((row, idx) => (
          <div key={idx} className="flex flex-wrap items-center gap-y-2">
            <MathExpression node={row} size={size} depth={depth + 1} />
          </div>
        ))}
      </div>
    );
  }

  if (node.type === 'seq') {
    return (
      <span className={`inline-flex flex-wrap items-center gap-x-1 gap-y-1.5 ${wrapperClass}`}>
        {node.items.map((item, idx) => (
          <MathExpression key={idx} node={item} size={size} depth={depth + 1} />
        ))}
      </span>
    );
  }

  if (node.type === 'sym') {
    const isItalic = node.italic !== undefined ? node.italic : node.text.length <= 3 && !/^[0-9]+$/.test(node.text);
    return (
      <span className={`inline-flex items-baseline ${wrapperClass}`}>
        <span className={isItalic ? 'italic font-serif font-semibold' : 'not-italic font-sans font-bold tracking-tight text-[0.9em]'}>
          {node.text}
        </span>
        {node.sub && renderScript(node.sub, 'sub', size, depth)}
        {node.sup && renderScript(node.sup, 'sup', size, depth)}
      </span>
    );
  }

  if (node.type === 'num') {
    return (
      <span className={`inline-flex items-baseline tabular-nums font-sans font-semibold ${wrapperClass}`}>
        <span>{node.text}</span>
        {node.sub && renderScript(node.sub, 'sub', size, depth)}
        {node.sup && renderScript(node.sup, 'sup', size, depth)}
      </span>
    );
  }

  if (node.type === 'op') {
    const isTight = node.text === ',' || node.text === ';';
    return (
      <span
        className={`inline-flex items-center not-italic font-sans font-medium opacity-90 ${
          isTight ? 'mr-1.5' : 'px-1'
        } ${wrapperClass}`}
      >
        {node.text}
      </span>
    );
  }

  if (node.type === 'text') {
    return (
      <span className={`inline-flex items-center not-italic font-sans font-semibold text-[0.84em] tracking-normal ${wrapperClass}`}>
        {node.text}
      </span>
    );
  }

  if (node.type === 'frac') {
    const isNested = depth > 0;
    return (
      <span
        className={`inline-flex flex-col items-center justify-center align-middle mx-1 ${
          isNested ? 'text-[0.86em]' : ''
        } ${wrapperClass}`}
      >
        {/* Numerator centered over horizontal vinculum dash bar */}
        <span className="px-1.5 pb-[3px] leading-tight text-center inline-flex items-center justify-center">
          <MathExpression node={node.num} size={size} depth={depth + 1} />
        </span>
        {/* Crisp horizontal dash / vinculum fraction divider (never a slash!) */}
        <span
          aria-hidden="true"
          className="w-full min-w-[1.25em] h-[1.75px] bg-current opacity-85 rounded-full"
        />
        {/* Denominator centered under horizontal vinculum dash bar */}
        <span className="px-1.5 pt-[3px] leading-tight text-center inline-flex items-center justify-center">
          <MathExpression node={node.den} size={size} depth={depth + 1} />
        </span>
      </span>
    );
  }

  if (node.type === 'sqrt') {
    return (
      <span className={`inline-flex items-stretch align-middle mx-0.5 ${wrapperClass}`}>
        <span aria-hidden="true" className="flex items-stretch -mr-[1px]">
          <svg
            viewBox="0 0 18 44"
            preserveAspectRatio="none"
            className="w-[14px] h-full min-h-[1.35em] stroke-current fill-none"
          >
            <polyline
              points="1,25 5,25 9,41 17,2"
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>
        <span className="border-t-[1.75px] border-current pt-[2px] px-1.5 inline-flex items-center">
          <MathExpression node={node.content} size={size} depth={depth + 1} />
        </span>
      </span>
    );
  }

  if (node.type === 'paren') {
    const kind = node.kind || 'round';
    return (
      <span className={`inline-flex items-baseline ${wrapperClass}`}>
        <span className="inline-flex items-stretch">
          <StretchBracket side="left" kind={kind} />
          <span className="inline-flex items-center py-[1px] px-0.5">
            <MathExpression node={node.content} size={size} depth={depth + 1} />
          </span>
          <StretchBracket side="right" kind={kind} />
        </span>
        {node.sub && renderScript(node.sub, 'sub', size, depth)}
        {node.sup && renderScript(node.sup, 'sup', size, depth)}
      </span>
    );
  }

  if (node.type === 'sum') {
    return (
      <span className={`inline-flex items-center gap-1 ${wrapperClass}`}>
        <span className="inline-flex flex-col items-center leading-none">
          <span className="text-[1.25em] font-serif">∑</span>
          {node.sub && (
            <span className="text-[0.55em] mt-0.5">
              <MathExpression node={node.sub} size={size} depth={depth + 1} />
            </span>
          )}
        </span>
        {node.content && <MathExpression node={node.content} size={size} depth={depth + 1} />}
      </span>
    );
  }

  return null;
};
