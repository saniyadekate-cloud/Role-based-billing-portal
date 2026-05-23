const roles = {
  finance: {
    label: "Finance Lead",
    summary: "Review invoices, payments, and usage across the account.",
    tags: {
      billingTag: "Auto-pay enabled",
      planTag: "Enterprise",
      accessTag: "Full access",
      alertTag: "High signal"
    },
    metrics: {
      revenueAmount: "$84,240",
      segmentLabel: "enterprise customers",
      activePlans: "18",
      pendingInvoices: "4",
      collectionRate: "98.4%",
      netRevenue: "$73,960",
      netTrend: "▲ 8.1% vs last month",
      chargebacks: "2",
      chargebackTrend: "No action required",
      averageArr: "$4.6K",
      arrTrend: "▲ 5.2% growth",
      overage: "$1,180",
      overageTrend: "Watch the 3 largest accounts"
    },
    invoices: [
      { id: "INV-2418", customer: "Northstar Labs", due: "May 28", status: "paid", amount: "$8,940" },
      { id: "INV-2419", customer: "Aster AI", due: "May 31", status: "open", amount: "$12,420" },
      { id: "INV-2420", customer: "Luma Works", due: "Jun 03", status: "review", amount: "$4,880" },
      { id: "INV-2421", customer: "Mosaic Health", due: "Jun 05", status: "open", amount: "$6,200" }
    ],
    planLegend: [
      { label: "Enterprise", value: "48%", color: "#8b5cf6" },
      { label: "Growth", value: "32%", color: "#22c55e" },
      { label: "Starter", value: "13%", color: "#38bdf8" },
      { label: "Pilot", value: "7%", color: "#f59e0b" }
    ],
    permissions: [
      ["Invoice export", "Manage payment methods", "Approve credits"],
      ["Override pricing", "View finance audit log", "Team budget controls"]
    ],
    alerts: [
      ["High-value renewal", "Quarterly renewal for Northstar Labs is at risk without a custom discount."],
      ["Payment gate", "Aster AI has an outstanding addon charge that needs approval."],
      ["Usage anomaly", "Luma Works exceeded 120% of included seats this cycle."],
      ["Compliance", "Finance audit log updated for the last 30 days."]
    ]
  },
  admin: {
    label: "Admin",
    summary: "Monitor billing health, adjust access, and prioritize customer escalations.",
    tags: {
      billingTag: "Invoices synced",
      planTag: "Mixed portfolio",
      accessTag: "Limited admin",
      alertTag: "Action needed"
    },
    metrics: {
      revenueAmount: "$72,880",
      segmentLabel: "growth segments",
      activePlans: "14",
      pendingInvoices: "3",
      collectionRate: "96.2%",
      netRevenue: "$67,310",
      netTrend: "▲ 4.6% vs last month",
      chargebacks: "1",
      chargebackTrend: "Follow-up with operations",
      averageArr: "$3.9K",
      arrTrend: "▲ 2.8% growth",
      overage: "$920",
      overageTrend: "Monitor account health"
    },
    invoices: [
      { id: "INV-2440", customer: "Helio Labs", due: "May 29", status: "open", amount: "$5,620" },
      { id: "INV-2441", customer: "Nimbus Retail", due: "Jun 01", status: "paid", amount: "$7,100" },
      { id: "INV-2442", customer: "Vantage Ops", due: "Jun 04", status: "review", amount: "$3,880" }
    ],
    planLegend: [
      { label: "Enterprise", value: "35%", color: "#8b5cf6" },
      { label: "Growth", value: "28%", color: "#22c55e" },
      { label: "Starter", value: "24%", color: "#38bdf8" },
      { label: "Pilot", value: "13%", color: "#f59e0b" }
    ],
    permissions: [
      ["View billing", "Approve seat changes", "Manage user invites"],
      ["Update pricing notes", "View support timeline", "Download reports"]
    ],
    alerts: [
      ["Access review", "Two inactive payment approvers need reassignment."],
      ["Account health", "Nimbus Retail is at risk due to a failed payment attempt."],
      ["Growth opportunity", "Helio Labs is exploring an enterprise upgrade."]
    ]
  },
  support: {
    label: "Support",
    summary: "See account status, service impact, and issue resolution without exposing payment controls.",
    tags: {
      billingTag: "Read-only billing",
      planTag: "Customer focus",
      accessTag: "Support view",
      alertTag: "Customer signal"
    },
    metrics: {
      revenueAmount: "$61,440",
      segmentLabel: "customer success accounts",
      activePlans: "11",
      pendingInvoices: "2",
      collectionRate: "94.8%",
      netRevenue: "$58,620",
      netTrend: "▲ 2.1% vs last month",
      chargebacks: "0",
      chargebackTrend: "No escalation required",
      averageArr: "$3.2K",
      arrTrend: "▲ 1.6% growth",
      overage: "$640",
      overageTrend: "Best to review seats"
    },
    invoices: [
      { id: "INV-2462", customer: "BluePeak", due: "May 30", status: "open", amount: "$2,240" },
      { id: "INV-2463", customer: "OpenLoop", due: "Jun 02", status: "review", amount: "$1,780" }
    ],
    planLegend: [
      { label: "Enterprise", value: "30%", color: "#8b5cf6" },
      { label: "Growth", value: "26%", color: "#22c55e" },
      { label: "Starter", value: "27%", color: "#38bdf8" },
      { label: "Pilot", value: "17%", color: "#f59e0b" }
    ],
    permissions: [
      ["View customer status", "Review billing notes", "View refund requests"],
      ["View onboarding checklist", "Open support tickets", "No payment edits"]
    ],
    alerts: [
      ["Support queue", "BluePeak has an open billing question that needs handoff."],
      ["Ticket backlog", "OpenLoop requested a pricing clarification on a recent invoice."],
      ["SLA", "Two low-tier accounts are at risk of churn if help is delayed."]
    ]
  },
  customer: {
    label: "Customer Success",
    summary: "Track plan health, billing context, and retention signals for top accounts.",
    tags: {
      billingTag: "Summary view",
      planTag: "Key accounts",
      accessTag: "Customer insights",
      alertTag: "Retention watch"
    },
    metrics: {
      revenueAmount: "$68,120",
      segmentLabel: "high-value accounts",
      activePlans: "13",
      pendingInvoices: "2",
      collectionRate: "97.1%",
      netRevenue: "$63,400",
      netTrend: "▲ 6.4% vs last month",
      chargebacks: "0",
      chargebackTrend: "Healthy payer mix",
      averageArr: "$4.1K",
      arrTrend: "▲ 3.5% growth",
      overage: "$760",
      overageTrend: "Upsell opportunity"
    },
    invoices: [
      { id: "INV-2488", customer: "Vertex Studio", due: "May 29", status: "open", amount: "$3,480" },
      { id: "INV-2489", customer: "Foundry One", due: "Jun 02", status: "paid", amount: "$9,120" }
    ],
    planLegend: [
      { label: "Enterprise", value: "42%", color: "#8b5cf6" },
      { label: "Growth", value: "31%", color: "#22c55e" },
      { label: "Starter", value: "18%", color: "#38bdf8" },
      { label: "Pilot", value: "9%", color: "#f59e0b" }
    ],
    permissions: [
      ["View renewal health", "Share billing updates", "Read plan usage"],
      ["Access customer notes", "View invoice history", "No payment actions"]
    ],
    alerts: [
      ["Renewal", "Vertex Studio has a renewal discussion scheduled this Friday."],
      ["Usage", "Foundry One is nearing its seat cap and may need expansion."],
      ["NPS", "Customer success sentiment remains strong with 8.8/10 across top accounts."]
    ]
  }
};

