import { company } from "@/lib/data";
import { MailIcon, PhoneIcon, PinIcon } from "@/components/Icons";

export function TopBar() {
  return (
    <div className="topbar">
      <div className="container topbar__inner">
        <div className="topbar__group">
          <span className="topbar__gst">GSTIN: {company.gstin}</span>
        </div>
        <div className="topbar__group">
          <span className="topbar__gst">{company.hours}</span>
          <a href={company.phones[0].href}>
            <PhoneIcon />
            {company.phones[0].display}
          </a>
          <a href={company.emailHref}>
            <MailIcon />
            {company.email}
          </a>
          <span className="topbar__gst" style={{ display: "inline-flex", alignItems: "center" }}>
            <PinIcon style={{ marginRight: 6 }} />
            {company.address.city}
          </span>
        </div>
      </div>
    </div>
  );
}
