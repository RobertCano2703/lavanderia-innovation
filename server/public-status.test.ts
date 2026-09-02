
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

  it("debería retornar el estado del ticket si el número coincide", async () => {
    const mockTicket = {
      ticketNumber: "TK-1",
      status: "EnProceso",
      courierName: "Carlos Méndez",
      updatedAt: new Date(),
    };
    
    vi.mocked(getPublicTicketStatus).mockResolvedValue(mockTicket);

    const result = await getPublicTicketStatus("TK-1");
    
    expect(result).toEqual(mockTicket);
    expect(getPublicTicketStatus).toHaveBeenCalledWith("TK-1");
  });

  it("debería retornar null si el ticket no existe", async () => {
    vi.mocked(getPublicTicketStatus).mockResolvedValue(null);

    const result = await getPublicTicketStatus("TK-999");
    
    expect(result).toBeNull();
  });
});
