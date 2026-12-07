import { Document, Font, Link, Page, StyleSheet, Text, View } from "@react-pdf/renderer";
import { formatDateRange, sortReverseChronological } from "@/lib/resume/resumeFormatting";
import { sanitizeUrl } from "@/lib/resume/resumeSanitization";
import { getWorkAuthorisationOutput } from "@/lib/resume/resumeRules";

Font.registerHyphenationCallback((word) => [word]);

const styles = StyleSheet.create({
  page: { paddingVertical: 51, paddingHorizontal: 45, color: "#1f2933", fontFamily: "Helvetica", fontSize: 10.3, lineHeight: 1.38 },
  name: { fontFamily: "Helvetica-Bold", fontSize: 22, lineHeight: 1.08 },
  contact: { flexDirection: "row", flexWrap: "wrap", marginTop: 6, color: "#39434d" },
  contactItem: { marginRight: 7, color: "#1f2933", textDecoration: "none" },
  separator: { marginRight: 7, color: "#8a949d" },
  section: { marginTop: 10 },
  heading: { fontFamily: "Helvetica-Bold", fontSize: 10.8, lineHeight: 1.22, borderBottomWidth: 1, borderBottomColor: "#c7cdd3", paddingBottom: 3, marginBottom: 5 },
  item: { marginTop: 6 },
  itemHead: { flexDirection: "row", justifyContent: "space-between", gap: 12 },
  itemTitle: { fontFamily: "Helvetica-Bold", fontSize: 10.5, flex: 1 },
  meta: { color: "#52606d", fontSize: 10.3, fontFamily: "Helvetica" },
  small: { color: "#52606d", marginTop: 1, fontFamily: "Helvetica" },
  paragraph: { marginTop: 0 },
  list: { marginTop: 4 },
  bulletRow: { flexDirection: "row", alignItems: "flex-start", marginBottom: 1 },
  bulletMarker: { width: 12, flexGrow: 0, flexShrink: 0 },
  bulletText: { flex: 1 },
});

function clean(items = []) { return (Array.isArray(items) ? items : [items]).flatMap((item) => String(item || "").split(/\r?\n/)).map((item) => item.trim()).filter((item) => item && item.toLowerCase() !== "undefined" && item.toLowerCase() !== "null"); }
function safeLink(label, href) { const url = sanitizeUrl(href); return url ? <Link src={url} style={styles.contactItem}>{label}</Link> : <Text style={styles.contactItem}>{label}</Text>; }
function Contact({ data }) { const personal = data.personal || {}; const parts = [[personal.address, personal.address], [personal.phone, `tel:${personal.phone}`], [personal.email, `mailto:${personal.email}`], ["LinkedIn", personal.linkedin], ["Portfolio", personal.portfolio]].filter(([, href]) => href); return <View style={styles.contact}>{parts.map(([label, href], index) => <View key={`${label}-${index}`} style={{ flexDirection: "row" }}>{index ? <Text style={styles.separator}>|</Text> : null}{safeLink(label, href)}</View>)}</View>; }
function List({ items }) { const values = clean(items); return values.length ? <View style={styles.list}>{values.map((item, index) => <View key={`${item}-${index}`} style={styles.bulletRow}><Text style={styles.bulletMarker}>•</Text><Text style={styles.bulletText} orphans={2} widows={2}>{item}</Text></View>)}</View> : null; }
function Section({ title, children }) { return <View style={styles.section}><Text style={styles.heading} minPresenceAhead={24}>{title.toUpperCase()}</Text>{children}</View>; }

export default function ResumePdfDocument({ data }) {
  const personal = data.personal || {};
  const experiences = sortReverseChronological(data.experiences || []).filter((item) => item && (item.jobTitle || item.company || clean(item.bullets).length));
  const education = sortReverseChronological(data.education || []).filter((item) => item && (item.course || item.institution));
  const additional = [getWorkAuthorisationOutput(personal.workAuthorisation), ...(data.additional || [])];
  const renderExperience = experiences.length ? <Section title="Professional Experience">{experiences.map((item, index) => <View style={styles.item} key={item.id || index}><View style={styles.itemHead} minPresenceAhead={20}><Text style={styles.itemTitle}>{[item.jobTitle, item.company].filter(Boolean).join(" | ") || "Experience"}</Text>{formatDateRange(item.startDate, item.endDate, item.current) ? <Text style={styles.meta}>{formatDateRange(item.startDate, item.endDate, item.current)}</Text> : null}</View>{item.location ? <Text style={styles.small} orphans={2} widows={2}>{item.location}</Text> : null}{item.companyContext ? <Text style={styles.small} orphans={2} widows={2}>{item.companyContext}</Text> : null}<List items={item.bullets} /></View>)}</Section> : null;
  const renderEducation = education.length ? <Section title="Education">{education.map((item, index) => <View style={styles.item} key={item.id || index}><View style={styles.itemHead} minPresenceAhead={20}><Text style={styles.itemTitle}>{[item.course, item.institution].filter(Boolean).join(" | ")}</Text>{formatDateRange(item.startDate, item.endDate, item.current) ? <Text style={styles.meta}>{formatDateRange(item.startDate, item.endDate, item.current)}</Text> : null}</View>{item.location ? <Text style={styles.small} orphans={2} widows={2}>{item.location}</Text> : null}</View>)}</Section> : null;
  const renderSimple = (title, items) => clean(items).length ? <Section title={title}><List items={items} /></Section> : null;
  const core = data.applicationType === "entry" ? [renderExperience, renderSimple("Certifications & Training", data.certifications), renderEducation] : [renderExperience, renderEducation, renderSimple("Certifications & Training", data.certifications)];
  return <Document><Page size="A4" style={styles.page} wrap><Text style={styles.name}>{personal.fullName || "Your Name"}</Text><Contact data={data} />{data.profile ? <Section title="Professional Profile"><Text style={styles.paragraph} orphans={2} widows={2}>{data.profile}</Text></Section> : null}{core}{renderSimple("Additional Information", additional)}</Page></Document>;
}
