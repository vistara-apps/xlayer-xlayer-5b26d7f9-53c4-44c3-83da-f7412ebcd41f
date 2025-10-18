import { Citation, Manuscript, MonitoredPaper } from "./types";

export const mockCitations: Citation[] = [
  {
    id: "1",
    originalText: "Smith, J. (2023). Machine Learning in Healthcare. Nature Medicine, 29(4), 123-145.",
    doi: "10.1038/s41591-023-02345-6",
    url: "https://doi.org/10.1038/s41591-023-02345-6",
    status: "valid",
    lastChecked: new Date(),
    healthScore: 100,
  },
  {
    id: "2",
    originalText: "Johnson, A. (2022). Data Privacy Concerns. arXiv preprint.",
    url: "https://example-broken-link.com/paper.pdf",
    status: "broken",
    lastChecked: new Date(),
    healthScore: 0,
    issue: "HTTP 404 - Not Found",
    recommendation: "Check Internet Archive or contact author for updated link",
  },
  {
    id: "3",
    originalText: "Williams, R. (2021). Neural Networks Review. IEEE Transactions.",
    doi: "10.1109/TNNLS.2021.3089456",
    url: "https://doi.org/10.1109/TNNLS.2021.3089456",
    status: "redirected",
    lastChecked: new Date(),
    healthScore: 85,
    issue: "URL redirects to new location",
    recommendation: "Update citation with current DOI",
  },
  {
    id: "4",
    originalText: "Brown, K. et al. (2020). Quantum Computing Applications.",
    status: "missing",
    lastChecked: new Date(),
    healthScore: 50,
    issue: "No DOI found",
    recommendation: "Add DOI if available or use persistent URL",
  },
];

export const mockManuscript: Manuscript = {
  id: "ms-1",
  userId: "user-1",
  title: "AI Applications in Modern Healthcare Systems",
  scanStatus: "completed",
  scanResults: mockCitations,
  createdAt: new Date(),
};

export const mockMonitoredPapers: MonitoredPaper[] = [
  {
    id: "mp-1",
    userId: "user-1",
    paperDOI: "10.1038/s41586-023-06789-1",
    paperTitle: "Deep Learning for Medical Diagnosis",
    publicationDate: new Date("2023-06-15"),
    monitoringFrequency: "weekly",
    lastScanDate: new Date(),
    overallHealthScore: 92,
    alertsEnabled: true,
    citations: mockCitations.slice(0, 2),
    createdAt: new Date("2023-07-01"),
  },
  {
    id: "mp-2",
    userId: "user-1",
    paperDOI: "10.1126/science.abc1234",
    paperTitle: "Climate Change Impact on Biodiversity",
    publicationDate: new Date("2022-11-20"),
    monitoringFrequency: "monthly",
    lastScanDate: new Date(),
    overallHealthScore: 78,
    alertsEnabled: true,
    citations: mockCitations.slice(2, 4),
    createdAt: new Date("2023-01-10"),
  },
];
