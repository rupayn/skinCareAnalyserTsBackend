import { Entity } from "electrodb";
import { envs } from "@/config";
import { Client } from "../connection/dynamoDbConnect";
import { generateId } from "@/config/randomid";

export const Session = new Entity(
  {
    model: {
      entity: "session",
      service: "skincare",
      version: "1",
    },

    attributes: {
      sessionId: {
        type: "string",
        required: true,
        readOnly: true,
        default: (): string => generateId(),
      },

      userId: {
        type: "string",
        required: true,
      },

      refreshTokenHash: {
        type: "string",
        required: true,
      },

      userAgent: {
        type: "string",
        required: false,
      },

      ipAddress: {
        type: "string",
        required: false,
      },

      createdAt: {
        type: "string",
        default: (): string => new Date().toISOString(),
        readOnly: true,
      },

      updatedAt: {
        type: "string",
        default: (): string => new Date().toISOString(),
        watch: "*",
        set: (): string => new Date().toISOString(),
      },
    },

    indexes: {
      primary: {
        pk: {
          field: "PK",
          composite: ["sessionId"],
          // oxlint-disable-next-line no-template-curly-in-string
          template: "SESSION#${sessionId}",
        },

        sk: {
          field: "SK",
          composite: [],
          template: "SESSION",
        },
      },

      byUser: {
        index: "GSI1",
        pk: {
          field: "GSI1PK",
          composite: ["userId"],
          // oxlint-disable-next-line no-template-curly-in-string
          template: "USER#${userId}",
        },

        sk: {
          field: "GSI1SK",
          composite: ["createdAt", "sessionId"],
          // oxlint-disable-next-line no-template-curly-in-string
          template: "SESSION#${createdAt}#${sessionId}",
        },
      },
    },
  },

  {
    table: envs.DYNAMODB_TABLE,
    client: Client,
  }
);