const invoiceTableBody = document.getElementById("invoiceTableBody");
const roleSelect = document.getElementById("roleSelect");
const roleBadge = document.getElementById("roleBadge");
const roleSummary = document.getElementById("roleSummary");
const billingTag = document.getElementById("billingTag");
const planTag = document.getElementById("planTag");
const accessTag = document.getElementById("accessTag");
const alertTag = document.getElementById("alertTag");
const planLegend = document.getElementById("planLegend");
const permissionList = document.getElementById("permissionList");
const alertList = document.getElementById("alertList");

function statusClass(status) {
  if (status === "paid") return "status-paid";
  if (status === "review") return "status-review";
  return "status-open";
}

function renderRole(roleKey) {
  const role = roles[roleKey];

  roleBadge.textContent = role.label;
  roleSummary.textContent = role.summary;
  billingTag.textContent = role.tags.billingTag;
  planTag.textContent = role.tags.planTag;
  accessTag.textContent = role.tags.accessTag;
  alertTag.textContent = role.tags.alertTag;

  document.getElementById("revenueAmount").textContent = role.metrics.revenueAmount;
  document.getElementById("segmentLabel").textContent = role.metrics.segmentLabel;
  document.getElementById("activePlans").textContent = role.metrics.activePlans;
  document.getElementById("pendingInvoices").textContent = role.metrics.pendingInvoices;
  document.getElementById("collectionRate").textContent = role.metrics.collectionRate;
  document.getElementById("netRevenue").textContent = role.metrics.netRevenue;
  document.getElementById("netTrend").textContent = role.metrics.netTrend;
  document.getElementById("chargebacks").textContent = role.metrics.chargebacks;
  document.getElementById("chargebackTrend").textContent = role.metrics.chargebackTrend;
  document.getElementById("averageArr").textContent = role.metrics.averageArr;
  document.getElementById("arrTrend").textContent = role.metrics.arrTrend;
  document.getElementById("overage").textContent = role.metrics.overage;
  document.getElementById("overageTrend").textContent = role.metrics.overageTrend;

  invoiceTableBody.innerHTML = role.invoices
    .map(
      (invoice) => `
        <tr>
          <td>${invoice.id}</td>
          <td>${invoice.customer}</td>
          <td>${invoice.due}</td>
          <td><span class="status-pill ${statusClass(invoice.status)}">${invoice.status}</span></td>
          <td>${invoice.amount}</td>
        </tr>
      `
    )
    .join("");

  planLegend.innerHTML = role.planLegend
    .map(
      (item) => `
        <li>
          <span style="background:${item.color}"></span>
          <span>${item.label}</span>
          <strong>${item.value}</strong>
        </li>
      `
    )
    .join("");

  permissionList.innerHTML = role.permissions
    .map(
      (group) => `
        <div class="permission-item">
          <strong>${group[0]}</strong>
          <div>${group[1]}</div>
          <div>${group[2]}</div>
        </div>
      `
    )
    .join("");

  alertList.innerHTML = role.alerts
    .map(
      (alert) => `
        <li class="alert-item">
          <strong>${alert[0]}</strong>
          <div>${alert[1]}</div>
        </li>
      `
    )
    .join("");

  document.getElementById("donutCenter").textContent = role.planLegend[0].value;
}

roleSelect.addEventListener("change", (event) => {
  renderRole(event.target.value);
});

document.getElementById("refreshData").addEventListener("click", () => {
  const currentRole = roleSelect.value;
  renderRole(currentRole);
  document.querySelector(".hero-panel").style.transform = "scale(1.01)";
  setTimeout(() => {
    document.querySelector(".hero-panel").style.transform = "scale(1)";
  }, 180);
});

document.getElementById("simulatePayment").addEventListener("click", () => {
  const invoiceRows = invoiceTableBody.querySelectorAll("tr");
  if (invoiceRows.length) {
    invoiceRows[0].querySelector(".status-pill").textContent = "paid";
    invoiceRows[0].querySelector(".status-pill").className = "status-pill status-paid";
  }
});

document.getElementById("toggleSidebarHint").addEventListener("click", () => {
  document.querySelector(".sidebar").classList.toggle("hidden");
});

renderRole(roleSelect.value);
