import { ERRORS } from "../constants/errors";
import { getAuthorProfile } from "../services/author.service";
import { errorResponse } from "../utils/error-response";
import { isUuid, validatePagination } from "../validators/blog.validator";

type AuthorContext = { params: Promise<{ id: string }> };

export const getAuthorController = async (request: Request, { params }: AuthorContext) => {
  const { id } = await params;
  if (!isUuid(id)) return errorResponse(ERRORS.INVALID_AUTHOR_ID);

  const query = new URL(request.url).searchParams;
  const pagination = validatePagination(query);
  if (!pagination) return errorResponse(ERRORS.INVALID_PAGINATION);

  try {
    const search = query.get("search")?.trim() ?? "";
    const profile = await getAuthorProfile(id, search, pagination);
    if (!profile) return errorResponse(ERRORS.AUTHOR_NOT_FOUND);
    return Response.json(profile);
  } catch {
    return errorResponse(ERRORS.FETCH_AUTHOR_FAILED);
  }
};
