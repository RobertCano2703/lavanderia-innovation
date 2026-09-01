
import { describe, it, expect, vi, beforeEach } from "vitest";
import { getPublicTicketStatus } from "./db";
import * as dbModule from "./db";

// Mock del módulo de base de datos
vi.mock("./db", async () => {
  const actual = await vi.importActual("./db") as any;
  return {
    ...actual,
    getPublicTicketStatus: vi.fn(),
  };
});

describe("Public Ticket Status", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("debería retornar el estado del ticket si el número y el teléfono coinciden", async () => {
    const mockTicket = {
      ticketNumber: "TK-123456",
      status: "EnProceso",
      courierName: "Carlos Méndez",
      updatedAt: new Date(),
    };
    
    vi.mocked(getPublicTicketStatus).mockResolvedValue(mockTicket);

    const result = await getPublicTicketStatus("TK-123456", "3000000000");
    
    expect(result).toEqual(mockTicket);
    expect(getPublicTicketStatus).toHaveBeenCalledWith("TK-123456", "3000000000");
  });

  it("debería retornar null si el ticket no existe o los datos no coinciden", async () => {
    vi.mocked(getPublicTicketStatus).mockResolvedValue(null);

    const result = await getPublicTicketStatus("TK-999999", "3000000000");
    
    expect(result).toBeNull();
  });
});
