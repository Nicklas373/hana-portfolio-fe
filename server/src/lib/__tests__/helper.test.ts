import { describe, expect, it } from "vitest";
import {
  errorFormatter,
  errorHandler,
  getBodyParserError,
  messageErrorFormatter,
} from "../helper";
import { nvErrorWrapper } from "../wrapper/errorWrapper";

describe("helper utilities", () => {
  describe("errorFormatter", () => {
    it("strips double quotes from string and Error inputs", () => {
      expect(errorFormatter('Invalid "token"')).toBe("Invalid token");
      expect(errorFormatter(new Error('Failed "parse"'))).toBe("Failed parse");
    });

    it("serializes plain objects and handles circular objects safely", () => {
      expect(errorFormatter({ code: 400, reason: "bad" })).toBe(
        "{code:400,reason:bad}",
      );

      const circular: Record<string, unknown> = {};
      circular.self = circular;
      expect(errorFormatter(circular)).toBe("Fail to parse error message :(");
    });
  });

  describe("getBodyParserError", () => {
    it("maps malformed JSON, payload too large, and unsupported charset errors", () => {
      const syntaxErr = Object.assign(new SyntaxError("Unexpected token"), {
        body: "{",
      });
      expect(getBodyParserError(syntaxErr)).toEqual({
        status: 400,
        message: "Malformed JSON request body.",
      });

      expect(
        getBodyParserError({ type: "entity.too.large", status: 413 }),
      ).toEqual({
        status: 413,
        message: "Request payload is too large.",
      });

      expect(
        getBodyParserError({ type: "charset.unsupported", status: 415 }),
      ).toEqual({
        status: 415,
        message: "Unsupported request charset.",
      });
    });

    it("returns null for non-body-parser errors or primitives", () => {
      expect(getBodyParserError(null)).toBeNull();
      expect(getBodyParserError("error")).toBeNull();
      expect(getBodyParserError(new Error("Generic"))).toBeNull();
    });
  });

  describe("messageErrorFormatter", () => {
    it("strips HTML tags, collapses whitespace, and truncates long messages", () => {
      expect(messageErrorFormatter(null)).toBe("");
      expect(
        messageErrorFormatter("  <p>Upstream</p>\n  <b>error</b>   occurred  "),
      ).toBe("Upstream error occurred");

      const longText = "a".repeat(300);
      const formatted = messageErrorFormatter(longText, 10);
      expect(formatted).toBe("aaaaaaaaaa...");
    });
  });

  describe("errorHandler", () => {
    it("throws nvErrorWrapper with upstream body error details when present", async () => {
      const response = new Response(
        JSON.stringify({
          body: { message: "Forbidden", error: "Missing permission" },
        }),
        { status: 403 },
      );

      await expect(errorHandler(response)).rejects.toBeInstanceOf(
        nvErrorWrapper,
      );
    });

    it("throws nvErrorWrapper with formatted fallback message when response body is invalid JSON", async () => {
      const response = new Response("not-json", { status: 500 });

      await expect(errorHandler(response)).rejects.toMatchObject({
        success: false,
        status: 500,
        message: "Request error",
        data: [],
      });
    });
  });
});
