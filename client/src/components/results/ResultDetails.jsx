export default function ResultDetails({ item }) {
  return (
    <div className="detail-grid">
      <div><span>Entity</span><strong>{item.entityType || item.type || "—"}</strong></div>
      <div><span>Listing indicator</span><strong>{item.listingStatus || "Not applicable"}</strong></div>
      <div><span>State code</span><strong>{item.stateCode || "—"}</strong></div>
      <div><span>State</span><strong>{item.state || "Not encoded"}</strong></div>
      <div><span>Company type</span><strong>{item.companyType || "—"}</strong></div>
      <div><span>Industry code</span><strong>{item.industryCode || "—"}</strong></div>
      <div><span>Registration number</span><strong>{item.registrationNumber || "—"}</strong></div>
      <div><span>Incorporation year</span><strong>{item.incorporationYear || "Not encoded"}</strong></div>
    </div>
  );
}
