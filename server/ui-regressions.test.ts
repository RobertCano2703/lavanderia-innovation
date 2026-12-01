import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";

describe("regresiones de acceso y precios en la UI", () => {
  const home = readFileSync(resolve(process.cwd(), "client/src/pages/Home.tsx"), "utf8");
  const db = readFileSync(resolve(process.cwd(), "server/db.ts"), "utf8");
  const css = readFileSync(resolve(process.cwd(), "client/src/index.css"), "utf8");

  it("envía el precio del servicio seleccionado y muestra Acceder en la portada", () => {
    expect(home).toContain("servicePrice: requestedPrice");
    expect(home).toContain("Valor del servicio: {money(selected.price)}");
    expect(home).toContain("<ShieldCheck size={16} /> Acceder");
    expect(home).toContain("<ShieldCheck size={15} /> Acceder");
  });

  it("mantiene Servicios visible en la navegación móvil de la portada", () => {
    expect(home).toContain('<a href="#servicios" onClick={() => setShowServices(true)}>Servicios</a>');
    expect(css).toContain('@media (max-width:800px)');
    expect(css).toContain('.public-nav nav { display:flex; order:3; width:100%');
    expect(css).toContain('overflow-x:auto');
    expect(home).toContain('className="services-close"');
    expect(home).toContain('setShowServices(false)');
    expect(home).toContain('window.location.hash = "inicio"');
    expect(css).toContain('.services-close');
  });

  it("usa un diálogo visual para confirmar la eliminación de domiciliarios", () => {
    expect(home).toContain('title="Eliminar domiciliario"');
    expect(home).toContain('deleteTarget !== null');
    expect(home).toContain('¿Eliminar este domiciliario?');
    expect(home).toContain('Esta acción quitará a <b>{deleteTarget?.name}</b>');
    expect(home).toContain('Eliminar domiciliario</Button>');
    expect(home).not.toContain('window.confirm(`¿Eliminar ${c.name}?`)');
    expect(css).toContain('.delete-dialog');
    expect(css).toContain('.delete-icon');
  });

  it("restringe teléfonos a dígitos y valida correos con formato flexible", () => {
    expect(home).toContain("function isValidBusinessEmail");
    expect(home).toContain('type="tel" inputMode="numeric" maxLength={10}');
    // Patrones HTML retirados en favor de noValidate y validación lógica
    expect(home).not.toContain('pattern="[0-9]{10}"');
    expect(home).toContain("sanitizeLocalPhone(e.target.value)");
    expect(home).toContain("El correo debe tener un formato válido, por ejemplo cliente@correo.com.");
    // Patrones HTML retirados en favor de noValidate y validación lógica
    expect(home).not.toContain('pattern="[^\\\\s@]+@[^\\\\s@]+\\\\.[a-z]{2,}"');
    expect(home).toContain("function Couriers");
    expect(home).toContain("const phone = sanitizeLocalPhone(form.phone)");
    expect(home).toContain("isValidBusinessEmail(email)");
    expect(home).toContain("form.email && !isValidBusinessEmail(form.email)");
    expect(home).toContain("function UsersModule");
  });

  it("mantiene Clientes y Usuarios accesibles mediante scroll horizontal en móvil", () => {
    expect(home).toContain('aria-label="Tabla de clientes, desliza horizontalmente para ver acciones"');
    expect(home).toContain('aria-label="Tabla de usuarios, desliza horizontalmente para ver acciones"');
    expect(home).toContain('className="table-scroll-hint"');
    expect(home).toContain('<Eye size={16} />');
    expect(home).toContain('<Pencil size={16} />');
    expect(css).toContain('.table-scroll { width:100%; overflow-x:auto;');
    expect(css).toContain('.table-panel .table-scroll-hint { display:block; }');
    expect(css).toContain('-webkit-overflow-scrolling:touch');
  });

  it("muestra una vista previa térmica después de crear la solicitud pública", () => {
    expect(home).toContain("setPreviewTicket(persistedTicket)");
    expect(home).toContain('className="receipt-dialog public-receipt-dialog"');
    expect(home).toContain("Tel. {previewTicket.phone}");
    expect(home).toContain("{money(previewTicket.total)}");
    expect(home).toContain("Revisa la tira térmica y decide si deseas imprimirla.");
  });

  it("sincroniza clientes persistidos en el panel administrativo", () => {
    expect(home).toContain("trpc.clients.list.useQuery");
    expect(home).toContain("clientsQuery.data");
    expect(home).toContain("id: result.clientId");
  });

  it("muestra porcentajes reales en el Dashboard basados en la distribución de tickets", () => {
    expect(home).toContain("const total = Math.max(1, tickets.length)");
    expect(home).toContain("Math.round((value / total) * 100)");
    expect(home).toContain("className=\"metric-trend\">+{percentage}%</span>");
    expect(home).not.toContain('className="metric-trend">+12%</span>');
  });

  it("envía los cambios de estado al backend para conservarlos después de recargar", () => {
    expect(home).toContain("trpc.tickets.updateStatus.useMutation");
    expect(home).toContain("courierName: ticket?.courier");
    expect(home).toContain("onSaveAssignment={(id, status, courierName) => { const courier = couriers.find(item => item.name === courierName); updateTicketStatus.mutate({ id, status, courierName, courierPhone: courier?.phone }); }}");
    expect(home).toContain("onStatusChange={onStatusChange}");
  });

  it("persiste el domiciliario al editar un ticket", () => {
    expect(home).toContain("onSaveAssignment(editing.id, form.status, form.courier)");
  });

  it("permite habilitar o deshabilitar domiciliarios y guarda la disponibilidad", () => {
    expect(home).toContain("trpc.deliveryPersonnel.updateActive.useMutation");
    expect(home).toContain("onToggleActive={");
    expect(home).toContain("onToggleActive(c, checked)");
  });

  it("restaura la sesión mediante auth.me y la elimina solo al cerrar sesión", () => {
    expect(home).toContain("trpc.auth.me.useQuery");
    expect(home).toContain("authMe.data");
    expect(home).toContain('window.localStorage.getItem("lavanderia_admin_session") === "active"');
    expect(home).toContain('window.localStorage.removeItem("lavanderia_admin_session")');
    expect(home).toContain("trpc.auth.localLogin.useMutation");
    expect(home).toContain("trpc.auth.logout.useMutation");
  });

  it("mantiene el precio del ticket como fuente del recibo POS", () => {
    expect(home).toContain("servicePrice: requestedPrice");
    expect(home).toContain("Valor del servicio: {money(selected.price)}");
    expect(home).toContain("ticket.total");
    expect(home).toContain("window.print()");
    expect(home).toContain("receipt-dialog");
    expect(home).toContain("Vista previa de la tira térmica antes de imprimir");
    expect(home).toContain("onPrint={t => setPreviewTicket(t)}");
    expect(home).toContain("setPreviewTicket(null)");
  });

  it("mantiene el login sin credenciales demo y con navegación de marca", () => {
    expect(home).toContain('className="login-brand brand brand-light"');
    expect(home).toContain('aria-label="Volver a la página principal"');
    expect(home).not.toContain("Demo: admin / admin123");
    expect(home).toContain('className="login-button"');
  });

  it("expone Configuración como módulo navegable y editable", () => {
    expect(home).toContain('onClick={() => chooseModule("configuracion")}');
    expect(home).toContain('new URLSearchParams(window.location.search).get("module") === "configuracion"');
    expect(home).toContain('module === "configuracion"');
    expect(home).toContain("Información del negocio");
    expect(home).toContain("Horarios de recogida");
    expect(home).toContain("Configuración guardada en esta sesión");
  });

  it("deja Crear cliente únicamente dentro del selector de clientes", () => {
    expect(home).toContain('<option value="__new__">+ Crear cliente nuevo</option>');
    expect(home).not.toContain('className="inline-create-button"');
    expect(home).not.toContain('>+ Crear cliente</Button>');
  });

  it("permite seleccionar domiciliarios activos y conserva uno asignado al editar", () => {
    expect(home).toContain("couriers={couriers}");
    expect(home).toContain('value={form.courier}');
    expect(home).toContain('<option value="">Sin asignar</option>');
    expect(home).toContain("courier.active || courier.name === form.courier");
    expect(home).toContain('value={courier.name}');
    expect(home).toContain("courier.phone");
  });

  it("protege tickets con consecutivo visible, archivo lógico y módulo histórico", () => {
    expect(home).toContain('"TK-" + (Math.max(0, ...tickets.map(ticket => { const num = parseInt(ticket.ticket.replace("TK-", "")); return isNaN(num) ? 0 : num; })) + 1)');
    expect(home).toContain('trpc.tickets.archived.useQuery');
    expect(home).toContain('trpc.tickets.archive.useMutation');
    expect(home).toContain('module === "ticketsArchivados"');
    expect(home).toContain('title="Archivar ticket"');
    expect(home).not.toContain('title="Eliminar"');
    expect(home).toContain('deleteArchived.useMutation');
  });

  it("exige teléfono local de 10 dígitos y desactiva validación HTML nativa", () => {
    expect(home).toContain('type="tel" inputMode="numeric" maxLength={10}');
    expect(home).toContain('sanitizeLocalPhone(e.target.value)');
    expect(home).toContain('El teléfono debe tener exactamente 10 dígitos numéricos, sin indicativo.');
    expect(home).toContain('noValidate');
  });

  it("protege clientes y valida teléfono y correo antes de crear duplicados", () => {
    expect(home).toContain('function normalizePhone');
    expect(home).toContain('function normalizeEmail');
    expect(home).toContain('Ya existe un cliente con ese teléfono o correo');
    expect(home).toContain('className="active-label">Protegido</span>');
    expect(home).not.toContain('setDeleteClient');
  });

  it("permite editar archivados y conserva el estado histórico visible", () => {
    expect(home).toContain('trpc.tickets.updateArchived.useMutation');
    expect(home).toContain('function ArchivedTickets({ tickets, onPrint, onSave');
    expect(home).toContain('title="Editar"');
    expect(home).toContain('status-badge status-archived');
    expect(home).toContain('Archivado</span>');
  });

  it("reactiva tickets al cambiar a un estado operativo y elimina solo desde archivados", () => {
    expect(home).toContain('if (result.reactivated) { setModule("tickets")');
    expect(home).toContain('onDelete={(id) => deleteArchivedTicket.mutate({ id })}');
    expect(home).toContain('title="Eliminar definitivamente"');
    expect(home).toContain('¿Eliminar definitivamente este ticket?');
    expect(db).toContain('deleteArchivedTicket');
    expect(db).toContain('and(eq(tickets.id, id), isNotNull(tickets.archivedAt))');
  });

  it("muestra marca de agua de archivado o cancelación en el recibo", () => {
    expect(home).toContain('receipt-watermark');
    expect(home).toContain('"CANCELADO" : "ARCHIVADO"');
    expect(home).toContain('previewTicket.archived');
  });
});
