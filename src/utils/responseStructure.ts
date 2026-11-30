import type { ZodType } from "zod";

interface SuccessResponse<Template> {
  success: true;
  message: string;
  data: Template;
}

export const successResponse = <Template>({
  message,
  data,
}: {
  message: string;
  data: Template;
}): SuccessResponse<Template> => ({
  success: true,
  message,
  data,
});

type ResponseSchemaStructure<Status extends number, Template extends ZodType> = Record<
  Status,
  {
    description: string;
    content: {
      "application/json": {
        schema: Template;
      };
    };
  }
>;

const createResponseSchemaStructure = <Status extends number, Template extends ZodType>(
  statusCode: Status,
  schema: Template,
  description: string
): ResponseSchemaStructure<Status, Template> => ({
  [statusCode]: {
    description,
    content: {
      "application/json": {
        schema,
      },
    },
  },
});

export const genericErrorResponseSchemaStructure = <
  Status extends number,
  Template extends ZodType,
>(
  statusCode: Status,
  schema: Template,
  description = "Generic error"
): ResponseSchemaStructure<Status, Template> =>
  createResponseSchemaStructure(statusCode, schema, description);

export const genericSuccessResponseSchemaStructure = <
  Status extends number,
  Template extends ZodType,
>(
  statusCode: Status,
  schema: Template,
  description = "Generic response"
): ResponseSchemaStructure<Status, Template> =>
  createResponseSchemaStructure(statusCode, schema, description);
