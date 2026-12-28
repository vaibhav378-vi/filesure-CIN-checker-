export function exportCSV(results) {
  if (!results?.length) return;

  const headers = [
    "Identifier", "Entity", "Valid", "Listing Status",
    "State", "Incorporation Year", "Company Type", "Errors"
  ];

  const rows = results.map(item => [
    item.input,
    item.type,
    item.valid ? "Valid" : "Invalid",
    item.listingStatus || "",
    item.state || "",
    item.incorporationYear || "",
    item.companyType || "",
    (item.errors || []).join("; ")
  ]);

  const escape = value =>
    `"${String(value ?? "").replace(/"/g, '""')}"`;

  const csv = [headers, ...rows]
    .map(row => row.map(escape).join(","))
    .join("\r\n");

  const blob = new Blob(["\uFEFF" + csv], {
    type: "text/csv;charset=utf-8;"
  });

  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");

  link.href = url;
  link.download = "filesure-validation-results.csv";
  link.click();

  URL.revokeObjectURL(url);
}
