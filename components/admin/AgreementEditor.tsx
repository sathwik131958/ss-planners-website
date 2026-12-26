"use client";

import { useEffect, useRef, useState } from "react";
import template from "@/data/agreementTemplate.json";

type ParagraphBlock = { kind: "paragraph"; role: string; text: string };
type TableBlock = { kind: "table"; role: string; rows: string[][] };
type AgreementBlock = ParagraphBlock | TableBlock;

const blocks = template as AgreementBlock[];

function editableText(text: string) {
  return text.split(/(_{4,})/g).map((part, index) =>
    /^_{4,}$/.test(part)
      ? <span key={index} className="agreement-fill">{part}</span>
      : part,
  );
}

function AgreementBlockView({ block }: { block: AgreementBlock }) {
  if (block.kind === "table") {
    return (
      <table className={`agreement-table agreement-table--${block.role}`}>
        <tbody>
          {block.rows.map((row, rowIndex) => (
            <tr key={rowIndex}>
              {row.map((cell, cellIndex) => {
                const contents = editableText(cell);
                return block.role === "payments" && rowIndex === 0
                  ? <th key={cellIndex} scope="col">{contents}</th>
                  : <td key={cellIndex}>{contents}</td>;
              })}
            </tr>
          ))}
        </tbody>
      </table>
    );
  }

  if (block.role === "spec") {
    const separator = block.text.indexOf(":");
    return <p className="agreement-spec"><strong>{block.text.slice(0, separator + 1)}</strong>{editableText(block.text.slice(separator + 1))}</p>;
  }

  const className = `agreement-${block.role}`;
  if (block.role === "heading") return <h2 className={className}>{editableText(block.text)}</h2>;
  if (block.role === "section") return <h2 className={className}>{editableText(block.text)}</h2>;
  return <p className={className}>{editableText(block.text)}</p>;
}

function AgreementWatermark() {
  return (
    <div className="agreement-watermark" aria-hidden="true">
      <span className="agreement-watermark-logo"><span>SS</span></span>
      <span className="agreement-watermark-name">SS PLANNERS & BUILDERS</span>
    </div>
  );
}

export function AgreementEditor() {
  const edited = useRef(false);
  const documentRef = useRef<HTMLElement>(null);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [folderUrl, setFolderUrl] = useState("");

  async function saveAndPrint() {
    if (!edited.current || !documentRef.current) {
      setMessage("Fill in the agreement before printing.");
      return;
    }
    const blocks = Array.from(documentRef.current.children).map((element) =>
      element instanceof HTMLTableElement
        ? { rows: Array.from(element.rows).map((row) => Array.from(row.cells).map((cell) => cell.innerText)) }
        : { text: (element as HTMLElement).innerText },
    );
    setSaving(true);
    setMessage("Saving the filled agreement to Google Drive…");
    try {
      const response = await fetch("/api/admin/agreements/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ blocks }),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.message || "Could not save the agreement.");
      setFolderUrl(result.folderUrl);
      setMessage("Saved to the Agreements folder. Opening print…");
      window.print();
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Could not save the agreement. Please try again.");
    } finally {
      setSaving(false);
    }
  }

  useEffect(() => {
    const warnBeforeLeaving = (event: BeforeUnloadEvent) => {
      if (!edited.current) return;
      event.preventDefault();
      event.returnValue = "";
    };
    window.addEventListener("beforeunload", warnBeforeLeaving);
    return () => window.removeEventListener("beforeunload", warnBeforeLeaving);
  }, []);

  return (
    <div className="agreement-page">
      <div className="agreement-toolbar">
        <div>
          <h1 className="text-3xl font-bold text-content">Agreement</h1>
          <p className="mt-1 text-content-muted">Click the document to edit its wording or fill a blank. Print the completed copy before leaving this page.</p>
        </div>
        <button type="button" className="btn btn-primary agreement-print-button" onClick={saveAndPrint} disabled={saving}>
          <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="22" height="22"><path d="M6 9V3h12v6M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><path d="M6 14h12v7H6zM18 12h.01"/></svg>
          Print agreement
        </button>
        {message && <p className="agreement-save-message" role="status">{message}{folderUrl && <> <a href={folderUrl} target="_blank" rel="noopener noreferrer">Open Agreements folder</a></>}</p>}
      </div>
      <div className="agreement-sheet">
        <AgreementWatermark />
        <article
          ref={documentRef}
          className="agreement-document"
          contentEditable
          suppressContentEditableWarning
          spellCheck
          role="textbox"
          aria-label="Editable house construction agreement"
          aria-multiline="true"
          onInput={() => { edited.current = true; }}
          onClick={(event) => {
            const target = event.target instanceof HTMLElement ? event.target.closest(".agreement-fill") : null;
            if (!target) return;
            const range = document.createRange();
            range.selectNodeContents(target);
            const selection = window.getSelection();
            selection?.removeAllRanges();
            selection?.addRange(range);
          }}
        >
          {blocks.map((block, index) => <AgreementBlockView key={index} block={block} />)}
        </article>
      </div>
    </div>
  );
}
