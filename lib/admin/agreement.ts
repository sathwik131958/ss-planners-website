import "server-only";
import { randomBytes } from "node:crypto";
import template from "@/data/agreementTemplate.json";
import { backend } from "./backend";
import { driveRequest } from "./drive";
import { HttpError } from "./security";

const integrationName = "google-drive-agreements";
type EditedBlock = { text: string } | { rows: string[][] };

function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]!);
}

function printableText(value: string) {
  return escapeHtml(value).replace(/\n/g, "<br>");
}

export function agreementHtml(input: unknown) {
  if (!Array.isArray(input) || input.length !== template.length) throw new HttpError(400, "Agreement content is incomplete.");
  let totalLength = 0;
  const content = template.map((original, index) => {
    const edited = input[index] as EditedBlock | undefined;
    if (original.kind === "paragraph") {
      if (!edited || !("text" in edited) || typeof edited.text !== "string") throw new HttpError(400, "Agreement content is invalid.");
      totalLength += edited.text.length;
      const tag = original.role === "heading" || original.role === "section" ? "h2" : "p";
      return `<${tag} class="agreement-${original.role}">${printableText(edited.text)}</${tag}>`;
    }
    if (!original.rows || !edited || !("rows" in edited) || !Array.isArray(edited.rows) || edited.rows.length !== original.rows.length)
      throw new HttpError(400, "Agreement table is invalid.");
    const rows = original.rows.map((row, rowIndex) => {
      const editedRow = edited.rows[rowIndex];
      if (!Array.isArray(editedRow) || editedRow.length !== row.length || editedRow.some((cell) => typeof cell !== "string"))
        throw new HttpError(400, "Agreement table is invalid.");
      return `<tr>${editedRow.map((cell) => { totalLength += cell.length; return `<td>${printableText(cell)}</td>`; }).join("")}</tr>`;
    });
    return `<table class="agreement-table agreement-table--${original.role}"><tbody>${rows.join("")}</tbody></table>`;
  });
  if (totalLength > 100000) throw new HttpError(413, "Agreement content is too large.");
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>SS Planners & Builders Agreement</title><style>
    @page{size:A4;margin:15mm}*{box-sizing:border-box}body{margin:0;background:#fff;color:#1d2938;font:12pt/1.45 Arial,sans-serif}
    main{position:relative;max-width:210mm;margin:auto;padding:12mm;overflow-wrap:anywhere}
    .watermark{position:fixed;top:45%;left:50%;display:flex;align-items:center;gap:16px;transform:translate(-50%,-50%) rotate(-28deg);opacity:.07;color:#1b3a6b;font-size:26pt;font-weight:900;white-space:nowrap;pointer-events:none}
    .watermark-logo{display:inline-grid;place-items:center;width:70px;height:70px;border-radius:12px;border-bottom:8px solid #f26a21;background:#1b3a6b;color:#fff;font-size:30pt}
    p{margin:0 0 .7rem}.agreement-brand{text-align:center;font-size:20pt;font-weight:900;color:#1b3a6b;border-bottom:3px solid #f26a21}
    .agreement-location,.agreement-subtitle{text-align:center}.agreement-subtitle{color:#b84a0c;font-weight:700}
    h2{font-size:15pt;line-height:1.25;color:#1b3a6b;margin:1.2rem 0 .45rem;break-after:avoid}.agreement-section{text-align:center}
    .agreement-spec{border-left:2px solid #d9e0e7;padding-left:.8rem}.agreement-table{width:100%;border-collapse:collapse;table-layout:fixed;margin:.75rem 0 1rem}
    td{border-bottom:1px solid #d9e0e7;padding:.4rem .5rem;text-align:left;vertical-align:top;overflow-wrap:anywhere}
    .agreement-table--details td:first-child{width:40%;font-weight:700;color:#1b3a6b}.agreement-table--payments tr:first-child{background:#1b3a6b;color:#fff;font-weight:700}
    .agreement-table--payments td:last-child{width:28%;text-align:right}.agreement-table--signatures td{width:50%;border:0}
    p,tr{break-inside:avoid}@media print{main{padding:0}}
    </style></head><body><div class="watermark"><span class="watermark-logo">SS</span><span>SS PLANNERS & BUILDERS</span></div><main>${content.join("")}</main></body></html>`;
}

export function agreementCustomerName(input: unknown) {
  const detailsIndex = template.findIndex((block) => block.kind === "table" && block.role === "details");
  const details = Array.isArray(input) ? input[detailsIndex] : null;
  const raw = details?.rows?.[0]?.[1];
  if (typeof raw !== "string") throw new HttpError(400, "Enter the customer's full name before printing.");
  const name = Array.from(raw.replace(/[_\\/:*?"<>|\u0000-\u001f]/g, " ").replace(/\s+/g, " ").trim()).slice(0, 100).join("").trim();
  if (!name) throw new HttpError(400, "Enter the customer's full name before printing.");
  return name;
}

async function agreementFolderId() {
  const db = backend();
  const existing = await db.from("admin_integrations").select("folder_id").eq("name", integrationName).maybeSingle();
  if (existing.error) throw new HttpError(503, "Could not check the Agreements folder.");
  if (existing.data?.folder_id) return existing.data.folder_id as string;

  const created = await (await driveRequest("https://www.googleapis.com/drive/v3/files?fields=id,mimeType", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name: "SS Planners Website Agreements", mimeType: "application/vnd.google-apps.folder" }),
  })).json();
  if (!created.id || created.mimeType !== "application/vnd.google-apps.folder")
    throw new HttpError(503, "Google Drive did not create the Agreements folder.");
  const connected = await db.from("admin_integrations").select("encrypted_token").eq("name", "google-drive").maybeSingle();
  if (connected.error || !connected.data?.encrypted_token) throw new HttpError(503, "Reconnect Google Drive in Admin.");
  const saved = await db.from("admin_integrations").upsert({
    name: integrationName,
    folder_id: created.id,
    encrypted_token: connected.data.encrypted_token,
  });
  if (saved.error) throw new HttpError(503, "Could not remember the Agreements folder.");
  return created.id as string;
}

export async function storeAgreement(html: string, customerName: string) {
  const folderId = await agreementFolderId();
  const folder = await (await driveRequest(`https://www.googleapis.com/drive/v3/files/${folderId}?fields=id,mimeType,trashed,permissions(type,role)`)).json();
  if (folder.id !== folderId || folder.mimeType !== "application/vnd.google-apps.folder" || folder.trashed)
    throw new HttpError(503, "The website Agreements folder is unavailable. Check its Drive access.");
  if (!Array.isArray(folder.permissions) || folder.permissions.some((permission: { type: string }) => permission.type === "anyone" || permission.type === "domain"))
    throw new HttpError(409, "Set the Agreements folder sharing to Restricted before printing customer details.");
  const name = `${customerName}.html`;
  const boundary = `agreement-${randomBytes(12).toString("hex")}`;
  const metadata = JSON.stringify({ name, mimeType: "text/html", parents: [folderId] });
  const body = Buffer.concat([
    Buffer.from(`--${boundary}\r\nContent-Type: application/json; charset=UTF-8\r\n\r\n${metadata}\r\n--${boundary}\r\nContent-Type: text/html; charset=UTF-8\r\n\r\n`),
    Buffer.from(html, "utf8"),
    Buffer.from(`\r\n--${boundary}--`),
  ]);
  const saved = await (await driveRequest("https://www.googleapis.com/upload/drive/v3/files?uploadType=multipart&fields=id,parents", {
    method: "POST", headers: { "Content-Type": `multipart/related; boundary=${boundary}` }, body: new Uint8Array(body),
  })).json();
  if (!saved.id || !saved.parents?.includes(folderId)) throw new HttpError(503, "Drive did not confirm saving the agreement.");
  return { id: saved.id as string, folderUrl: `https://drive.google.com/drive/folders/${folderId}` };
}
