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
  list: { marginTop: 4 },
  bulletRow: { flexDirection: "row", alignItems: "flex-start", marginBottom: 1 },
  bulletMarker: { width: 12, flexGrow: 0, flexShrink: 0 },
  bulletText: { flex: 1 },
});

function clean(items = []) { return (Array.isArray(items) ? items : [items]).flatMap((item) => String(item || "").split(/\r?\n/)).map((item) => item.trim()).filter((item) => item && item.toLowerCase() !== "undefined" && item.toLowerCase() !== "null"); }
function SectionHeading({ title }) { return <Text style={styles.heading}>{title.toUpperCase()}</Text>; }
function safeLink(label, href) { const url = sanitizeUrl(href); return url ? <Link src={url} style={styles.contactItem}>{label}</Link> : <Text style={styles.contactItem}>{label}</Text>; }
function Contact({ data }) { const personal = data.personal || {}; const parts = [[personal.address, personal.address], [personal.phone, `tel:${personal.phone}`], [personal.email, `mailto:${personal.email}`], ["LinkedIn", personal.linkedin], ["Portfolio", personal.portfolio]].filter(([, href]) => href); return <View style={styles.contact}>{parts.map(([label, href], index) => <View key={`${label}-${index}`} style={{ flexDirection: "row" }}>{index ? <Text style={styles.separator}>|</Text> : null}{safeLink(label, href)}</View>)}</View>; }
function BulletItem({ item }) { return <View style={styles.bulletRow}><Text style={styles.bulletMarker}>•</Text><Text style={styles.bulletText} orphans={2} widows={2}>{item}</Text></View>; }
function BulletList({ items }) { const values = clean(items); return values.length ? <View style={styles.list}>{values.map((item, index) => <BulletItem item={item} key={`${item}-${index}`} />)}</View> : null; }
function EducationItem({ item }) { return <View style={styles.item}><View style={styles.itemHead}><Text style={styles.itemTitle}>{[item.course, item.institution].filter(Boolean).join(" | ")}</Text>{formatDateRange(item.startDate, item.endDate, item.current) ? <Text style={styles.meta}>{formatDateRange(item.startDate, item.endDate, item.current)}</Text> : null}</View>{item.location ? <Text style={styles.small} orphans={2} widows={2}>{item.location}</Text> : null}</View>; }
function ExperienceHeader({ item }) { return <><View style={styles.itemHead}><Text style={styles.itemTitle}>{[item.jobTitle, item.company].filter(Boolean).join(" | ") || "Experience"}</Text>{formatDateRange(item.startDate, item.endDate, item.current) ? <Text style={styles.meta}>{formatDateRange(item.startDate, item.endDate, item.current)}</Text> : null}</View>{item.location ? <Text style={styles.small} orphans={2} widows={2}>{item.location}</Text> : null}</>; }
function ExperienceBody({ item }) { return <>{item.companyContext ? <Text style={styles.small} orphans={2} widows={2}>{item.companyContext}</Text> : null}<BulletList items={item.bullets} /></>; }
function ExperienceItem({ item, includeHeading = false }) { return <View style={styles.item}>{includeHeading ? <View wrap={false}><SectionHeading title="Professional Experience" /><ExperienceHeader item={item} /></View> : <View wrap={false}><ExperienceHeader item={item} /></View>}<ExperienceBody item={item} /></View>; }
function SimpleSection({ title, items }) { const values = clean(items); if (!values.length) return null; return <View style={styles.section}><View wrap={false}><SectionHeading title={title} /><BulletItem item={values[0]} /></View><View>{values.slice(1).map((item, index) => <BulletItem item={item} key={`${item}-${index + 1}`} />)}</View></View>; }
function EducationSection({ items }) { if (!items.length) return null; return <View style={styles.section}><View wrap={false}><SectionHeading title="Education" /><EducationItem item={items[0]} /></View>{items.slice(1).map((item, index) => <View wrap={false} key={item.id || index + 1}><EducationItem item={item} /></View>)}</View>; }
function ExperienceSection({ items }) { if (!items.length) return null; return <View style={styles.section}><ExperienceItem item={items[0]} includeHeading />{items.slice(1).map((item, index) => <ExperienceItem item={item} key={item.id || index + 1} />)}</View>; }

export default function ResumePdfDocument({ data }) {
  const personal = data.personal || {};
  const experiences = sortReverseChronological(data.experiences || []).filter((item) => item && (item.jobTitle || item.company || clean(item.bullets).length));
  const education = sortReverseChronological(data.education || []).filter((item) => item && (item.course || item.institution));
  const additional = [getWorkAuthorisationOutput(personal.workAuthorisation), ...(data.additional || [])];
  const profile = data.profile ? <View style={styles.section}><SectionHeading title="Professional Profile" /><Text orphans={2} widows={2}>{data.profile}</Text></View> : null;
  const core = data.applicationType === "entry" ? [<ExperienceSection items={experiences} key="experience" />, <SimpleSection title="Certifications & Training" items={data.certifications} key="certifications" />, <EducationSection items={education} key="education" />] : [<ExperienceSection items={experiences} key="experience" />, <EducationSection items={education} key="education" />, <SimpleSection title="Certifications & Training" items={data.certifications} key="certifications" />];
  return <Document><Page size="A4" style={styles.page} wrap><Text style={styles.name}>{personal.fullName || "Your Name"}</Text><Contact data={data} />{profile}{core}<SimpleSection title="Additional Information" items={additional} /></Page></Document>;
}
