
export const SEED_DB = {
  meta: { lastUpdatedISO: new Date().toISOString() },
  customers: [
    { id: "CUST-1001", name: "Nordic Tools AB", email: "customer@company.com", phone: "+46 70 123 45 67", address: "Industrigatan 12, 111 22 Stockholm", orgNo: "556000-0000", notes: "VIP-kund. Föredrar mejl." },
    { id: "CUST-1002", name: "Arsa Bygg & Service", email: "info@arsabygg.se", phone: "+46 73 555 33 11", address: "Verkstadsvägen 4, 123 45 Årsta", orgNo: "559999-9999", notes: "" },
    { id: "CUST-1003", name: "Kyla & Kompressor i Norr", email: "order@kylanorr.se", phone: "+46 8 444 22 11", address: "Terminalvägen 8, 901 00 Umeå", orgNo: "556111-1111", notes: "Ring innan leverans." }
  ],
  orders: [
    {
      id: "SO-1042",
      customerId: "CUST-1001",
      title: "Kompressor låter konstigt",
      description: "Compressor making abnormal noise. Needs inspection and possible part replacement.",
      status: "In progress",
      priority: "High",
      assignedTo: "M. Khan",
      dueDate: "2025-12-15",
      createdAt: "2025-12-12T08:10:00.000Z",
      worklog: [
        { at: "2025-12-12T09:10:00.000Z", note: "Initial diagnostics started" },
        { at: "2025-12-12T10:45:00.000Z", note: "Spare part availability checked" }
      ],
      notes: ""
    },
    {
      id: "SO-1043",
      customerId: "CUST-1002",
      title: "Service av högtryckstvätt",
      description: "Årlig service + kontroll av slang och munstycke.",
      status: "Open",
      priority: "Medium",
      assignedTo: "A. Nilsson",
      dueDate: "2025-12-20",
      createdAt: "2025-12-13T11:00:00.000Z",
      worklog: [],
      notes: ""
    },
    {
      id: "SO-1044",
      customerId: "CUST-1003",
      title: "Läckage i kylsystem",
      description: "Kunden rapporterar tryckfall. Leta läckage och fyll på köldmedium vid behov.",
      status: "Waiting",
      priority: "High",
      assignedTo: "J. Svensson",
      dueDate: "2025-12-18",
      createdAt: "2025-12-14T08:30:00.000Z",
      worklog: [],
      notes: ""
    }
  ]
};
