import { company } from "@/lib/data";
import { MailIcon, PhoneIcon, PinIcon, ClockIcon } from "@/components/Icons";

export function TopBar() {
  return (
    <div className="topbar">
      <div className="container topbar__inner">
        <div className="topbar__group">
          <span className="topbar__meta">
            <ClockIcon />
            {company.hours}
          </span>
        </div>
        <div className="topbar__group">
          <span className="topbar__meta">
            <PinIcon />
            {company.address.city}
          </span>
          <a href={company.phones[0].href}>
            <PhoneIcon />
            {company.phones[0].display}
          </a>
          <a href={company.emailHref}>
            <MailIcon />
            {company.email}
          </a>
        </div>
      </div>
    </div>
  );
}
