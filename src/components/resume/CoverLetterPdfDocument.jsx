import { Document, Page, StyleSheet, Text, View } from "@react-pdf/renderer";

const styles = StyleSheet.create({ page: { paddingVertical: 62, paddingHorizontal: 51, color: "#1f2933", fontFamily: "Helvetica", fontSize: 11, lineHeight: 1.6 }, paragraph: { marginBottom: 14 }, });
export default function CoverLetterPdfDocument({ text }) { return <Document><Page size="A4" style={styles.page} wrap><View>{text.split(/\n\s*\n/).map((paragraph, index) => <Text key={index} style={styles.paragraph} orphans={2} widows={2}>{paragraph}</Text>)}</View></Page></Document>; }
