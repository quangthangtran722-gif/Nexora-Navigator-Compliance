// POST /api/pipeline/filter — rule engine (KHÔNG AI) cho 1 khách hàng (docs/CONTRACT.md §7)
import { ApiError, errorResponse, getCaller, readJson, requireCustomerAccess, requireUuid } from "@/lib/api/http";
import { filterDomain } from "@/lib/pipeline/filterDomain";

export async function POST(request: Request) {
  try {
    const caller = await getCaller(request);
    const body = await readJson(request);
    const customerId = requireUuid(body.customer_id, "customer_id");
    const entityId = body.entity_id === undefined ? undefined : requireUuid(body.entity_id, "entity_id");
    // entity_ids: hỏi bổ sung — mọi nghĩa vụ dùng trường vừa trả lời
    const ids = body.entity_ids;
    if (ids !== undefined && (!Array.isArray(ids) || ids.length === 0 || ids.length > 500)) {
      throw new ApiError(400, "entity_ids phải là mảng 1–500 uuid", "PT400");
    }
    if (ids !== undefined && entityId !== undefined) throw new ApiError(400, "Chỉ gửi entity_id hoặc entity_ids", "PT400");
    const entityIds = (ids as unknown[] | undefined)?.map((x) => requireUuid(x, "entity_ids"));
    requireCustomerAccess(caller, customerId);
    return Response.json(await filterDomain(caller.supabase, customerId, { entityId, entityIds }));
  } catch (err) {
    return errorResponse(err);
  }
}
