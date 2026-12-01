import { Entity } from "electrodb";
import { envs } from "@/config";
import { Client } from "../connection/dynamoDbConnect";

export const EmailReservation = new Entity(
  {
    model: {
      entity: "emailReservation",
      service: "skincare",
      version: "1",
    },
    attributes: {
      email: {
        type: "string",
        required: true,
        set: (value): string | undefined => value?.trim().toLowerCase(),
      },
      userId: {
        type: "string",
        required: true,
      },
    },
    indexes: {
      primary: {
        pk: {
          field: "PK",
          composite: ["email"],
          // oxlint-disable-next-line no-template-curly-in-string
          template: "EMAIL#${email}",
        },
        sk: {
          field: "SK",
          composite: [],
          template: "EMAIL",
        },
      },
    },
  },
  {
    table: envs.DYNAMODB_TABLE,
    client: Client,
  }
);
