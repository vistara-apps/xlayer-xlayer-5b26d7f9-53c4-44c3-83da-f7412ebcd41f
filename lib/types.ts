export type SubscriptionTier = "free" | "pro" | "institution";

export type CitationStatus = "valid" | "redirected" | "broken" | "missing";

export interface User {
  id: string;
  email: string;
  name: string;
  subscriptionTier: SubscriptionTier;
  creditsRemaining: number;
  createdAt: Date;
}

export interface Citation {
  id: string;
  originalText: string;
  doi?: string;
  url?: string;
  status: CitationStatus;
  lastChecked: Date;
  healthScore: number;
  archivedVersion?: string;
  issue?: string;
  recommendation?: string;
}

export interface Manuscript {
  id: string;
  userId: string;
  title: string;
  uploadedFile?: string;
  extractedText?: string;
  scanStatus: "pending" | "processing" | "completed" | "failed";
  scanResults: Citation[];
  createdAt: Date;
}

export interface MonitoredPaper {
  id: string;
  userId: string;
  paperDOI: string;
  paperTitle: string;
  publicationDate: Date;
  monitoringFrequency: "weekly" | "monthly";
  lastScanDate: Date;
  overallHealthScore: number;
  alertsEnabled: boolean;
  citations: Citation[];
  createdAt: Date;
}

export interface SearchQuery {
  id: string;
  userId: string;
  partialCitation: {
    author?: string;
    year?: string;
    title?: string;
    journal?: string;
  };
  resolvedDOI?: string;
  accessOptions: Array<{
    type: string;
    url: string;
    source: string;
  }>;
  confidenceScore: number;
  createdAt: Date;
}
