import {
  Award,
  Bell,
  Building2,
  CalendarDays,
  CalendarHeart,
  FileText,
  GraduationCap,
  Medal,
  type LucideIcon,
} from "lucide-react";

export type AdminSection = {
  id: string;
  title: string;
  description: string;
  path: string;
  icon: LucideIcon;
  /** Public API that lists this section's items; omitted when it is not a list. */
  api?: string;
  /** Singular noun for the item count, e.g. "faculty member". */
  noun?: string;
};

export const ADMIN_SECTIONS: AdminSection[] = [
  { id: "content", title: "Website Content", description: "Edit the text on every public page", path: "/Shemford/content", icon: FileText },
  { id: "achievements", title: "Achievements", description: "School awards and recognitions", path: "/Shemford/achievements", icon: Award, api: "/api/achievements", noun: "achievement" },
  { id: "toppers", title: "Toppers", description: "Board result toppers with photos", path: "/Shemford/toppers", icon: Medal, api: "/api/toppers", noun: "topper" },
  { id: "announcements", title: "Announcements", description: "Notices and circulars with attachments", path: "/Shemford/announcements", icon: Bell, api: "/api/announcements", noun: "announcement" },
  { id: "calender", title: "Calendar", description: "Holidays and academic dates", path: "/Shemford/calender", icon: CalendarDays, api: "/api/calendar", noun: "calendar entry" },
  { id: "events", title: "Events", description: "Upcoming school events", path: "/Shemford/events", icon: CalendarHeart, api: "/api/events", noun: "event" },
  { id: "facilities", title: "Facilities", description: "Campus facilities and features", path: "/Shemford/facilities", icon: Building2, api: "/api/facilities", noun: "facility" },
  { id: "faculties", title: "Faculty", description: "Teachers and their profiles", path: "/Shemford/faculties", icon: GraduationCap, api: "/api/faculties", noun: "faculty member" },
];
