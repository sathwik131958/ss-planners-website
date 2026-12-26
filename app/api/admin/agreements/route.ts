import { agreementCustomerName, agreementHtml, storeAgreement } from "@/lib/admin/agreement";
import { failure, result } from "@/lib/admin/http";
import { guardWrite, jsonBody } from "@/lib/admin/security";

export async function POST(request: Request) {
  try {
    await guardWrite(request);
    const body = await jsonBody(request, 150000);
    const html = agreementHtml(body?.blocks);
    const customerName = agreementCustomerName(body?.blocks);
    const saved = await storeAgreement(html, customerName);
    return result(saved, 201);
  } catch (error) {
    return failure(error);
  }
}
